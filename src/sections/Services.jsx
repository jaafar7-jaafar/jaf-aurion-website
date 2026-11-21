import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Plus } from '@phosphor-icons/react';
import SectionHeading from '../components/SectionHeading';
import ServiceVisual from '../components/ServiceVisual';
import Button from '../components/Button';
import useMedia from '../hooks/useMedia';
import { services } from '../data/content';
import { EASE_EXPO } from '../lib/motion';

function Tags({ tags }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {tags.map((t) => (
        <li key={t} className="rounded-full border border-white/10 px-3 py-1 text-[12px] text-chrome-300">
          {t}
        </li>
      ))}
    </ul>
  );
}

/* Desktop: big interactive list + sticky live preview */
function DesktopServices() {
  const [active, setActive] = useState(0);
  const s = services[active];
  return (
    <div className="mt-16 grid grid-cols-[1.05fr_0.95fr] gap-12">
      <ul className="border-t border-white/10">
        {services.map((item, i) => {
          const on = i === active;
          return (
            <li key={item.title} className="border-b border-white/10">
              <button
                type="button"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className="group flex w-full items-center gap-6 py-5 text-left"
              >
                <span className={`serif-accent w-8 text-xl transition-colors duration-500 ${on ? 'text-glow-300' : 'text-chrome-500'}`}>{String(i + 1).padStart(2, '0')}</span>
                <span
                  className={`flex-1 font-display text-[2.6rem] font-semibold leading-none tracking-[-0.035em] transition-all duration-500 ease-expo xl:text-5xl ${
                    on ? 'translate-x-3 text-white' : 'text-chrome-500 group-hover:text-chrome-200'
                  }`}
                >
                  {item.title}
                </span>
                <span
                  className={`grid h-11 w-11 place-items-center rounded-full transition-all duration-500 ease-expo ${on ? 'rotate-45 bg-white text-ink' : 'border border-white/15 text-chrome-400'}`}
                >
                  <ArrowUpRight size={17} weight="bold" />
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="relative">
        <div className="sticky top-28 overflow-hidden rounded-[32px] border border-white/10 bg-navy-950">
          <div className="relative h-[360px]">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={s.title}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.6, ease: EASE_EXPO }}
              >
                <ServiceVisual service={s} className="rounded-none" />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="p-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: EASE_EXPO }}
              >
                <h3 className="font-display text-3xl font-semibold tracking-tight text-white">{s.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-chrome-300">{s.desc}</p>
                <div className="mt-5">
                  <Tags tags={s.tags} />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Mobile & tablet: tap-to-open accordion */
function MobileServices() {
  const [open, setOpen] = useState(0);
  return (
    <ul className="mt-12 border-t border-white/10">
      {services.map((s, i) => {
        const on = open === i;
        const Icon = s.icon;
        return (
          <li key={s.title} className="border-b border-white/10">
            <button type="button" onClick={() => setOpen(on ? -1 : i)} aria-expanded={on} className="flex w-full items-center gap-4 py-5 text-left">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl" style={{ background: `${s.color}1f`, color: s.color }}>
                <Icon size={22} weight="duotone" />
              </span>
              <span className={`flex-1 font-display text-[1.6rem] font-semibold leading-tight tracking-[-0.03em] transition-colors duration-300 ${on ? 'text-white' : 'text-chrome-200'}`}>
                {s.title}
              </span>
              <motion.span
                animate={{ rotate: on ? 45 : 0 }}
                transition={{ duration: 0.4, ease: EASE_EXPO }}
                className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${on ? 'bg-white text-ink' : 'border border-white/15 text-chrome-300'}`}
              >
                <Plus size={16} weight="bold" />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.55, ease: EASE_EXPO }}
                  className="overflow-hidden"
                >
                  <div className="pb-7">
                    <div className="h-52 xs:h-60 sm:h-72">
                      <ServiceVisual service={s} />
                    </div>
                    <p className="mt-5 text-[15px] leading-relaxed text-chrome-300">{s.desc}</p>
                    <div className="mt-4">
                      <Tags tags={s.tags} />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}

export default function Services() {
  const desktop = useMedia('(min-width: 1024px)');
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-60 top-40 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,rgba(26,66,143,0.35),transparent_65%)]" />
      </div>
      <div className="container-x relative">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            label="What we do"
            title={[{ text: 'Everything' }, { text: 'digital,', className: 'serif-accent text-glow pr-[0.05em]' }, { br: true }, { text: 'under one roof.' }]}
          />
          <div className="max-w-sm">
            <p className="text-[15px] leading-relaxed text-chrome-300">
              Ten crafts, one team. Pick one service or let us handle the whole journey — from first sketch to millions of
              visits.
            </p>
            <div className="mt-6 hidden lg:block">
              <Button href="#packages" variant="ghost">
                See packages
              </Button>
            </div>
          </div>
        </div>
        {desktop ? <DesktopServices /> : <MobileServices />}
      </div>
    </section>
  );
}
