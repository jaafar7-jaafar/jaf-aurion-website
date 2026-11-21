import { forwardRef, useEffect } from 'react';
import { motion, useSpring } from 'framer-motion';
import { EASE_EXPO, asset } from '../lib/motion';

/**
 * Chrome emblem with pointer tilt (desktop), instrument rings, an orbiting light,
 * a breathing halo and a periodic light sweep. No blur filters — all compositor-friendly.
 */
const LogoEmblem = forwardRef(function LogoEmblem({ play = true, className = '' }, ref) {
  const rx = useSpring(0, { stiffness: 80, damping: 14 });
  const ry = useSpring(0, { stiffness: 80, damping: 14 });

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    const onMove = (e) => {
      ry.set((e.clientX / window.innerWidth - 0.5) * 26);
      rx.set(-(e.clientY / window.innerHeight - 0.5) * 26);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [rx, ry]);

  return (
    <motion.div
      ref={ref}
      data-hero-emblem
      className={`relative aspect-square ${className}`}
      // The intro emblem flies into this exact spot; we fade in as it lands (handoff).
      initial={{ opacity: 0 }}
      animate={play ? { opacity: 1 } : undefined}
      transition={{ duration: 0.4, ease: EASE_EXPO, delay: 1.2 }}
      style={{ perspective: 1000 }}
    >
      {/* halo (gradient, not blur) */}
      <div className="absolute inset-[-45%] animate-breathe rounded-full bg-[radial-gradient(circle,rgba(31,123,255,0.45)_0%,rgba(31,123,255,0.12)_35%,transparent_65%)]" />

      <svg viewBox="0 0 200 200" className="absolute inset-[-18%] h-[136%] w-[136%] animate-spin-slower" aria-hidden>
        <defs>
          <linearGradient id="emb-ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#a9f0ff" stopOpacity="0.9" />
            <stop offset="0.5" stopColor="#1f7bff" stopOpacity="0.1" />
            <stop offset="1" stopColor="#a9f0ff" stopOpacity="0.7" />
          </linearGradient>
        </defs>
        <circle cx="100" cy="100" r="98" fill="none" stroke="url(#emb-ring)" strokeWidth="0.5" />
        <circle cx="100" cy="100" r="92" fill="none" stroke="#5fd4ff" strokeOpacity="0.4" strokeWidth="2.2" strokeDasharray="0.6 5.4" />
      </svg>
      <svg viewBox="0 0 200 200" className="absolute inset-[-8%] h-[116%] w-[116%] animate-spin-rev" aria-hidden>
        <circle cx="100" cy="100" r="98" fill="none" stroke="#7de3ff" strokeOpacity="0.9" strokeWidth="1" strokeLinecap="round" strokeDasharray="70 546" />
        <circle cx="100" cy="100" r="98" fill="none" stroke="#3d95ff" strokeOpacity="0.6" strokeWidth="0.7" strokeLinecap="round" strokeDasharray="22 160 40 394" />
      </svg>

      <div className="absolute inset-[-8%] animate-spin-slow" aria-hidden>
        <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-glow-100 shadow-[0_0_12px_3px_rgba(95,212,255,0.9)]" />
      </div>

      <div className="absolute inset-0 animate-float">
        <motion.div className="relative h-full w-full" style={{ rotateX: rx, rotateY: ry }}>
          <img
            src={asset('/brand/logo-480.webp')}
            alt="JAF-AURION emblem"
            className="h-full w-full rounded-full shadow-[0_30px_90px_-25px_rgba(31,123,255,0.85)]"
            draggable="false"
            width="720"
            height="720"
          />
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-full" aria-hidden>
            <div className="absolute inset-y-0 left-0 w-1/4 animate-sheen bg-gradient-to-r from-transparent via-white/40 to-transparent" />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
});

export default LogoEmblem;
