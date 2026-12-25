import { useEffect, useRef } from 'react';

/*
 * The brand seal, engraved live on the GPU.
 *
 * One full-screen quad. Every line is a closed-form guilloché (the woven line work on banknotes and
 * certificates), so it is sharp at any size and costs no geometry:
 *   dial    engine-turned rings that fill the whole field
 *   weave   strands  r = rc + a·cos(nθ + φ), solved for φ
 *   seal    the JA letters and ring lettering, read from a small distance-field texture
 *           (tools/logo/relief.js) and lit like cut metal
 *
 * `view` is a mutable ref { zoom, spin } written by the scroll, so scrolling never re-renders React.
 */
const VERT = `#version 300 es
in vec2 a; void main(){ gl_Position = vec4(a,0.,1.); }`;

const FRAG = `#version 300 es
precision highp float;
uniform vec2 uC; uniform float uR, uR0, uDpr, uT, uDraw, uSpin, uZoom, uHas; uniform vec2 uL; uniform sampler2D uTex;
out vec4 o;
const float PI = 3.14159265, TAU = 6.2831853;

// coverage of the lines F = integer, |grad F| = g (per unit), stroke w (px)
float ln(float F, float g, float w){
  float gap = uR / max(g, 1e-4);
  float d = abs(fract(F - .5) - .5) * gap;
  float c = clamp(w * .5 + .5 - d, 0., 1.);
  return mix(min(1., w / max(gap, .001)), c, smoothstep(1.6, 3.2, gap));
}
float ring(float r, float r0, float w){ return clamp(w * .5 + .5 - abs(r - r0) * uR, 0., 1.); }

// m strands, n waves each, woven in a band around rc
float weave(float r, float th, float rc, float a, float n, float m, float rot, float w){
  float x = (r - rc) / a;
  if (abs(x) >= 1.) return 0.;
  float s = sqrt(1. - x * x), k = m / TAU, ph = acos(x);
  float gr = k / (a * max(s, .06)), gt = n * k / r;
  float g = sqrt(gr * gr + gt * gt);
  float A = ln(( ph - n * th - rot) * k, g, w);
  float B = ln((-ph - n * th - rot) * k, g, w);
  return max(A, B);
}

void main(){
  vec2 p = (gl_FragCoord.xy - uC) / uR;
  float r = length(p), th = atan(p.y, p.x);
  float tl = atan(uL.y, uL.x);
  float w = uDpr * pow(uZoom, .35);

  // ── engraving order: from the letters outwards
  float front = uDraw * 4.2;
  float drawn = smoothstep(0., .5, front - r - .22 * sin(th * 3. + 1.));

  vec3 navy = vec3(.027, .082, .188);
  vec3 col = navy;

  // soft light on the plate itself
  float pool = exp(-1.15 * length(p - uL * .55));
  col += vec3(.012, .062, .19) * pool * (.35 + .65 * uDraw);

  // ── dial: rings that open into petals as they move out
  float N = 48.;
  float open = smoothstep(1.02, 2.6, r);
  float amp = .010 + .085 * open;
  float tw = 2.6 * log(r + .25) + uSpin * .8;
  float arg = N * th + N * .16 * sin(tw * 2.) ;
  float sp = uDpr * 7.5 / uR0;
  float F = (r + amp * cos(arg)) / sp;
  float g = sqrt(1. + pow(amp * N * sin(arg) / max(r, .05), 2.)) / sp;
  float tilt = sin(arg) * amp * N / max(r, .3);
  float foil = pow(.5 + .5 * cos(2. * (th - tl) + tilt * .55), 5.);
  float dial = ln(F, g, w * (.75 + .55 * foil)) * step(1.265, r);
  float fall = exp(-.62 * max(0., r - 1.2));
  vec3 dialCol = mix(vec3(.07, .24, .62), vec3(.62, .84, 1.), foil);
  col = mix(col, dialCol, dial * drawn * (.16 + .84 * foil) * (.12 + .88 * fall));

  // ── the woven border, in gold foil
  float gfoil = pow(.5 + .5 * cos(2. * (th - tl) + .5 * sin(24. * th)), 3.);
  vec3 gold = mix(vec3(.60, .46, .25), vec3(1., .94, .78), gfoil);
  float b1 = weave(r, th, 1.135, .105, 24., 10., uSpin * 3., w * .95);
  float b2 = weave(r, th, 1.135, .055, 36., 6., -uSpin * 4., w * .8);
  float band = max(b1, b2 * .75);
  float back = smoothstep(1.265, 1.255, r);
  col = mix(col, navy * .82, back * .9);
  col = mix(col, gold, band * drawn * (.42 + .58 * gfoil));
  float rings = max(max(ring(r, 1.252, w * 1.3), ring(r, 1.015, w * 1.6)), max(ring(r, .985, w * .8), ring(r, .770, w * 1.1)));
  col = mix(col, gold, rings * drawn);

  // ── inside: letters and lettering
  if (r < 1. && uHas > .5) {
    vec2 uv = vec2(p.x * .5 + .5, .5 - p.y * .5);
    vec3 t = texture(uTex, uv).rgb;
    float dJ = (t.r - .5) * 2. * 34. / 320.;                 // signed distance, in units of p
    float ja = clamp(.5 + dJ * uR, 0., 1.);
    float dT = (t.b - .5) * 2. * 8. / 320.;
    float tx = clamp(.5 + dT * uR, 0., 1.) * step(.785, r) * step(r, .97);

    // disc: contour lines pushed aside by the letters
    float push = exp(-max(0., -dJ) * 16.);
    float sD = uDpr * 6. / uR0;
    float Fd = (r + .035 * push + .006 * cos(72. * th)) / sD;
    float gd = sqrt(1. + pow(.006 * 72. * sin(72. * th) / max(r, .05), 2.)) / sD;
    float df = pow(.5 + .5 * cos(2. * (th - tl) + .8 * sin(72. * th)), 4.);
    float disc = ln(Fd, gd, w * (.6 + .5 * df)) * step(r, .755);
    col = mix(col, vec3(.02, .10, .30), smoothstep(.775, .765, r) * .75);
    col = mix(col, mix(vec3(.08, .27, .70), vec3(.55, .80, 1.), df), disc * drawn * (.22 + .78 * df) * (1. - .55 * push));

    // cast shadow of the raised letters, away from the light
    vec2 sh = p + normalize(uL + 1e-4) * .022;
    float dS = (texture(uTex, vec2(sh.x * .5 + .5, .5 - sh.y * .5)).r - .5) * 2. * 34. / 320.;
    col *= 1. - .55 * smoothstep(-.03, .02, dS) * (1. - ja) * drawn;

    // bevel normal → tone → engraved hatching
    float e = 1.4 / 640.;
    float hx = texture(uTex, uv + vec2(e, 0.)).g - texture(uTex, uv - vec2(e, 0.)).g;
    float hy = texture(uTex, uv - vec2(0., e)).g - texture(uTex, uv + vec2(0., e)).g;
    vec3 nrm = normalize(vec3(-hx, -hy, .16));
    vec3 L = normalize(vec3(uL, .85));
    float dif = max(0., dot(nrm, L)) / L.z;
    float spec = pow(max(0., dot(reflect(-L, nrm), vec3(0., 0., 1.))), 18.);
    float shade = clamp(1.0 - dif, 0., 1.);
    float solid = smoothstep(2., 7., uZoom);
    float hs = uDpr * 3.2 / uR0;
    float hatch = ln((p.x * .82 + p.y * .57) / hs, 1. / hs, w * 2.4 * shade);
    vec3 face = mix(vec3(.93, .96, 1.), vec3(1.), spec);
    face = mix(face, vec3(.16, .34, .70), hatch * smoothstep(.06, .5, shade) * (1. - solid));
    face = mix(face, vec3(1.), solid);
    float jd = smoothstep(0., .22, front - (.55 - p.y) * .55 - .12);
    col = mix(col, face, ja * jd);

    col = mix(col, gold, tx * drawn);
  }

  o = vec4(col, 1.);
}`;

function build(gl) {
  const sh = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, VERT));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr));
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(pr, 'a');
  gl.enableVertexAttribArray(a);
  gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const u = {};
  ['uC', 'uR', 'uR0', 'uDpr', 'uT', 'uDraw', 'uSpin', 'uZoom', 'uHas', 'uL', 'uTex'].forEach((n) => { u[n] = gl.getUniformLocation(pr, n); });
  return u;
}

/** layout(w, h) → { x, y, r } : where the seal sits, in CSS px from the top left */
export default function SealCanvas({ layout, view, onFail, className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: true });
    let u;
    try {
      if (!gl) throw new Error('webgl2');
      u = build(gl);
    } catch {
      onFail?.();
      return undefined;
    }
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let has = 0;
    let raf = 0;
    let seen = true;
    let start = 0;
    let box = { w: 1, h: 1, dpr: 1 };
    let quality = 1;
    let slow = 0;
    let prev = 0;
    const light = { x: -0.5, y: 0.75, tx: null, ty: null };

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255]));
    const img = new Image();
    img.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      has = 1;
      start = performance.now();
      if (still) draw(start + 1e5);
    };
    img.src = `${process.env.PUBLIC_URL || ''}/brand/seal-relief.webp`;

    const draw = (now) => {
      const { w, h, dpr } = box;
      const base = layout(w, h);
      const { zoom = 1, spin = 0 } = view?.current || {};
      const s = (now - start) / 1000;
      const k = has ? Math.min(1, s / 2.6) : 0;
      const drawn = 1 - (1 - k) ** 3;
      // the seal glides to the middle of the screen while the camera moves in
      const m = Math.min(1, (zoom - 1) / 1.6);
      const cx = base.x + (w / 2 - base.x) * m;
      const cy = base.y + (h / 2 - base.y) * m;
      const idle = light.tx === null;
      const lx = idle ? Math.cos(s * 0.42 + 2.1) * 0.95 : light.tx;
      const ly = idle ? Math.sin(s * 0.42 + 2.1) * 0.95 : light.ty;
      light.x += (lx - light.x) * 0.07;
      light.y += (ly - light.y) * 0.07;
      gl.uniform2f(u.uC, cx * dpr, (h - cy) * dpr);
      gl.uniform1f(u.uR, base.r * dpr * zoom);
      gl.uniform1f(u.uR0, base.r * dpr);
      gl.uniform1f(u.uDpr, Math.max(1, dpr));
      gl.uniform1f(u.uT, s);
      gl.uniform1f(u.uDraw, drawn);
      gl.uniform1f(u.uSpin, spin + s * 0.02);
      gl.uniform1f(u.uZoom, zoom);
      gl.uniform1f(u.uHas, has);
      gl.uniform2f(u.uL, light.x, light.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (now) => {
      raf = 0;
      // on a slow GPU the picture gets a little softer instead of dropping frames
      const gap = now - prev;
      prev = now;
      if (now - start > 1200 && gap < 200) slow = gap > 26 ? slow + 1 : Math.max(0, slow - 0.5);
      if (slow > 14 && quality > 0.5) {
        quality -= 0.2;
        slow = 0;
        size();
      }
      draw(now);
      if (seen && !document.hidden && !still) raf = requestAnimationFrame(loop);
    };
    const wake = () => {
      if (!raf && !still) raf = requestAnimationFrame(loop);
    };
    const size = () => {
      const { clientWidth: w, clientHeight: h } = canvas;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, w < 700 ? 2 : 1.5, Math.sqrt(4.2e6 / (w * h))) * quality;
      box = { w, h, dpr };
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (still) draw(start + 1e5);
    };
    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      const { w, h } = box;
      const c = layout(w, h);
      const x = (e.clientX - c.x) / (c.r * 1.3);
      const y = -(e.clientY - c.y) / (c.r * 1.3);
      const l = Math.max(1, Math.hypot(x, y));
      light.tx = x / l;
      light.ty = y / l;
    };
    const onLeave = () => { light.tx = null; };
    const ro = new ResizeObserver(size);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); });
    io.observe(canvas);
    const onLost = (e) => { e.preventDefault(); onFail?.(); };
    canvas.addEventListener('webglcontextlost', onLost);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', wake);
    size();
    start = performance.now();
    wake();
    return () => {
      cancelAnimationFrame(raf);
      raf = -1;
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('webglcontextlost', onLost);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', wake);
    };
  }, [layout, view, onFail]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
