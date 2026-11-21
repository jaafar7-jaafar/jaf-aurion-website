import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import useMedia from '../hooks/useMedia';

/**
 * Blend-mode cursor (desktop only): a dot that follows instantly and a ring that trails.
 * Uses difference blending so it reads on both dark and light chapters.
 * Shows a label over anything with data-cursor="Label".
 */
export default function Cursor() {
  const fine = useMedia('(hover: hover) and (pointer: fine)');
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 260, damping: 28, mass: 0.6 });
  const [state, setState] = useState({ hover: false, label: '', hidden: true });
  const last = useRef(state);

  useEffect(() => {
    if (!fine) return undefined;
    const onMove = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target instanceof Element ? e.target : null;
      const labelled = t?.closest('[data-cursor]');
      const interactive = t?.closest('a, button, [role="button"], [role="tab"], input, textarea, label');
      const next = { hover: Boolean(labelled || interactive), label: labelled?.getAttribute('data-cursor') || '', hidden: false };
      const p = last.current;
      if (p.hover !== next.hover || p.label !== next.label || p.hidden !== next.hidden) {
        last.current = next;
        setState(next);
      }
    };
    const onLeave = () => {
      last.current = { ...last.current, hidden: true };
      setState(last.current);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [fine, x, y]);

  if (!fine) return null;
  const size = state.label ? 96 : state.hover ? 64 : 34;

  return (
    <>
      <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[95] mix-blend-difference" style={{ x: rx, y: ry }}>
        <motion.div
          className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white"
          animate={{
            width: size,
            height: size,
            opacity: state.hidden ? 0 : 1,
            backgroundColor: state.hover || state.label ? 'rgba(255,255,255,1)' : 'rgba(255,255,255,0)',
          }}
          transition={{ type: 'spring', stiffness: 320, damping: 26 }}
        >
          <AnimatePresence>
            {state.label && (
              <motion.span
                key={state.label}
                className="text-[11px] font-semibold uppercase tracking-[0.14em] text-black"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
              >
                {state.label}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
      <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[96] mix-blend-difference" style={{ x, y }}>
        <motion.span
          className="block h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
          animate={{ opacity: state.hidden || state.hover ? 0 : 1 }}
        />
      </motion.div>
    </>
  );
}
