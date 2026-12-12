import { useLayoutEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from '../lib/gsap';
import Chapter from '../components/Chapter';
import Counter from '../components/Counter';
import Button from '../components/Button';
import { Label } from '../components/SectionHeading';
import { stats, industries } from '../data/content';
import JABadge from '../components/JABadge';
import { EASE_EXPO } from '../lib/motion';

const MANIFESTO = [
  { t: 'We are a studio of designers and engineers who turn ambitious ideas into' },
  { t: 'beautiful,', serif: true },
  { t: 'high-performing products. No templates, no shortcuts —' },
  { t: 'just craft,', serif: 'gold' },
  { t: 'speed and results you can measure.' },
];

export default function Studio() {
  const textRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-word]',
        { opacity: 0.12 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: { trigger: textRef.current, start: 'top 82%', end: 'bottom 55%', scrub: 0.5 },
        },
      );
    }, textRef);
    return () => ctx.revert();
  }, []);

  return (
    <Chapter id="studio" className="pb-16 pt-20 sm:pb-24 sm:pt-28">
      <div aria-hidden className="bg-grid-dark pointer-events-none absolute inset-0 [mask-image:linear-gradient(180deg,#000,transparent_60%)]" />
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(31,123,255,0.16),transparent_65%)]" />

      <div className="container-x relative">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Label theme="light">Who we are</Label>
          <span className="flex items-center gap-3 text-[13px] text-ink-500">
            <JABadge title="" className="h-7 w-7" />
            JAF-AURION · est. for ambitious brands
          </span>
        </div>

        <p
          ref={textRef}
          className="mt-10 max-w-6xl font-display text-[1.9rem] font-medium leading-[1.12] tracking-[-0.03em] text-ink xs:text-[2.1rem] sm:text-5xl lg:text-[4rem] lg:leading-[1.05]"
        >
          {MANIFESTO.map((seg, si) =>
            seg.t.split(' ').map((w, wi) => (
              <span key={`${si}-${wi}`} data-word className={`inline-block ${seg.serif === 'gold' ? 'serif-accent text-gold-deep' : seg.serif ? 'serif-accent text-aurion-600' : ''}`}>
                {w}
                {' '}
              </span>
            )),
          )}
        </p>

        <div className="mt-12 flex flex-col gap-6 sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-[15px] leading-relaxed text-ink-500 sm:text-base">
            From a single landing page to a multi-branch POS or a full SaaS platform — one team handles strategy, design,
            engineering and growth, end to end.
          </p>
          <Button href="#process" variant="dark">
            How we work
          </Button>
        </div>

        {/* stats */}
        <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-[28px] border border-ink/10 bg-ink/10 sm:mt-20 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              className="bg-pearl-100 p-5 sm:p-8"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.9, ease: EASE_EXPO, delay: i * 0.08 }}
            >
              <Counter value={s.value} suffix={s.suffix} className="text-steel block font-display text-5xl font-semibold tracking-[-0.04em] sm:text-6xl lg:text-7xl" />
              <p className="mt-2 text-[13px] text-ink-500 sm:text-sm">{s.label}</p>
            </motion.div>
          ))}
        </div>

        {/* industries */}
        <div className="mt-12 sm:mt-16">
          <p className="text-[13px] font-medium text-ink-500">Industries we power</p>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {industries.map(({ icon: Icon, label }, i) => (
              <motion.li
                key={label}
                className="group flex items-center gap-2.5 rounded-full border border-ink/10 bg-white py-2 pl-2 pr-4 text-[14px] font-medium text-ink shadow-[0_8px_24px_-16px_rgba(7,19,43,0.4)] transition-colors duration-300 hover:border-aurion/40"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: EASE_EXPO, delay: i * 0.05 }}
              >
                <span className="grid h-8 w-8 place-items-center rounded-full bg-pearl-200 text-aurion-600 transition-colors duration-300 group-hover:bg-aurion group-hover:text-white">
                  <Icon size={16} weight="duotone" />
                </span>
                {label}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </Chapter>
  );
}
