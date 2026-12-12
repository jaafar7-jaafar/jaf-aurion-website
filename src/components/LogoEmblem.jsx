import { forwardRef, useEffect } from 'react';
import { motion, useSpring } from 'framer-motion';
import { EASE_EXPO } from '../lib/motion';
import JABadge from './JABadge';
import JASeal from './JASeal';

/**
 * Hero seal: the chrome JA lens set in the gold brand seal, with pointer tilt (desktop),
 * a slowly turning lettering ring, an orbiting light, a breathing blue halo and a periodic
 * light sweep. No blur filters — all compositor-friendly.
 *
 * The intro's emblem flies into the lens (`data-hero-emblem`); the seal rings then unfold
 * around it.
 */
const LogoEmblem = forwardRef(function LogoEmblem({ play = true, className = '' }, ref) {
  const rx = useSpring(0, { stiffness: 80, damping: 14 });
  const ry = useSpring(0, { stiffness: 80, damping: 14 });

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    const onMove = (e) => {
      ry.set((e.clientX / window.innerWidth - 0.5) * 22);
      rx.set(-(e.clientY / window.innerHeight - 0.5) * 22);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [rx, ry]);

  return (
    <div ref={ref} className={`relative aspect-square ${className}`} style={{ perspective: 1000 }}>
      {/* halo (gradient, not blur): brand blue */}
      <motion.div
        aria-hidden
        className="absolute inset-[-38%]"
        initial={{ opacity: 0 }}
        animate={play ? { opacity: 1 } : undefined}
        transition={{ duration: 1.4, ease: EASE_EXPO, delay: 1.1 }}
      >
        <div className="h-full w-full animate-breathe rounded-full bg-[radial-gradient(circle,rgba(31,123,255,0.42)_0%,rgba(31,123,255,0.1)_36%,transparent_64%)]" />
      </motion.div>

      <div className="absolute inset-0 animate-float">
        <motion.div className="relative h-full w-full" style={{ rotateX: rx, rotateY: ry }}>
          {/* seal rings + lettering unfold once the lens has landed */}
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 0.82, rotate: -40 }}
            animate={play ? { opacity: 1, scale: 1, rotate: 0 } : undefined}
            transition={{ duration: 1.6, ease: EASE_EXPO, delay: 1.35 }}
          >
            <JASeal bare className="h-full w-full" />
            {/* orbiting light on the outer ring */}
            <div className="absolute inset-[3.5%] animate-spin-slow" aria-hidden>
              <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-glow-100 shadow-[0_0_10px_3px_rgba(95,212,255,0.85)]" />
            </div>
          </motion.div>

          {/* lens — the intro emblem lands exactly here (handoff) */}
          <motion.div
            data-hero-emblem
            className="absolute inset-[16.5%]"
            initial={{ opacity: 0 }}
            animate={play ? { opacity: 1 } : undefined}
            transition={{ duration: 0.4, ease: EASE_EXPO, delay: 1.2 }}
          >
            <JABadge
              mark={68}
              title="JAF-AURION emblem"
              className="h-full w-full shadow-[0_30px_90px_-25px_rgba(31,123,255,0.85),inset_0_1px_0_rgba(255,255,255,0.14),0_0_0_1px_rgba(201,169,106,0.35)]"
            />
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-full" aria-hidden>
              <div className="absolute inset-y-0 left-0 w-1/4 animate-sheen bg-gradient-to-r from-transparent via-white/40 to-transparent" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
});

export default LogoEmblem;
