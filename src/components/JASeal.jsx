import { useId } from 'react';
import JABadge from './JABadge';
import { SEAL_CY, SEAL_RINGS, SEAL_TEXT, SEAL_VIEWBOX } from './sealPaths';

const TONES = {
  // champagne foil
  gold: ['#f6ecd4', '#dcc08a', '#a8854a', '#ecd9ab'],
  // deeper gold for light backgrounds
  'gold-deep': ['#a8854a', '#8c6d36', '#6b5228', '#9a7a42'],
  chrome: ['#ffffff', '#e8edf4', '#9eabbd', '#e4eaf1'],
};

function Foil({ id, tone }) {
  const s = TONES[tone] || TONES.gold;
  return (
    <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1={SEAL_CY - 104} x2="0" y2={SEAL_CY + 104}>
      <stop offset="0" stopColor={s[0]} />
      <stop offset="0.4" stopColor={s[1]} />
      <stop offset="0.7" stopColor={s[2]} />
      <stop offset="1" stopColor={s[3]} />
    </linearGradient>
  );
}

/**
 * The brand seal: gold rings + "JAF-AURION · DIGITAL SOLUTIONS AGENCY" around the JA lens.
 * With `spin` the lettering ring turns slowly (a CSS transform on its own layer — compositor only).
 * `bare` renders only the rings + lettering (for layouts that place their own lens at inset 16.5%).
 * The lens can be replaced (e.g. the hero passes its own animated lens) via `children`.
 */
export default function JASeal({ className = '', tone = 'gold', spin = false, lensClass = '', lensProps = {}, children, bare = false, title = 'JAF-AURION — Digital Solutions Agency' }) {
  const id = useId().replace(/:/g, '');
  return (
    <div role="img" aria-label={title} className={`relative aspect-square ${className}`}>
      <svg viewBox={SEAL_VIEWBOX} className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <Foil id={`${id}-r`} tone={tone} />
        </defs>
        <path d={SEAL_RINGS} fill={`url(#${id}-r)`} />
      </svg>
      <div className={`absolute inset-0 ${spin ? 'animate-spin-seal' : ''}`} aria-hidden>
        <svg viewBox={SEAL_VIEWBOX} className="h-full w-full">
          <defs>
            <Foil id={`${id}-t`} tone={tone} />
          </defs>
          <path d={SEAL_TEXT} fill={`url(#${id}-t)`} />
        </svg>
      </div>
      {!bare && (
        <div className={`absolute inset-[16.5%] ${lensClass}`} {...lensProps}>
          {children || <JABadge mark={66} ring={false} className="h-full w-full" />}
        </div>
      )}
    </div>
  );
}
