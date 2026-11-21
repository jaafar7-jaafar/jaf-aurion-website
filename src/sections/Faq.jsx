import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from '@phosphor-icons/react';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import { faqs } from '../data/content';
import { EASE_EXPO } from '../lib/motion';

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            label="FAQ"
            title={[{ text: 'Good' }, { text: 'questions.', className: 'serif-accent text-glow pr-[0.05em]' }]}
            desc="Everything you need to know before we start. Can't find your answer? Just ask — a real person replies."
          />
          <div className="mt-8 hidden lg:block">
            <Button href="#contact" variant="ghost">
              Ask us anything
            </Button>
          </div>
        </div>

        <ul className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.li
                key={f.q}
                className={`overflow-hidden rounded-[22px] border transition-colors duration-500 ${isOpen ? 'border-glow/25 bg-white/[0.045]' : 'border-white/10 bg-white/[0.015]'}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: EASE_EXPO, delay: i * 0.05 }}
              >
                <button type="button" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-7 sm:py-6">
                  <span className={`font-display text-[17px] font-medium leading-snug sm:text-xl ${isOpen ? 'text-white' : 'text-chrome-100'}`}>{f.q}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.45, ease: EASE_EXPO }}
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${isOpen ? 'bg-white text-ink' : 'border border-white/15 text-chrome-200'}`}
                  >
                    <Plus size={16} weight="bold" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: EASE_EXPO }}
                    >
                      <p className="px-5 pb-6 text-[15px] leading-relaxed text-chrome-300 sm:px-7 sm:pr-20">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
