import { useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ShoppingBag,
  ForkKnife,
  Hamburger,
  Carrot,
  BowlFood,
  Pizza,
  Orange,
  Coffee,
  IceCream,
  Cookie,
  House,
  ChartBar,
  Users,
  CreditCard,
  Gear,
  Sparkle,
  CalendarBlank,
  FirstAidKit,
  Receipt,
  MagnifyingGlass,
  Phone,
  Star,
  CheckCircle,
  Plus,
  Bell,
  CaretDown,
  NavigationArrow,
} from '@phosphor-icons/react';
import { EASE_EXPO } from '../lib/motion';

/*
 * Detailed, animated UI mockups used as project artwork.
 * Each one is designed on a fixed 640×440 stage and scaled to fit, so it stays
 * perfectly proportioned and crisp at any screen size.
 */

function ScaledStage({ w = 640, h = 440, children }) {
  const ref = useRef(null);
  const [s, setS] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const measure = () => {
      const { width, height } = el.getBoundingClientRect();
      if (width && height) setS(Math.min(width / w, height / h));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [w, h]);
  return (
    <div ref={ref} className="relative h-full w-full">
      <div
        className="absolute left-1/2 top-1/2"
        style={{ width: w, height: h, transform: `translate(-50%, -50%) scale(${s})`, opacity: s ? 1 : 0 }}
      >
        {children}
      </div>
    </div>
  );
}

// Children inherit "hidden" → "show" from ONE in-view trigger on the mockup root
// (instead of one IntersectionObserver target per element — much cheaper while scrolling).
const inView = (delay = 0, from = { opacity: 0, y: 14 }) => ({
  variants: {
    hidden: from,
    show: { opacity: 1, y: 0, x: 0, scale: 1, transition: { duration: 0.9, ease: EASE_EXPO, delay } },
  },
});

const draw = (delay = 0) => ({
  variants: {
    hidden: { pathLength: 0 },
    show: { pathLength: 1, transition: { duration: 2.2, ease: EASE_EXPO, delay } },
  },
});

function Browser({ url, dark = true, children, className = '' }) {
  return (
    <div className={`flex h-full w-full flex-col overflow-hidden rounded-[14px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.85)] ${dark ? 'border border-white/10' : 'border border-black/10'} ${className}`}>
      <div className={`flex items-center gap-1.5 px-3.5 py-2.5 ${dark ? 'bg-white/[0.04]' : 'bg-black/[0.04]'}`}>
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className={`mx-auto rounded-md px-10 py-1 font-mono text-[10px] ${dark ? 'bg-white/[0.06] text-white/50' : 'bg-black/[0.05] text-black/50'}`}>{url}</span>
      </div>
      <div className="relative flex-1 overflow-hidden">{children}</div>
    </div>
  );
}

/* ───────────────── Nexora — luxury watch store ───────────────── */
function Watch({ size = 190, spin = true }) {
  return (
    <div
      className="relative rounded-full p-[9px]"
      style={{
        width: size,
        height: size,
        background: 'conic-gradient(from 210deg, #f7e6bf, #9c7a43, #f3dcaa, #6e5430, #e9cf98, #8a6a3a, #f7e6bf)',
        boxShadow: '0 30px 60px -15px rgba(217,183,126,0.45), inset 0 0 0 1px rgba(255,255,255,0.4)',
      }}
    >
      <div className="relative h-full w-full rounded-full" style={{ background: 'radial-gradient(circle at 40% 35%, #231c14, #0b0906 70%)' }}>
        {Array.from({ length: 12 }).map((_, i) => (
          <span key={i} className="absolute left-1/2 top-1/2 h-1/2 w-px origin-top" style={{ transform: `rotate(${i * 30 + 180}deg)` }}>
            <span className={`absolute bottom-[6%] left-1/2 -translate-x-1/2 bg-[#d9b77e] ${i % 3 === 0 ? 'h-[14%] w-[3px]' : 'h-[8%] w-[2px]'}`} />
          </span>
        ))}
        {size > 60 && (
          <span className="absolute left-1/2 top-[28%] -translate-x-1/2 font-serif text-[11px] tracking-[0.3em] text-[#d9b77e]">NEXORA</span>
        )}
        <span className="absolute bottom-1/2 left-1/2 h-[26%] w-[4px] origin-bottom -translate-x-1/2 rounded-full bg-[#f3e4c5]" style={{ transform: 'rotate(-50deg)' }} />
        <span className="absolute bottom-1/2 left-1/2 h-[36%] w-[3px] origin-bottom -translate-x-1/2 rounded-full bg-[#f3e4c5]" style={{ transform: 'rotate(62deg)' }} />
        {spin && (
          <span className="absolute inset-0 animate-tick">
            <span className="absolute bottom-1/2 left-1/2 h-[40%] w-px -translate-x-1/2 bg-[#ff7a45]" />
          </span>
        )}
        <span className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d9b77e]" />
      </div>
    </div>
  );
}

function Store() {
  const products = [
    ['Aurum 40', '$1,240'],
    ['Noir 38', '$980'],
    ['Lumière', '$1,560'],
  ];
  return (
    <Browser url="nexora.store" className="bg-[#0e0b08]">
      <div className="flex items-center justify-between px-6 py-4 text-[#efe4cf]">
        <span className="font-serif text-[20px] tracking-[0.32em]">NEXORA</span>
        <div className="flex gap-5 text-[11px] text-[#b9ad98]">
          <span className="text-[#efe4cf]">Watches</span>
          <span>Jewelry</span>
          <span>Atelier</span>
          <span>Journal</span>
        </div>
        <span className="flex items-center gap-1.5 text-[11px]">
          <ShoppingBag size={15} /> Bag (2)
        </span>
      </div>
      <div className="grid grid-cols-[1.1fr_1fr] items-center gap-2 px-7">
        <motion.div {...inView(0.1)}>
          <p className="text-[9px] tracking-[0.28em] text-[#d9b77e]">NEW COLLECTION · 2026</p>
          <h4 className="mt-2 font-serif text-[46px] leading-[0.95] text-[#f3ead8]">
            Timeless,
            <br />
            <i className="text-[#d9b77e]">redefined.</i>
          </h4>
          <p className="mt-3 max-w-[230px] text-[11px] leading-relaxed text-[#a89c88]">Swiss-made automatic watches, hand-finished in limited editions of 250.</p>
          <div className="mt-4 flex items-center gap-4">
            <span className="rounded-full bg-[#d9b77e] px-4 py-2 text-[11px] font-semibold text-[#1a140c]">Shop the collection</span>
            <span className="text-[11px] text-[#efe4cf]">Book a viewing →</span>
          </div>
        </motion.div>
        <motion.div className="flex justify-center" {...inView(0.25, { opacity: 0, scale: 0.85 })}>
          <Watch size={200} />
        </motion.div>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3 px-6">
        {products.map(([n, p], i) => (
          <motion.div key={n} className="flex items-center gap-3 rounded-xl border border-[#2a2219] bg-[#15110c] p-2.5" {...inView(0.35 + i * 0.1)}>
            <Watch size={40} spin={false} />
            <div>
              <p className="text-[11px] text-[#efe4cf]">{n}</p>
              <p className="text-[10px] text-[#d9b77e]">{p}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Browser>
  );
}

/* ───────────────── Qasr POS — restaurant point of sale ───────────────── */
function Pos() {
  const items = [
    [ForkKnife, 'Mixed Grill', '14.50', 2],
    [Hamburger, 'Shawarma', '9.50', 0],
    [Carrot, 'Falafel Wrap', '5.00', 0],
    [BowlFood, 'Hummus', '4.50', 1],
    [Pizza, 'Manakish', '3.50', 0],
    [Orange, 'Fresh Juice', '3.00', 1],
    [Coffee, 'Arabic Coffee', '2.50', 0],
    [IceCream, 'Kunafa', '6.00', 1],
    [Cookie, 'Baklava', '5.50', 0],
  ];
  const lines = [
    ['2×', 'Mixed Grill', '29.00'],
    ['1×', 'Hummus', '4.50'],
    ['1×', 'Fresh Juice', '3.00'],
    ['1×', 'Kunafa', '6.00'],
  ];
  return (
    <div className="flex h-full w-full rounded-[30px] border-[9px] border-[#261a12] bg-[#120c08] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]">
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[14px] font-semibold text-white">Qasr · Downtown</p>
            <p className="text-[10px] text-[#a08a78]">Wed, 12:45 · Shift A · Rami</p>
          </div>
          <span className="grid h-8 w-8 place-items-center rounded-full bg-white/5 text-[#ffb27a]">
            <Bell size={15} />
          </span>
        </div>
        <div className="mt-3 flex gap-1.5">
          {['All', 'Grills', 'Mezze', 'Drinks', 'Desserts'].map((c, i) => (
            <span key={c} className={`rounded-full px-3 py-1 text-[10px] ${i === 0 ? 'bg-[#ff9f43] font-semibold text-[#1a0d06]' : 'bg-white/[0.05] text-[#c9b6a6]'}`}>
              {c}
            </span>
          ))}
        </div>
        <div className="mt-3 grid flex-1 grid-cols-3 gap-2">
          {items.map(([Icon, n, p, q], i) => (
            <motion.div
              key={n}
              className={`relative flex flex-col justify-between rounded-xl p-2.5 ${q ? 'bg-[#ff9f43]/[0.12] ring-1 ring-[#ff9f43]/60' : 'bg-white/[0.04]'}`}
              {...inView(0.05 + i * 0.04, { opacity: 0, scale: 0.9 })}
            >
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#ff9f43]/15 text-[#ffb27a]">
                <Icon size={15} weight="duotone" />
              </span>
              <div>
                <p className="text-[11px] font-medium text-white">{n}</p>
                <p className="text-[10px] text-[#c9b6a6]">${p}</p>
              </div>
              {q > 0 && <span className="absolute right-2 top-2 grid h-4 w-4 place-items-center rounded-full bg-[#ff9f43] text-[9px] font-bold text-[#1a0d06]">{q}</span>}
            </motion.div>
          ))}
        </div>
      </div>
      <div className="m-3 ml-0 flex w-[200px] flex-col rounded-2xl bg-[#1c130d] p-4">
        <p className="text-[14px] font-semibold text-white">Table 07</p>
        <p className="text-[10px] text-[#a08a78]">3 guests · Dine-in · #4821</p>
        <div className="mt-4 flex-1 space-y-2.5">
          {lines.map(([q, n, p], i) => (
            <motion.div key={n} className="flex items-center justify-between text-[11px]" {...inView(0.4 + i * 0.12, { opacity: 0, x: 12 })}>
              <span className="text-[#c9b6a6]">
                <span className="text-[#ffb27a]">{q}</span> {n}
              </span>
              <span className="text-white">{p}</span>
            </motion.div>
          ))}
        </div>
        <div className="space-y-1 border-t border-dashed border-white/10 pt-3 text-[10px] text-[#a08a78]">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>42.50</span>
          </div>
          <div className="flex justify-between">
            <span>VAT 8%</span>
            <span>3.40</span>
          </div>
          <div className="flex items-baseline justify-between pt-1">
            <span className="text-[11px] text-white">Total</span>
            <span className="font-display text-[22px] font-semibold text-white">$45.90</span>
          </div>
        </div>
        <div className="mt-3 flex gap-2">
          <span className="rounded-lg border border-white/10 px-3 py-2 text-[10px] text-[#c9b6a6]">Split</span>
          <span className="relative flex-1 rounded-lg bg-[#ff9f43] py-2 text-center text-[11px] font-semibold text-[#1a0d06]">
            <span className="absolute inset-0 animate-ping2 rounded-lg bg-[#ff9f43]/40" />
            <span className="relative">Charge $45.90</span>
          </span>
        </div>
      </div>
    </div>
  );
}

/* ───────────────── Pulse Metrics — SaaS dashboard ───────────────── */
function Dashboard() {
  const nav = [
    [House, 'Overview', true],
    [ChartBar, 'Reports'],
    [Users, 'Customers'],
    [CreditCard, 'Billing'],
    [Gear, 'Settings'],
  ];
  const kpis = [
    ['Revenue', '$84.2k', '+12.4%'],
    ['Customers', '12,480', '+8.1%'],
    ['Churn', '1.9%', '−0.4%'],
  ];
  return (
    <div className="flex h-full w-full overflow-hidden rounded-[16px] border border-white/10 bg-[#0c0a1c] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]">
      <div className="w-[132px] bg-[#110e26] p-4">
        <div className="flex items-center gap-2">
          <span className="h-5 w-5 rounded-md bg-gradient-to-br from-[#9b7bff] to-[#22d3ee]" />
          <span className="font-display text-[14px] font-semibold text-white">pulse</span>
        </div>
        <div className="mt-6 space-y-1">
          {nav.map(([Icon, l, on]) => (
            <div key={l} className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-[11px] ${on ? 'bg-[#9b7bff]/20 text-white' : 'text-[#8f89b8]'}`}>
              <Icon size={13} weight={on ? 'fill' : 'regular'} /> {l}
            </div>
          ))}
        </div>
        <div className="mt-8 rounded-xl bg-gradient-to-br from-[#9b7bff]/30 to-[#22d3ee]/10 p-2.5">
          <p className="text-[10px] font-semibold text-white">Growth plan</p>
          <p className="mt-0.5 text-[9px] text-[#b8b2e0]">18 days left</p>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[16px] font-semibold text-white">Good morning, Sara</p>
            <p className="text-[10px] text-[#8f89b8]">Here's how your 6 stores performed</p>
          </div>
          <span className="flex items-center gap-1 rounded-full border border-white/10 px-2.5 py-1 text-[10px] text-[#c9c4ea]">
            Last 30 days <CaretDown size={10} />
          </span>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2.5">
          {kpis.map(([l, v, d], i) => (
            <motion.div key={l} className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-3" {...inView(0.1 + i * 0.08)}>
              <p className="text-[10px] text-[#8f89b8]">{l}</p>
              <p className="mt-1 font-display text-[20px] font-semibold text-white">{v}</p>
              <span className="mt-1 inline-block rounded-full bg-emerald-400/15 px-1.5 py-0.5 text-[9px] font-medium text-emerald-300">{d}</span>
            </motion.div>
          ))}
        </div>
        <div className="relative mt-3 flex-1 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
          <div className="flex items-center justify-between text-[10px]">
            <span className="font-medium text-white">Revenue</span>
            <span className="flex gap-3 text-[#8f89b8]">
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#9b7bff]" /> 2026
              </span>
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#22d3ee]" /> 2025
              </span>
            </span>
          </div>
          <svg viewBox="0 0 400 120" preserveAspectRatio="none" className="absolute inset-x-3 bottom-6 top-8 h-[calc(100%-56px)] w-[calc(100%-24px)]">
            <defs>
              <linearGradient id="pm-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#9b7bff" stopOpacity="0.5" />
                <stop offset="1" stopColor="#9b7bff" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[30, 60, 90].map((y) => (
              <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="rgba(255,255,255,0.05)" />
            ))}
            <motion.path
              d="M0 96 C 40 90, 60 70, 100 74 S 160 92, 200 62 S 270 30, 310 40 S 370 14, 400 10 L400 120 L0 120Z"
              fill="url(#pm-fill)"
              variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 1.4, delay: 0.8 } } }}
            />
            <motion.path d="M0 96 C 40 90, 60 70, 100 74 S 160 92, 200 62 S 270 30, 310 40 S 370 14, 400 10" fill="none" stroke="#9b7bff" strokeWidth="2.5" vectorEffect="non-scaling-stroke" {...draw(0.3)} />
            <motion.path d="M0 104 C 50 100, 90 92, 130 94 S 210 80, 250 82 S 330 64, 400 58" fill="none" stroke="#22d3ee" strokeWidth="1.5" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" {...draw(0.6)} />
          </svg>
          <div className="absolute inset-x-3 bottom-2 flex justify-between text-[8px] text-[#6d6799]">
            {['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'].map((w) => (
              <span key={w}>{w}</span>
            ))}
          </div>
        </div>
        <motion.div className="mt-3 flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#9b7bff]/20 to-transparent p-2.5" {...inView(0.9)}>
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#9b7bff]/30 text-white">
            <Sparkle size={14} weight="fill" />
          </span>
          <p className="text-[10px] text-[#d6d1f5]">
            <b className="text-white">AI insight:</b> Saturday sales are up 18% — restock your top 5 products by Friday.
          </p>
        </motion.div>
      </div>
    </div>
  );
}

/* ───────────────── Atlas Clinic — desktop app ───────────────── */
function DesktopApp() {
  const rows = [
    ['09:00', 'Sara Mansour', 'SM', 'Dr. Haddad', 'Checked in', '#34d399'],
    ['09:30', 'Omar Khalil', 'OK', 'Dr. Nasser', 'In room', '#2ee6c4'],
    ['10:00', 'Lina Haddad', 'LH', 'Dr. Haddad', 'Waiting', '#fbbf24'],
    ['10:30', 'Karim Aoun', 'KA', 'Dr. Saleh', 'Confirmed', '#60a5fa'],
    ['11:00', 'Maya Fares', 'MF', 'Dr. Nasser', 'Confirmed', '#60a5fa'],
    ['11:30', 'Ziad Rahme', 'ZR', 'Dr. Saleh', 'New', '#94a3b8'],
  ];
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-[12px] border border-white/10 bg-[#08161a] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]">
      <div className="flex items-center justify-between bg-[#0c2024] px-3 py-2">
        <span className="flex items-center gap-2 text-[11px] text-[#a6cfca]">
          <span className="grid h-4 w-4 place-items-center rounded bg-[#2ee6c4] text-[#05211d]">
            <FirstAidKit size={11} weight="fill" />
          </span>
          Atlas Clinic — Appointments
        </span>
        <span className="flex gap-4 text-[11px] text-[#7fa8a3]">
          <span>—</span>
          <span>▢</span>
          <span>✕</span>
        </span>
      </div>
      <div className="flex flex-1">
        <div className="flex w-12 flex-col items-center gap-4 border-r border-white/5 pt-4 text-[#5f8a85]">
          <CalendarBlank size={18} weight="fill" className="text-[#2ee6c4]" />
          <Users size={18} />
          <Receipt size={18} />
          <FirstAidKit size={18} />
          <Gear size={18} />
        </div>
        <div className="flex-1 p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="font-display text-[20px] font-semibold text-white">Today</p>
              <p className="text-[10px] text-[#7fa8a3]">Friday, 21 Nov · 24 appointments</p>
            </div>
            <span className="flex items-center gap-1 rounded-lg bg-[#2ee6c4] px-3 py-1.5 text-[10px] font-semibold text-[#05211d]">
              <Plus size={11} weight="bold" /> New appointment
            </span>
          </div>
          <div className="mt-4 grid grid-cols-[52px_1.5fr_1fr_88px] px-2 text-[9px] uppercase tracking-wider text-[#5f8a85]">
            <span>Time</span>
            <span>Patient</span>
            <span>Doctor</span>
            <span>Status</span>
          </div>
          <div className="mt-1.5 space-y-1.5">
            {rows.map(([t, n, ini, d, s, c], i) => (
              <motion.div
                key={n}
                className={`grid grid-cols-[52px_1.5fr_1fr_88px] items-center rounded-lg px-2 py-1.5 text-[11px] ${i === 2 ? 'bg-[#2ee6c4]/10 ring-1 ring-[#2ee6c4]/40' : 'bg-white/[0.025]'}`}
                {...inView(0.08 + i * 0.07, { opacity: 0, x: -14 })}
              >
                <span className="font-mono text-[10px] text-[#a6cfca]">{t}</span>
                <span className="flex items-center gap-2 text-white">
                  <span className="grid h-5 w-5 place-items-center rounded-full text-[8px] font-bold text-[#05211d]" style={{ background: c }}>
                    {ini}
                  </span>
                  {n}
                </span>
                <span className="text-[#a6cfca]">{d}</span>
                <span className="justify-self-start rounded-full px-2 py-0.5 text-[9px] font-medium" style={{ color: c, background: `${c}1f` }}>
                  {s}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="w-[150px] border-l border-white/5 p-3">
          <p className="text-[10px] font-medium text-white">November 2026</p>
          <div className="mt-2 grid grid-cols-7 gap-1 text-center text-[8px] text-[#7fa8a3]">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
              <span key={i}>{d}</span>
            ))}
            {Array.from({ length: 30 }).map((_, i) => (
              <span key={i} className={`rounded py-0.5 ${i + 1 === 21 ? 'bg-[#2ee6c4] font-bold text-[#05211d]' : [3, 9, 14, 17, 25].includes(i) ? 'bg-white/[0.07] text-white' : ''}`}>
                {i + 1}
              </span>
            ))}
          </div>
          <div className="mt-4 rounded-lg bg-white/[0.04] p-2.5">
            <p className="text-[9px] uppercase tracking-wider text-[#5f8a85]">Next patient</p>
            <p className="mt-1 text-[11px] font-medium text-white">Lina Haddad</p>
            <p className="text-[9px] text-[#a6cfca]">10:00 · Follow-up</p>
          </div>
          <div className="mt-2 rounded-lg bg-white/[0.04] p-2.5">
            <p className="text-[9px] uppercase tracking-wider text-[#5f8a85]">Pharmacy</p>
            <p className="mt-1 text-[11px] font-medium text-white">3 items low</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────────────── Lumen Realty — website + SEO (light) ───────────────── */
function House3({ hue = 0 }) {
  return (
    <div className="relative h-[92px] overflow-hidden rounded-lg" style={{ background: `linear-gradient(180deg, hsl(${28 + hue},70%,80%) 0%, hsl(${200 + hue},45%,78%) 100%)` }}>
      <span className="absolute bottom-0 left-[12%] h-[62%] w-[34%] rounded-t-sm bg-[#efe6da]" />
      <span className="absolute bottom-0 left-[44%] h-[82%] w-[30%] rounded-t-sm bg-[#fbf7f1]" />
      <span className="absolute bottom-0 right-[6%] h-[48%] w-[22%] rounded-t-sm bg-[#e4d6c3]" />
      {[0, 1, 2].map((r) =>
        [0, 1].map((c) => (
          <span key={`${r}${c}`} className="absolute h-[9%] w-[7%] bg-[#9cc3d9]" style={{ left: `${49 + c * 12}%`, bottom: `${16 + r * 20}%` }} />
        )),
      )}
      <span className="absolute inset-x-0 bottom-0 h-[10%] bg-[#7aa36a]" />
    </div>
  );
}

function Realty() {
  const homes = [
    ['Marina View', '3 bd · 2 ba · 160 m²', '$420,000'],
    ['Cedar Heights', '4 bd · 3 ba · 210 m²', '$615,000'],
    ['Olive Court', '2 bd · 1 ba · 95 m²', '$248,000'],
  ];
  return (
    <div className="relative h-full w-full">
      <Browser url="lumenrealty.com" dark={false} className="bg-[#fbf7f1]">
        <div className="flex items-center justify-between px-6 py-3.5">
          <span className="font-serif text-[22px] text-[#2b2118]">Lumen</span>
          <div className="flex gap-5 text-[11px] text-[#7a6a58]">
            <span className="text-[#2b2118]">Buy</span>
            <span>Rent</span>
            <span>Sell</span>
            <span>Agents</span>
          </div>
          <span className="rounded-full bg-[#2b2118] px-3.5 py-1.5 text-[10px] font-medium text-white">Book a visit</span>
        </div>
        <div className="px-6">
          <motion.h4 className="font-serif text-[40px] leading-[1] text-[#2b2118]" {...inView(0.1)}>
            Find a home that <i className="text-[#d9773f]">feels</i> like you.
          </motion.h4>
          <motion.div className="mt-4 flex items-center rounded-full bg-white p-1.5 pl-5 text-[10px] text-[#7a6a58] shadow-[0_10px_30px_-12px_rgba(43,33,24,0.35)]" {...inView(0.25)}>
            <span className="flex-1">
              <b className="block text-[#2b2118]">Location</b>Marina District
            </span>
            <span className="h-6 w-px bg-black/10" />
            <span className="flex-1 pl-4">
              <b className="block text-[#2b2118]">Type</b>Apartment
            </span>
            <span className="h-6 w-px bg-black/10" />
            <span className="flex-1 pl-4">
              <b className="block text-[#2b2118]">Budget</b>$300k – $650k
            </span>
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#d9773f] text-white">
              <MagnifyingGlass size={15} weight="bold" />
            </span>
          </motion.div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {homes.map(([n, m, p], i) => (
              <motion.div key={n} {...inView(0.35 + i * 0.1)}>
                <House3 hue={i * 14} />
                <p className="mt-1.5 text-[11px] font-semibold text-[#2b2118]">{n}</p>
                <p className="text-[9px] text-[#7a6a58]">{m}</p>
                <p className="text-[11px] font-semibold text-[#d9773f]">{p}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Browser>
      <motion.div
        className="absolute -right-3 top-[42%] w-[190px] rounded-2xl border border-black/5 bg-white p-3 shadow-[0_24px_50px_-18px_rgba(43,33,24,0.45)]"
        variants={{
          hidden: { opacity: 0, x: 30, rotate: 4 },
          show: { opacity: 1, x: 0, rotate: -3, transition: { duration: 1.2, ease: EASE_EXPO, delay: 0.7 } },
        }}
      >
        <p className="flex items-center gap-1.5 text-[9px] text-[#7a6a58]">
          <MagnifyingGlass size={10} /> “apartments marina district”
        </p>
        <div className="mt-2 flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#d9773f] font-display text-[12px] font-bold text-white">#1</span>
          <div>
            <p className="text-[11px] font-semibold text-[#2b2118]">lumenrealty.com</p>
            <p className="text-[9px] text-emerald-600">+310% organic traffic</p>
          </div>
        </div>
        <svg viewBox="0 0 100 30" className="mt-2 h-7 w-full">
          <motion.path d="M0 28 L14 26 L28 24 L42 19 L56 16 L70 10 L84 6 L100 2" fill="none" stroke="#10b981" strokeWidth="2" vectorEffect="non-scaling-stroke" {...draw(1)} />
        </svg>
      </motion.div>
    </div>
  );
}

/* ───────────────── Orbit Go — delivery apps ───────────────── */
const ROUTE = 'M38 330 C 38 280, 120 290, 118 230 S 60 170, 104 120 S 160 90, 150 50';

function PhoneFrame({ children, className = '' }) {
  return (
    <div className={`relative h-[420px] w-[205px] rounded-[34px] border-[6px] border-[#1d2a19] bg-[#0b140a] p-1 shadow-[0_40px_80px_-25px_rgba(0,0,0,0.9)] ${className}`}>
      <span className="absolute left-1/2 top-2 z-10 h-[18px] w-[70px] -translate-x-1/2 rounded-full bg-black" />
      <div className="relative h-full w-full overflow-hidden rounded-[28px] bg-[#0d1a10]">{children}</div>
    </div>
  );
}

function Delivery() {
  return (
    <div className="flex h-full w-full items-center justify-center gap-7">
      <motion.div {...inView(0, { opacity: 0, y: 30 })}>
        <PhoneFrame className="-rotate-[4deg]">
          <svg viewBox="0 0 193 400" className="absolute inset-0 h-full w-full">
            {[60, 140, 220, 300].map((y) => (
              <line key={`h${y}`} x1="0" x2="193" y1={y} y2={y + 14} stroke="#1c2f1b" strokeWidth="9" />
            ))}
            {[50, 120, 170].map((x) => (
              <line key={`v${x}`} x1={x} x2={x - 10} y1="0" y2="400" stroke="#1c2f1b" strokeWidth="7" />
            ))}
            <rect x="130" y="160" width="50" height="40" rx="6" fill="#16331a" />
            <path d={ROUTE} fill="none" stroke="#b6f03c" strokeOpacity="0.25" strokeWidth="9" strokeLinecap="round" />
            <path d={ROUTE} fill="none" stroke="#b6f03c" strokeWidth="3" strokeLinecap="round" strokeDasharray="8 8" className="animate-dash" />
          </svg>
          <span
            className="absolute left-0 top-0 grid h-6 w-6 animate-drive place-items-center rounded-full bg-[#b6f03c] text-[#0d1a10] shadow-[0_0_16px_#b6f03c]"
            style={{ offsetPath: `path('${ROUTE}')`, offsetRotate: '0deg' }}
          >
            <NavigationArrow size={12} weight="fill" />
          </span>
          <span className="absolute left-[140px] top-[38px] grid h-6 w-6 place-items-center rounded-full border-2 border-white bg-[#0d1a10]">
            <House size={11} weight="fill" className="text-white" />
          </span>
          <div className="absolute inset-x-2 top-8 flex items-center gap-2 rounded-full bg-[#0b140a]/95 px-3 py-2 text-[10px] text-white">
            <span className="h-2 w-2 rounded-full bg-[#b6f03c]" /> Deliver to · Home
          </div>
          <div className="absolute inset-x-2 bottom-2 rounded-[22px] bg-[#0b140a]/95 p-3.5">
            <p className="text-[9px] uppercase tracking-wider text-[#8fa886]">Arriving in</p>
            <p className="font-display text-[24px] font-semibold leading-tight text-white">8 min</p>
            <div className="mt-2 flex gap-1">
              <span className="h-1 flex-1 rounded-full bg-[#b6f03c]" />
              <span className="h-1 flex-1 rounded-full bg-[#b6f03c]" />
              <span className="h-1 flex-1 rounded-full bg-white/15" />
            </div>
            <div className="mt-3 flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-[#b6f03c]/20 text-[10px] font-bold text-[#b6f03c]">K</span>
              <div className="flex-1">
                <p className="text-[10px] font-medium text-white">Karim</p>
                <p className="text-[8px] text-[#8fa886]">Toyota Prius · 4.9 ★</p>
              </div>
              <span className="grid h-7 w-7 place-items-center rounded-full bg-[#b6f03c] text-[#0d1a10]">
                <Phone size={12} weight="fill" />
              </span>
            </div>
          </div>
        </PhoneFrame>
      </motion.div>
      <motion.div {...inView(0.15, { opacity: 0, y: 50 })}>
        <PhoneFrame className="translate-y-6 rotate-[3deg]">
          <div className="p-4 pt-9">
            <p className="text-[9px] uppercase tracking-wider text-[#8fa886]">Order #2207</p>
            <p className="font-display text-[18px] font-semibold text-white">Burger Lab</p>
            <div className="mt-1 flex items-center gap-1 text-[9px] text-[#b6f03c]">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} size={9} weight="fill" />
              ))}
              <span className="ml-1 text-[#8fa886]">4.8 · 1.2 km</span>
            </div>
            <div className="mt-4 space-y-2">
              {[
                [Hamburger, 'Smash Burger', '2×', '$17.00'],
                [Carrot, 'Sweet Fries', '1×', '$4.50'],
                [Orange, 'Fresh Lemonade', '2×', '$6.00'],
              ].map(([Icon, n, q, p], i) => (
                <motion.div key={n} className="flex items-center gap-2.5 rounded-xl bg-white/[0.05] p-2" {...inView(0.4 + i * 0.12)}>
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#b6f03c]/15 text-[#b6f03c]">
                    <Icon size={15} weight="duotone" />
                  </span>
                  <div className="flex-1">
                    <p className="text-[10px] font-medium text-white">{n}</p>
                    <p className="text-[9px] text-[#8fa886]">{q}</p>
                  </div>
                  <span className="text-[10px] text-white">{p}</span>
                </motion.div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
              <span className="text-[10px] text-[#8fa886]">Total</span>
              <span className="font-display text-[16px] font-semibold text-white">$27.50</span>
            </div>
            <div className="mt-3 flex items-center justify-center gap-1.5 rounded-xl bg-[#b6f03c] py-2.5 text-[11px] font-semibold text-[#0d1a10]">
              <CheckCircle size={13} weight="fill" /> Track order
            </div>
          </div>
        </PhoneFrame>
      </motion.div>
    </div>
  );
}

const MAP = { store: Store, pos: Pos, dashboard: Dashboard, desktop: DesktopApp, realty: Realty, delivery: Delivery };

export default function ProjectVisual({ type, className = '' }) {
  const Comp = MAP[type] || Store;
  return (
    <motion.div className={`relative h-full w-full ${className}`} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
      <ScaledStage>
        <Comp />
      </ScaledStage>
    </motion.div>
  );
}
