const TEXT = 'JAF-AURION DIGITAL SOLUTIONS AGENCY '.repeat(40);

/** A rule that is really a line of microprint, as on a banknote. Zoom in to read it. */
export default function Micro({ className = '' }) {
  return <div className={`micro ${className}`} aria-hidden="true">{TEXT}</div>;
}
