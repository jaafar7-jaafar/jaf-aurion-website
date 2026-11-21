/*
 * Service illustration: a glowing glass orb carrying the service icon, orbit rings,
 * and floating "proof" chips — tinted with the service's own colour.
 * CSS animations only (transform/opacity) → smooth on phones.
 */
const SPOTS = [
  { left: '6%', top: '12%' },
  { right: '5%', top: '40%' },
  { left: '10%', bottom: '11%' },
];

export default function ServiceVisual({ service, className = '' }) {
  const { icon: Icon, color, chips = [] } = service;
  return (
    <div className={`relative h-full w-full overflow-hidden rounded-[24px] bg-navy-950 ${className}`}>
      <div className="absolute inset-0" style={{ background: `radial-gradient(circle at 50% 48%, ${color}3d 0%, ${color}12 35%, transparent 65%)` }} />
      <div className="bg-grid absolute inset-0 opacity-70 [mask-image:radial-gradient(circle_at_center,#000_25%,transparent_72%)]" />

      <div className="absolute left-1/2 top-1/2 aspect-square h-[44%] -translate-x-1/2 -translate-y-1/2">
        <div className="absolute inset-[-38%] animate-spin-slower rounded-full border border-dashed" style={{ borderColor: `${color}55` }} />
        <div className="absolute inset-[-18%] rounded-full border" style={{ borderColor: `${color}2a` }} />
        <div className="absolute inset-[-38%] animate-spin-slow">
          <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: color, boxShadow: `0 0 14px 3px ${color}` }} />
        </div>
        <div className="absolute inset-[-18%] animate-spin-rev">
          <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-white/80" />
        </div>
        <div
          className="relative grid h-full w-full animate-float place-items-center rounded-full"
          style={{
            background: `radial-gradient(circle at 32% 28%, rgba(255,255,255,0.45), ${color}66 30%, #0b1f45 72%)`,
            boxShadow: `0 0 70px -12px ${color}, inset 0 2px 0 rgba(255,255,255,0.45), inset 0 -10px 30px rgba(2,8,20,0.6)`,
          }}
        >
          <Icon weight="duotone" className="h-[46%] w-[46%] text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.35)]" />
        </div>
      </div>

      {chips.map((c, i) => (
        <span
          key={c}
          className="absolute flex animate-float-x items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-navy-950/90 px-3 py-1.5 text-[11px] font-medium text-white shadow-[0_10px_30px_-10px_rgba(0,0,0,0.8)] sm:text-[12px]"
          style={{ ...SPOTS[i % SPOTS.length], animationDelay: `${i * -2.3}s` }}
        >
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: color, boxShadow: `0 0 8px ${color}` }} />
          {c}
        </span>
      ))}
    </div>
  );
}
