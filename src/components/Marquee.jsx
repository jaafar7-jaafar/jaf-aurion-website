/**
 * GPU-only infinite marquee (CSS transform animation, no JS per frame).
 * Content is duplicated once; the track slides exactly half its width.
 */
export default function Marquee({ children, duration = 40, reverse = false, className = '', pauseOnHover = false }) {
  return (
    <div className={`flex overflow-hidden ${className}`}>
      <div
        className={`flex w-max shrink-0 animate-marquee items-center will-change-transform ${pauseOnHover ? 'hover:[animation-play-state:paused]' : ''}`}
        style={{ animationDuration: `${duration}s`, animationDirection: reverse ? 'reverse' : 'normal' }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
