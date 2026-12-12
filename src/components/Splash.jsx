import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useMotionValueEvent, useTransform, animate } from 'framer-motion';
import { EASE_EXPO, EASE_IN_OUT } from '../lib/motion';
import { JA_D, JA_VIEWBOX } from './JAMark';

/*
 * ─────────────────────────────────────────────────────────────
 *  "Horizon" — the JAF-AURION intro
 *
 *  1. A line of light ignites across the screen (the horizon).
 *  2. The emblem rises on it; a comet traces REAL loading progress around it,
 *     ripples pulse outward, stardust drifts up.
 *  3. The wordmark rises letter by letter and catches a metallic glint,
 *     framed by a cinematic HUD (corners, phase word, big counter).
 *  4. Exit: the screen splits open along the horizon like two doors, a flash of
 *     light escapes, and the emblem flies into its place in the hero —
 *     one continuous shot from intro to site.
 *
 *  Performance: every ENTRANCE is a CSS animation on an inner layer (runs on the
 *  compositor, smooth even while the page boots); framer-motion only drives the
 *  live progress and the EXIT on outer wrappers.
 * ─────────────────────────────────────────────────────────────
 */

const NAME = 'JAF-AURION';
const PHASES = ['Design', 'Engineering', 'Growth'];
const EXPO = 'cubic-bezier(0.16, 1, 0.3, 1)';
const INOUT = 'cubic-bezier(0.76, 0, 0.24, 1)';
const css = (name, duration, delay, ease = EXPO) => ({ animation: `${name} ${duration}s ${ease} ${delay}s both` });

// deterministic "random" stardust
const DUST = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 57 + 11) % 100}%`,
  top: `${18 + ((i * 41) % 72)}%`,
  size: i % 4 === 0 ? 3 : 2,
  delay: `${((i * 0.71) % 5).toFixed(2)}s`,
  duration: `${4.5 + (i % 5) * 0.7}s`,
}));

/*
 * The JA monogram reveal — "engrave, then cast":
 *   1. a hairline of light engraves the letter contours,
 *   2. chrome pours into the engraving (fill rises from the base),
 *   3. a sheen of light sweeps across, a soft blue bloom settles behind,
 *   4. the mark gives a tiny "settle" pulse.
 */
function SplashMark({ t }) {
  const id = useId().replace(/:/g, '');
  const engraveDelay = 0.5 * t;
  const engraveDur = 1.5 * Math.max(t, 0.5);
  const castDelay = engraveDelay + engraveDur * 0.62;
  const castDur = 0.9 * Math.max(t, 0.5);
  const done = castDelay + castDur;

  return (
    <div className="absolute inset-[15%]">
      {/* blue bloom behind */}
      <svg viewBox={JA_VIEWBOX} className="absolute inset-0 h-full w-full overflow-visible" style={css('intro-fade', 1, done - 0.3, 'ease-out')} aria-hidden>
        <defs>
          <filter id={`${id}-bloom`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>
        <path d={JA_D} fill="#1f7bff" opacity="0.6" filter={`url(#${id}-bloom)`} />
      </svg>

      <svg viewBox={JA_VIEWBOX} className="absolute inset-0 h-full w-full overflow-visible" role="img" aria-label="JAF-AURION" style={css('ja-settle', 0.9, done - 0.05, INOUT)}>
        <defs>
          <linearGradient id={`${id}-chrome`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="100">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.45" stopColor="#eef3f9" />
            <stop offset="0.7" stopColor="#b9c7d8" />
            <stop offset="1" stopColor="#f2f6fb" />
          </linearGradient>
          {/* the pour: a rising mask */}
          <mask id={`${id}-pour`} maskUnits="userSpaceOnUse" x="-20" y="-20" width="140" height="150">
            <rect x="-20" y="-20" width="140" height="150" fill="#fff" style={{ transformBox: 'view-box', transformOrigin: '0 105px', ...css('ja-pour', castDur, castDelay, INOUT) }} />
          </mask>
          <linearGradient id={`${id}-band`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#fff" stopOpacity="1" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <mask id={`${id}-sheen`} maskUnits="userSpaceOnUse" x="-60" y="-40" width="220" height="190">
            <g transform="skewX(-18)">
              <rect x="0" y="-40" width="22" height="190" fill={`url(#${id}-band)`} style={css('ja-sheen', 1.2, done + 0.05, INOUT)} />
            </g>
          </mask>
        </defs>

        {/* 1 · engraving */}
        <path
          d={JA_D}
          fill="none"
          stroke="#a9f0ff"
          strokeWidth="0.7"
          pathLength="1"
          strokeDasharray="1 1"
          style={css('ja-draw', engraveDur, engraveDelay, INOUT)}
        />
        {/* 2 · chrome cast */}
        <path d={JA_D} fill={`url(#${id}-chrome)`} mask={`url(#${id}-pour)`} />
        {/* 3 · sheen */}
        <path d={JA_D} fill="#ffffff" mask={`url(#${id}-sheen)`} opacity="0.95" />
      </svg>
    </div>
  );
}


const DOOR = { duration: 1.15, ease: EASE_IN_OUT, delay: 0.22 };
const FADE_OUT = (duration = 0.3) => ({ opacity: 0, transition: { duration, ease: EASE_IN_OUT } });

export default function Splash({ onDone }) {
  const quick = useMemo(() => {
    try {
      return sessionStorage.getItem('jaf-intro') === '1';
    } catch {
      return false;
    }
  }, []);
  const t = quick ? 0.35 : 1; // timeline scale for repeat visits

  const progress = useMotionValue(0);
  const pct = useTransform(progress, (v) => String(Math.round(v * 100)).padStart(2, '0'));
  const comet = useTransform(progress, (v) => v * 360);
  const [phase, setPhase] = useState(0);
  const [flight, setFlight] = useState(null);
  const stageRef = useRef(null);
  const done = useRef(false);

  useMotionValueEvent(progress, 'change', (v) => {
    const p = v < 0.36 ? 0 : v < 0.7 ? 1 : 2;
    setPhase((prev) => (prev === p ? prev : p));
  });

  useEffect(() => {
    const fonts = document.fonts?.ready ?? Promise.resolve();
    const loaded = new Promise((resolve) => {
      if (document.readyState === 'complete') resolve();
      else window.addEventListener('load', resolve, { once: true });
    });
    const assets = Promise.race([Promise.all([fonts, loaded]), new Promise((r) => setTimeout(r, 4500))]);

    let alive = true;
    let second;
    const timers = [];
    const first = animate(progress, 0.88, { duration: quick ? 0.8 : 2.3, ease: [0.42, 0, 0.18, 1], delay: quick ? 0.1 : 0.35 });

    const finish = () => {
      if (done.current || !alive) return;
      done.current = true;
      // The hero emblem is the same badge (lens + monogram): measure it so the intro emblem can fly into it.
      const hero = document.querySelector('[data-hero-emblem]');
      const stage = stageRef.current;
      if (hero && stage) {
        const a = stage.getBoundingClientRect();
        const b = hero.getBoundingClientRect();
        if (a.width > 0 && b.width > 0) {
          setFlight({ x: b.left + b.width / 2 - (a.left + a.width / 2), y: b.top + b.height / 2 - (a.top + a.height / 2), scale: b.width / a.width });
        }
      }
      try {
        sessionStorage.setItem('jaf-intro', '1');
      } catch {
        /* private mode */
      }
      // let the flight target commit before the exit begins
      timers.push(setTimeout(onDone, 60));
    };

    Promise.all([first, assets]).then(() => {
      if (!alive) return;
      second = animate(progress, 1, { duration: 0.45, ease: [0.3, 0, 0.2, 1] });
      second.then(() => timers.push(setTimeout(finish, quick ? 120 : 380)));
    });

    return () => {
      alive = false;
      first.stop();
      second?.stop();
      timers.forEach(clearTimeout);
    };
  }, [onDone, progress, quick]);

  const emblemExit = flight
    ? {
        x: flight.x,
        y: flight.y,
        scale: flight.scale,
        opacity: [1, 1, 0],
        transition: { duration: 1.15, ease: EASE_IN_OUT, delay: 0.15, opacity: { duration: 1.4, times: [0, 0.82, 1], delay: 0.15 } },
      }
    : { scale: 1.18, y: -18, opacity: 0, transition: { duration: 0.9, ease: EASE_IN_OUT, delay: 0.12 } };

  return (
    <motion.div className="pointer-events-none fixed inset-0 z-[100] overflow-hidden" role="status" aria-label="Loading JAF-AURION">
      {/* ── the two doors ── */}
      <motion.div className="pointer-events-auto absolute inset-x-0 top-0 h-[calc(50%+1px)] overflow-hidden bg-abyss" exit={{ y: '-100%', transition: DOOR }}>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_75%_at_50%_100%,rgba(31,123,255,0.30),rgba(18,48,106,0.12)_45%,transparent_72%)]" />
        <div className="bg-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_55%_90%_at_50%_100%,#000_0%,transparent_75%)]" />
        <span
          className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-glow-200 to-transparent shadow-[0_0_20px_2px_rgba(95,212,255,0.7)]"
          style={css('intro-fade', 0.4, 1.1 * t, 'ease-out')}
        />
      </motion.div>
      <motion.div className="pointer-events-auto absolute inset-x-0 bottom-0 h-[calc(50%+1px)] overflow-hidden bg-abyss" exit={{ y: '100%', transition: DOOR }}>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_75%_at_50%_0%,rgba(31,123,255,0.30),rgba(18,48,106,0.12)_45%,transparent_72%)]" />
        <div className="bg-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_55%_90%_at_50%_0%,#000_0%,transparent_75%)]" />
        <span
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-glow-200 to-transparent shadow-[0_0_20px_2px_rgba(95,212,255,0.7)]"
          style={css('intro-fade', 0.4, 1.1 * t, 'ease-out')}
        />
      </motion.div>

      {/* flash of light escaping as the doors part */}
      <motion.div
        aria-hidden
        className="absolute inset-x-0 top-1/2 -mt-24 h-48 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(169,240,255,0.55),rgba(31,123,255,0.25)_40%,transparent_70%)]"
        initial={{ opacity: 0, scaleY: 0.2 }}
        exit={{ opacity: [0, 1, 0], scaleY: [0.2, 1.6, 3], transition: { duration: 1, ease: EASE_IN_OUT, delay: 0.18 } }}
      />

      {/* ── horizon line + flare ── */}
      <motion.div aria-hidden className="absolute inset-x-0 top-[calc(50%-0.5px)] h-px" exit={FADE_OUT(0.25)}>
        <div
          className="h-full w-full"
          style={{
            background: 'linear-gradient(90deg, transparent 0%, rgba(95,212,255,0.55) 22%, #ffffff 50%, rgba(95,212,255,0.55) 78%, transparent 100%)',
            ...css('intro-line', 1.3 * t, 0.1),
          }}
        />
      </motion.div>
      <motion.div aria-hidden className="absolute left-1/2 top-1/2 h-10 w-[70vw] max-w-[520px] -translate-x-1/2 -translate-y-1/2" exit={FADE_OUT()}>
        <div
          className="h-full w-full rounded-full bg-[radial-gradient(ellipse_at_center,rgba(169,240,255,0.35),transparent_70%)]"
          style={css('intro-flare', 1.4 * t, 0.2, 'ease-out')}
        />
      </motion.div>

      {/* stardust */}
      <motion.div aria-hidden className="absolute inset-0" exit={FADE_OUT()}>
        <div className="absolute inset-0" style={css('intro-fade', 1, 0.6 * t, 'ease-out')}>
          {DUST.map((d, i) => (
            <span
              key={i}
              className="absolute animate-rise rounded-full bg-glow-200 shadow-[0_0_6px_rgba(169,240,255,0.9)]"
              style={{ left: d.left, top: d.top, width: d.size, height: d.size, animationDelay: d.delay, animationDuration: d.duration }}
            />
          ))}
        </div>
      </motion.div>

      {/* ── emblem stage (centred on the horizon) ── */}
      <div ref={stageRef} className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 sm:h-40 sm:w-40">
        <motion.div aria-hidden className="absolute inset-[-75%]" exit={FADE_OUT(0.5)}>
          <div
            className="h-full w-full rounded-full bg-[radial-gradient(circle,rgba(31,123,255,0.42)_0%,rgba(31,123,255,0.12)_35%,transparent_62%)]"
            style={css('intro-halo', 1.8 * t, 0.35 * t)}
          />
        </motion.div>

        <motion.div aria-hidden className="absolute inset-0" exit={FADE_OUT()}>
          {[0, 1, 2].map((i) => (
            <span key={i} className="absolute inset-0 animate-ripple rounded-full border border-glow/40" style={{ animationDelay: `${0.7 * t + i * 0.93}s` }} />
          ))}
        </motion.div>

        {/* progress ring with a comet head */}
        <motion.div aria-hidden className="absolute inset-[-17%]" exit={{ opacity: 0, scale: 1.2, transition: { duration: 0.45, ease: EASE_IN_OUT } }}>
          <div className="absolute inset-0" style={css('intro-ring', 1.4 * t, 0.55 * t)}>
            <svg viewBox="0 0 100 100" className="absolute inset-[-12%] h-[124%] w-[124%] animate-spin-slower opacity-60">
              <circle cx="50" cy="50" r="49" fill="none" stroke="#5fd4ff" strokeOpacity="0.55" strokeWidth="1.3" strokeDasharray="0.35 4.65" />
            </svg>
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full -rotate-90">
              <defs>
                <linearGradient id="splash-arc" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#1f7bff" />
                  <stop offset="1" stopColor="#d9f8ff" />
                </linearGradient>
              </defs>
              <circle cx="50" cy="50" r="49" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="0.6" />
              <motion.circle cx="50" cy="50" r="49" fill="none" stroke="url(#splash-arc)" strokeWidth="1.2" strokeLinecap="round" style={{ pathLength: progress }} />
            </svg>
            <motion.div className="absolute inset-0" style={{ rotate: comet }}>
              <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_14px_4px_rgba(95,212,255,0.95)]" />
            </motion.div>
          </div>
        </motion.div>

        {/* the JA mark — written in one stroke of light */}
        <motion.div className="absolute inset-0" exit={emblemExit}>
          <div className="absolute inset-0" style={css('intro-halo', 1.2 * t, 0.3 * t)}>
            {/* lens: a dark glass disc the mark sits on */}
            <div className="absolute inset-0 rounded-full border border-white/10 bg-[radial-gradient(circle_at_50%_35%,#12306a_0%,#071530_55%,#030a18_100%)] shadow-[0_24px_70px_-18px_rgba(31,123,255,0.8),inset_0_1px_0_rgba(255,255,255,0.12)]" />
          </div>
          <SplashMark t={t} />
        </motion.div>
      </div>

      {/* ── wordmark ── */}
      <motion.div
        className="absolute inset-x-0 top-[calc(50%+104px)] flex flex-col items-center px-6 sm:top-[calc(50%+132px)]"
        exit={{ opacity: 0, y: -14, transition: { duration: 0.35, ease: EASE_IN_OUT } }}
      >
        <div className="relative overflow-hidden pb-1">
          <p className="mr-[-0.26em] flex font-brand text-[1.7rem] font-semibold leading-none tracking-[0.26em] sm:text-[2.5rem]" aria-label={NAME}>
            {NAME.split('').map((ch, i) => {
              const rise = `intro-rise ${1.1 * Math.max(t, 0.6)}s ${EXPO} ${0.9 * t + i * 0.045}s both`;
              const glint = `chrome-glint 1.5s cubic-bezier(0.6, 0, 0.3, 1) ${1.7 * t + i * 0.07}s both`;
              return (
                <span key={i} aria-hidden className={`inline-block ${ch === '-' ? 'text-gold' : 'text-chrome-glint'}`} style={{ animation: ch === '-' ? rise : `${rise}, ${glint}` }}>
                  {ch}
                </span>
              );
            })}
          </p>
        </div>
        <p className="mr-[-0.42em] mt-4 text-[10px] font-medium uppercase text-chrome-300 sm:text-xs" style={css('intro-track', 1.6 * t, 1.25 * t)}>
          Digital Solutions Agency
        </p>
      </motion.div>

      {/* ── HUD: corners, labels, progress ── */}
      <motion.div aria-hidden className="absolute inset-0" exit={FADE_OUT(0.25)}>
        <span className="absolute left-3 top-3 h-5 w-5 border-l border-t border-white/30 sm:left-6 sm:top-6 sm:h-7 sm:w-7" style={css('intro-corner', 0.9, 0.5 * t)} />
        <span className="absolute right-3 top-3 h-5 w-5 border-r border-t border-white/30 sm:right-6 sm:top-6 sm:h-7 sm:w-7" style={css('intro-corner', 0.9, 0.58 * t)} />
        <span className="absolute bottom-3 left-3 h-5 w-5 border-b border-l border-white/30 sm:bottom-6 sm:left-6 sm:h-7 sm:w-7" style={css('intro-corner', 0.9, 0.66 * t)} />
        <span className="absolute bottom-3 right-3 h-5 w-5 border-b border-r border-white/30 sm:bottom-6 sm:right-6 sm:h-7 sm:w-7" style={css('intro-corner', 0.9, 0.74 * t)} />
      </motion.div>

      <motion.div className="absolute inset-x-0 top-0" exit={FADE_OUT(0.25)}>
        <div
          className="flex items-center justify-between px-7 pt-7 text-[11px] text-chrome-400 sm:px-12 sm:pt-11 sm:text-xs"
          style={css('intro-down', 1, 0.7 * t)}
        >
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-glow shadow-[0_0_8px_#5fd4ff]" /> JAF-AURION Studio
          </span>
          <span className="flex items-center gap-2">
            Loading experience
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inset-0 animate-ping2 rounded-full bg-emerald-400" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
          </span>
        </div>
      </motion.div>

      <motion.div className="absolute inset-x-0 bottom-0" exit={{ opacity: 0, y: 16, transition: { duration: 0.3, ease: EASE_IN_OUT } }}>
        <div className="px-7 pb-7 sm:px-12 sm:pb-11" style={css('intro-up', 1, 0.6 * t)}>
          <div className="relative h-px w-full overflow-hidden bg-white/10">
            <motion.div className="absolute inset-0 origin-left bg-gradient-to-r from-aurion via-glow to-white" style={{ scaleX: progress }} />
          </div>
          <div className="mt-4 flex items-end justify-between gap-6">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-chrome-500 sm:text-[11px]">Now crafting</p>
              <div className="relative mt-1 h-[2.3rem] overflow-hidden sm:h-[3.2rem]">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={phase}
                    className="serif-accent block text-[1.85rem] leading-[1.2] text-white sm:text-[2.6rem]"
                    initial={{ y: '100%' }}
                    animate={{ y: '0%' }}
                    exit={{ y: '-100%' }}
                    transition={{ duration: 0.6, ease: EASE_EXPO }}
                  >
                    {PHASES[phase]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>
            <div className="flex items-start font-display font-light leading-[0.85] tracking-[-0.05em] text-white">
              <motion.span className="text-[4.4rem] tabular-nums sm:text-[7.5rem]">{pct}</motion.span>
              <span className="ml-1 mt-1.5 text-base font-normal text-glow-300 sm:text-2xl">%</span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
