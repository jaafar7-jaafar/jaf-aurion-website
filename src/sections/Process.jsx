import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { processSteps } from '../data/content';
import { EASE_EXPO } from '../lib/motion';

const N = processSteps.length;

function Dial({ progress, step }) {
  const rotate = useTransform(progress, [0, 1], [0, 300]);
  const current = processSteps[step];
  return (
    <div className="relative mt-12 hidden aspect-square w-[280px] lg:block xl:w-[320px]">
      <motion.svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" style={{ rotate }}>
        <circle cx="100" cy="100" r="96" fill="none" stroke="#5fd4ff" strokeOpacity="0.3" strokeWidth="2" strokeDasharray="0.6 6" />
      </motion.svg>
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full -rotate-90">
        <circle cx="100" cy="100" r="84" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="2" />
        <motion.circle cx="100" cy="100" r="84" fill="none" stroke="url(#dial)" strokeWidth="3" strokeLinecap="round" style={{ pathLength: progress }} />
        <defs>
          <linearGradient id="dial" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#a9f0ff" />
            <stop offset="1" stopColor="#1f7bff" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-[22%] grid place-items-center rounded-full bg-[radial-gradient(circle,rgba(31,123,255,0.25),transparent_70%)] text-center">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45, ease: EASE_EXPO }}
          >
            <span className="serif-accent block text-7xl leading-none text-white">0{step + 1}</span>
            <span className="mt-1 block font-brand text-[12px] font-semibold uppercase tracking-[0.24em] text-gold-300">{current.title}</span>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function Process() {
  const listRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 65%', 'end 65%'] });
  const line = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  const [step, setStep] = useState(0);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const s = Math.min(N - 1, Math.max(0, Math.floor(v * N + 0.15)));
    if (s !== step) setStep(s);
  });

  return (
    <section id="process" className="relative py-24 sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            label="How we work"
            title={[{ text: 'From idea' }, { br: true }, { text: 'to' }, { text: 'orbit.', className: 'serif-accent text-glow pr-[0.05em]' }]}
            desc="A clear, sprint-based process with a live preview from week one — you always know exactly where your project stands."
          />
          <Dial progress={line} step={step} />
        </div>

        <div className="relative">
          <div aria-hidden className="absolute bottom-6 left-[23px] top-6 w-px bg-white/10" />
          <motion.div aria-hidden className="absolute bottom-6 left-[23px] top-6 w-px origin-top bg-gradient-to-b from-glow-200 via-glow to-aurion" style={{ scaleY: line }} />
          <ol ref={listRef}>
            {processSteps.map((s, i) => {
              const Icon = s.icon;
              const on = i <= step;
              return (
                <li key={s.title} className="relative pb-12 pl-[72px] last:pb-0 sm:pb-16">
                  <span
                    className={`absolute left-0 top-0 grid h-12 w-12 place-items-center rounded-2xl border transition-all duration-700 ease-expo ${
                      on ? 'border-glow/60 bg-aurion text-white shadow-[0_0_30px_-4px_rgba(95,212,255,0.8)]' : 'border-white/10 bg-navy-950 text-chrome-400'
                    }`}
                  >
                    <Icon size={22} weight="duotone" />
                  </span>
                  <div className={`transition-opacity duration-700 ${on ? 'opacity-100' : 'opacity-45'}`}>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                      <h3 className="font-display text-[1.75rem] font-semibold leading-none tracking-[-0.03em] text-white sm:text-4xl">{s.title}</h3>
                      <span className="rounded-full border border-glow/25 bg-glow/[0.07] px-2.5 py-1 text-[11px] font-medium text-glow-200">{s.time}</span>
                    </div>
                    <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-chrome-300">{s.desc}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {s.deliverables.map((d) => (
                        <li key={d} className="rounded-full bg-white/[0.05] px-3 py-1 text-[12px] text-chrome-200">
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
