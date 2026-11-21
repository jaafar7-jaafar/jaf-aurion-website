/**
 * Letters roll up and are replaced by a fresh copy on hover (parent needs `group`).
 * Pure CSS transitions — zero JS per frame.
 */
export default function TextRoll({ children, className = '', stagger = 18 }) {
  const text = String(children);
  const letters = text.split('');
  const row = (extra) =>
    letters.map((ch, i) => (
      <span
        key={i}
        className={`inline-block transition-transform duration-500 ease-expo ${extra}`}
        style={{ transitionDelay: `${i * stagger}ms` }}
      >
        {ch === ' ' ? ' ' : ch}
      </span>
    ));

  return (
    <span className={`relative inline-flex overflow-hidden leading-[1.15] ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="flex">
        {row('group-hover:-translate-y-full')}
      </span>
      <span aria-hidden className="absolute inset-0 flex">
        {row('translate-y-full group-hover:translate-y-0')}
      </span>
    </span>
  );
}
