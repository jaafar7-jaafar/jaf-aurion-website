import { useEffect, useRef } from 'react';

/*
 * Living "aurora" background — a single full-screen fragment shader.
 * Domain-warped noise in the emblem's palette (abyss → navy → electric blue → cyan → chrome),
 * plus soft ripples radiating from the emblem.
 *
 * Performance: renders at a fraction of CSS resolution (it is soft by nature, so the
 * upscale is invisible), 30 fps on phones, pauses off-screen and in background tabs.
 */

const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';

const frag = (octaves) => `
precision mediump float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform vec2 uCenter;
uniform float uRipple;

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < ${octaves}; i++) { v += a * noise(p); p = m * p; a *= 0.5; }
  return v;
}

void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  float t = uTime * 0.055;
  vec2 m = uMouse * 0.18;

  vec2 q = vec2(fbm(p * 1.25 + vec2(0.0, t)), fbm(p * 1.25 + vec2(5.2, 1.3) - t));
  vec2 r = vec2(fbm(p * 1.5 + 2.3 * q + vec2(1.7, 9.2) + t * 1.4 + m),
                fbm(p * 1.5 + 2.3 * q + vec2(8.3, 2.8) - t * 1.1 - m));
  float f = fbm(p * 1.05 + 2.5 * r);

  vec3 abyss = vec3(0.008, 0.024, 0.063);
  vec3 navy  = vec3(0.047, 0.142, 0.378);
  vec3 blue  = vec3(0.100, 0.420, 1.000);
  vec3 cyan  = vec3(0.420, 0.860, 1.000);
  vec3 silver = vec3(0.850, 0.930, 1.000);

  vec2 c = (uCenter * uRes - 0.5 * uRes) / uRes.y;
  float d = length(p - c);

  // broad flowing body of light
  float k = smoothstep(0.3, 0.64, f);
  vec3 col = mix(abyss, navy, k);
  col = mix(col, blue * 0.9, smoothstep(0.55, 1.0, k) * 0.72);
  // silk filaments that follow the flow and drift over time
  float silk = pow(1.0 - abs(sin(f * 9.0 + length(r) * 2.5 - uTime * 0.25)), 7.0);
  col += mix(cyan, silver, 0.25) * silk * 0.34 * (0.3 + k);
  // emblem glow
  col += blue * 0.26 * exp(-d * 3.0);
  col += cyan * 0.05 * exp(-d * 9.0);

  // ripples radiating from the emblem
  float w = sin(d * 34.0 - uTime * 1.3);
  float ring = pow(max(w, 0.0), 16.0) * smoothstep(0.95, 0.2, d) * smoothstep(0.12, 0.26, d);
  col += cyan * ring * 0.11 * uRipple;

  // vignette + fade into the page at the bottom
  col *= smoothstep(1.5, 0.3, length((uv - 0.5) * vec2(1.2, 1.0)));
  col = mix(abyss, col, smoothstep(0.0, 0.32, uv.y));
  gl_FragColor = vec4(col, 1.0);
}`;

function compile(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s);
    return null;
  }
  return s;
}

export default function AuroraCanvas({ anchorRef, active = true, className = '' }) {
  const hostRef = useRef(null);
  const activeRef = useRef(active);
  const controls = useRef({ start: () => {}, refresh: () => {} });

  // While the intro covers the page, hold a single still frame (saves the GPU for the intro).
  useEffect(() => {
    activeRef.current = active;
    if (active) {
      controls.current.refresh();
      controls.current.start();
    }
  }, [active]);

  useEffect(() => {
    // Set up WebGL when the browser is idle, so shader compilation never competes with the intro.
    // (~250ms in: the intro CSS animations are already running on the GPU, so this cannot stall them)
    let cleanup;
    let cancelled = false;
    let handle;
    const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 50));
    const cancelIdle = window.cancelIdleCallback || clearTimeout;
    const timer = setTimeout(() => {
      handle = idle(
        () => {
          if (!cancelled) cleanup = init();
        },
        { timeout: 500 },
      );
    }, 250);
    return () => {
      cancelled = true;
      clearTimeout(timer);
      if (handle) cancelIdle(handle);
      cleanup?.();
    };

    function init() {
    const host = hostRef.current;
    if (!host) return undefined;
    // Fresh canvas per mount (React StrictMode mounts twice; a lost context cannot be reused).
    const canvas = document.createElement("canvas");
    canvas.className = "absolute inset-0 h-full w-full";
    host.appendChild(canvas);
    const gl = canvas.getContext('webgl', {
      antialias: false,
      alpha: false,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
      preserveDrawingBuffer: false,
    });
    if (!gl) {
      canvas.remove();
      return undefined; // CSS gradient fallback stays visible
    }

    const mobile = !window.matchMedia('(hover: hover) and (pointer: fine)').matches || window.innerWidth < 768;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scale = mobile ? 0.45 : 0.7;
    const frameInterval = mobile ? 1000 / 30 : 0;

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, frag(mobile ? 4 : 5));
    if (!vs || !fs) {
      canvas.remove();
      return undefined;
    }
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      canvas.remove();
      return undefined;
    }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, 'uRes');
    const uTime = gl.getUniformLocation(prog, 'uTime');
    const uMouse = gl.getUniformLocation(prog, 'uMouse');
    const uCenter = gl.getUniformLocation(prog, 'uCenter');
    const uRipple = gl.getUniformLocation(prog, 'uRipple');

    const center = { x: 0.5, y: 0.7 };
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    let raf = 0;
    let last = 0;
    let visible = true;
    const t0 = performance.now() - 40000; // start mid-flow so the first frame already looks alive

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(rect.width * scale));
      canvas.height = Math.max(1, Math.round(rect.height * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      const a = anchorRef?.current?.getBoundingClientRect();
      if (a && rect.height > 0) {
        center.x = (a.left + a.width / 2 - rect.left) / rect.width;
        center.y = 1 - (a.top + a.height / 2 - rect.top) / rect.height;
      }
      gl.uniform2f(uCenter, center.x, center.y);
      gl.uniform1f(uRipple, 1);
    };

    const draw = (now) => {
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;
      gl.uniform1f(uTime, (now - t0) / 1000);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      if (frameInterval && now - last < frameInterval) return;
      last = now;
      draw(now);
    };
    const start = () => {
      if (!raf && activeRef.current && visible && !document.hidden && !reduce) raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    controls.current = {
      start,
      refresh: () => {
        resize();
        draw(performance.now());
      },
    };

    resize();
    draw(performance.now());
    start();

    const ro = new ResizeObserver(() => {
      resize();
      draw(performance.now());
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);

    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVis);

    const onPointer = (e) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    if (!mobile) window.addEventListener('pointermove', onPointer, { passive: true });

    const onLost = (e) => {
      e.preventDefault();
      stop();
    };
    canvas.addEventListener('webglcontextlost', onLost);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('pointermove', onPointer);
      canvas.removeEventListener('webglcontextlost', onLost);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      canvas.remove();
    };
    }
  }, [anchorRef]);

  return (
    <div ref={hostRef} aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {/* fallback / first paint */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_30%,#12306a_0%,#071530_45%,#020814_80%)]" />
    </div>
  );
}
