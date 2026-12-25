import { SEAL_RINGS, SEAL_TEXT, SEAL_VIEWBOX } from './sealPaths';
import { JA_D } from './JAMark';

/** The full brand seal as flat vector. Colour follows currentColor. */
export default function Seal({ className = '', title }) {
  return (
    <svg viewBox={SEAL_VIEWBOX} className={className} fill="currentColor" fillRule="evenodd" role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <path d={SEAL_RINGS} />
      <path d={SEAL_TEXT} fillRule="nonzero" />
      <path d={JA_D} fillRule="nonzero" />
    </svg>
  );
}
