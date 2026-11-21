import { motion } from 'framer-motion';
import { EASE_EXPO } from '../lib/motion';

/**
 * Kinetic headline: each word rises out of its own mask.
 *  segments: string | Array<{ text: string, className?: string } | { br: true }>
 *  play: undefined → animate when scrolled into view; boolean → controlled.
 */
export default function RevealText({
  as = 'span',
  segments,
  className = '',
  play,
  delay = 0,
  stagger = 0.07,
  duration = 1.1,
}) {
  const Tag = motion[as] || motion.span;
  const segs = typeof segments === 'string' ? [{ text: segments }] : segments;
  const label = segs.map((s) => s.text || '').join(' ').replace(/\s+/g, ' ').trim();

  const parent = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
  const child = {
    hidden: { y: '115%', rotate: 3 },
    show: { y: '0%', rotate: 0, transition: { duration, ease: EASE_EXPO } },
  };

  const controlled = typeof play === 'boolean';

  return (
    <Tag
      className={className}
      aria-label={label}
      variants={parent}
      initial="hidden"
      animate={controlled ? (play ? 'show' : 'hidden') : undefined}
      whileInView={controlled ? undefined : 'show'}
      viewport={{ once: true, amount: 0.35 }}
    >
      {segs.map((seg, si) => {
        if (seg.br) return <br key={`br-${si}`} aria-hidden />;
        return seg.text
          .split(' ')
          .filter(Boolean)
          .map((word, wi) => (
            <span
              key={`${si}-${wi}`}
              aria-hidden
              className="mr-[0.24em] inline-block overflow-hidden pb-[0.12em] align-top last:mr-0"
              style={{ marginBottom: '-0.12em' }}
            >
              <motion.span variants={child} className={`inline-block origin-bottom-left ${seg.className || ''}`}>
                {word}
              </motion.span>
            </span>
          ));
      })}
    </Tag>
  );
}
