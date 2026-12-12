import { useId } from 'react';
import { JA_D, JA_VIEWBOX } from './JAMark';

/**
 * The brand badge: the JA monogram in brushed chrome on a dark navy "lens".
 * Used wherever the site shows the logo in a round frame (navbar, footer, hero, …).
 */
export default function JABadge({ className = '', title = 'JAF-AURION', ring = true, mark = 62 }) {
  const id = useId().replace(/:/g, '');
  return (
    <span
      role="img"
      aria-label={title}
      className={`relative inline-grid shrink-0 place-items-center rounded-full bg-[radial-gradient(circle_at_50%_32%,#12306a_0%,#071530_58%,#030a18_100%)] ${
        ring ? 'shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_0_0_1px_rgba(255,255,255,0.12)]' : ''
      } ${className}`}
    >
      <svg viewBox={JA_VIEWBOX} style={{ width: `${mark}%`, height: `${mark}%` }} aria-hidden>
        <defs>
          <linearGradient id={`${id}-c`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="100">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.45" stopColor="#eef3f9" />
            <stop offset="0.7" stopColor="#b9c7d8" />
            <stop offset="1" stopColor="#f2f6fb" />
          </linearGradient>
        </defs>
        <path d={JA_D} fill={`url(#${id}-c)`} />
      </svg>
    </span>
  );
}
