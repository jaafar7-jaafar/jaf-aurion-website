import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * A light "chapter" panel that rises and expands over the dark page as it scrolls in —
 * breaks the rhythm of the page and gives it an editorial, physical feel.
 */
export default function Chapter({ id, children, className = '' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 25%'] });
  // transform-only (GPU) — animating border-radius would repaint the whole panel every frame
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [80, 0]);

  return (
    <section id={id} ref={ref} className="relative z-[2] px-2 sm:px-3">
      <motion.div
        style={{ scale, y }}
        className={`relative origin-top overflow-hidden rounded-[28px] bg-pearl text-ink shadow-[0_-40px_120px_-40px_rgba(31,123,255,0.35)] sm:rounded-[40px] ${className}`}
      >
        {children}
      </motion.div>
    </section>
  );
}
