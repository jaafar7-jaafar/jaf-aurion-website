import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Crown, Sparkle } from '@phosphor-icons/react';
import Chapter from '../components/Chapter';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import { packageGroups, startingPrice } from '../data/content';
import { EASE_EXPO } from '../lib/motion';

function Price({ tier, featured }) {
  if (!tier.price) {
    return <span className={`font-display text-5xl font-semibold tracking-[-0.04em] ${featured ? 'text-white' : 'text-ink'}`}>Custom</span>;
  }
  return (
    <span className="flex items-start">
      <span className={`mr-1 mt-2 text-xl font-medium ${featured ? 'text-gold-300' : 'text-ink-400'}`}>$</span>
      <span className={`font-display text-[3.4rem] font-semibold leading-none tracking-[-0.05em] ${featured ? 'text-white' : 'text-ink'}`}>{tier.price}</span>
    </span>
  );
}

function Tier({ tier, i }) {
  const featured = tier.featured;
  const body = (
    <div className={`relative flex h-full flex-col overflow-hidden rounded-[27px] p-6 sm:p-8 ${featured ? 'bg-ink text-white' : 'bg-white text-ink'}`}>
      {featured && (
        <>
          <div aria-hidden className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[130%] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(31,123,255,0.55),transparent_65%)]" />
          <span className="relative mb-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 font-brand text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-200">
            <Crown size={12} weight="fill" className="text-gold-300" /> {tier.badge || 'Recommended'}
          </span>
        </>
      )}
      <h3 className="relative font-display text-2xl font-semibold tracking-tight">{tier.name}</h3>
      <p className={`relative mt-2 min-h-[2.75rem] text-[14px] leading-relaxed ${featured ? 'text-chrome-300' : 'text-ink-500'}`}>{tier.tagline}</p>

      <div className="relative mt-6 flex items-end gap-2">
        {tier.price && <span className={`mb-1.5 text-[13px] ${featured ? 'text-chrome-400' : 'text-ink-400'}`}>from</span>}
        <Price tier={tier} featured={featured} />
      </div>
      <p className={`relative mt-2 text-[13px] ${featured ? 'text-chrome-400' : 'text-ink-400'}`}>{tier.unit}</p>

      <div className={`relative my-7 h-px ${featured ? 'bg-white/10' : 'bg-ink/10'}`} />

      <ul className="relative space-y-3">
        {tier.features.map((f) => (
          <li key={f} className={`flex items-start gap-3 text-[14px] ${featured ? 'text-chrome-100' : 'text-ink-600'}`}>
            <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${featured ? 'bg-aurion text-white' : 'bg-aurion/10 text-aurion-600'}`}>
              <Check size={11} weight="bold" />
            </span>
            {f}
          </li>
        ))}
      </ul>

      <div className="relative mt-auto pt-9">
        <Button href="#contact" variant={featured ? 'light' : 'outline-dark'} className="w-full" magnetic={false}>
          {tier.price ? `Choose ${tier.name}` : 'Get a free quote'}
        </Button>
      </div>
    </div>
  );

  return (
    <motion.div
      className={`relative ${featured ? 'lg:-my-5' : ''} ${i === 2 ? 'md:col-span-2 lg:col-span-1' : ''}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, ease: EASE_EXPO, delay: i * 0.08 }}
    >
      {featured ? (
        <div className="relative h-full overflow-hidden rounded-[28px] p-px shadow-[0_40px_90px_-30px_rgba(31,123,255,0.7)]">
          <div aria-hidden className="border-conic-gold absolute inset-[-60%]" />
          <div className="relative h-full">{body}</div>
        </div>
      ) : (
        <div className="h-full rounded-[28px] border border-ink/10 shadow-[0_30px_60px_-35px_rgba(7,19,43,0.35)]">{body}</div>
      )}
    </motion.div>
  );
}

export default function Packages() {
  const [active, setActive] = useState(packageGroups[0].id);
  const group = packageGroups.find((g) => g.id === active);

  return (
    <Chapter id="packages" className="pb-16 pt-20 sm:pb-24 sm:pt-28">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-[30rem] w-[60rem] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(31,123,255,0.14),transparent_65%)]" />
      <div className="container-x relative">
        <SectionHeading
          theme="light"
          align="center"
          label="Packages"
          title={[{ text: 'Honest prices,' }, { br: true }, { text: 'premium', className: 'serif-accent text-gold-deep pr-[0.05em]' }, { text: 'results.' }]}
          desc={`Projects start from $${startingPrice}. Bigger builds get a clear, fixed quote after a free call — so you know the full price before we start.`}
        />

        <div className="no-scrollbar -mx-4 mt-10 flex overflow-x-auto px-4 sm:mx-0 sm:justify-center sm:px-0">
          <div role="tablist" aria-label="Package categories" className="inline-flex shrink-0 gap-1 rounded-full border border-ink/10 bg-white p-1.5 shadow-[0_10px_30px_-18px_rgba(7,19,43,0.4)]">
            {packageGroups.map((g) => {
              const Icon = g.icon;
              const on = g.id === active;
              return (
                <button
                  key={g.id}
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActive(g.id)}
                  className={`relative flex h-11 items-center gap-2 whitespace-nowrap rounded-full px-4 text-[14px] font-medium transition-colors duration-300 sm:px-5 ${on ? 'text-white' : 'text-ink-500 hover:text-ink'}`}
                >
                  {on && <motion.span layoutId="pkg-tab" className="absolute inset-0 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                  <Icon size={16} weight={on ? 'fill' : 'duotone'} className="relative" />
                  <span className="relative">{g.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            role="tabpanel"
            className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:items-stretch lg:gap-6"
            exit={{ opacity: 0, y: -14, transition: { duration: 0.22 } }}
          >
            {group.tiers.map((t, i) => (
              <Tier key={t.name} tier={t} i={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        <motion.div
          className="mx-auto mt-14 flex max-w-4xl flex-col items-center justify-between gap-5 rounded-[28px] bg-white p-6 text-center shadow-[0_30px_60px_-35px_rgba(7,19,43,0.35)] sm:flex-row sm:p-8 sm:text-left"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: EASE_EXPO }}
        >
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-aurion/10 text-aurion-600">
              <Sparkle size={22} weight="duotone" />
            </span>
            <div>
              <p className="font-display text-xl font-semibold text-ink">Need something bespoke?</p>
              <p className="mt-1 text-[14px] text-ink-500">ERP, CRM, AI automation or a mix of everything — we'll scope it with you.</p>
            </div>
          </div>
          <Button href="#contact" variant="dark">
            Book a free call
          </Button>
        </motion.div>
      </div>
    </Chapter>
  );
}
