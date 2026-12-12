import { motion } from 'framer-motion';
import RevealText from './RevealText';
import { EASE_EXPO } from '../lib/motion';

/** Seal-style eyebrow: engraved Cinzel small caps between gold diamond + rule. */
export function Label({ children, theme = 'dark', className = '' }) {
  const light = theme === 'light';
  return (
    <motion.span
      className={`eyebrow ${light ? 'text-gold-600' : 'text-gold-300'} ${className}`}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{ duration: 0.8, ease: EASE_EXPO }}
    >
      <span aria-hidden className={`h-[7px] w-[7px] rotate-45 ${light ? 'bg-gold-500' : 'bg-gold-400 shadow-[0_0_10px_rgba(201,169,106,0.6)]'}`} />
      {children}
      <span aria-hidden className={`h-px w-10 bg-gradient-to-r ${light ? 'from-gold-500/70' : 'from-gold-400/70'} to-transparent`} />
    </motion.span>
  );
}

/** Eyebrow + kinetic title + supporting copy. */
export default function SectionHeading({ label, title, desc, align = 'left', theme = 'dark', className = '', titleClass = '' }) {
  const center = align === 'center';
  const light = theme === 'light';
  return (
    <div className={`${center ? 'mx-auto flex flex-col items-center text-center' : ''} max-w-3xl ${className}`}>
      {label && <Label theme={theme}>{label}</Label>}

      <RevealText
        as="h2"
        segments={title}
        className={`mt-5 font-display text-[2.4rem] font-semibold leading-[1] tracking-[-0.035em] xs:text-[2.7rem] sm:text-6xl lg:text-[4.2rem] ${
          light ? 'text-ink' : 'text-chrome-50'
        } ${titleClass}`}
      />

      {desc && (
        <motion.p
          className={`mt-5 max-w-xl text-[15px] leading-relaxed sm:text-[17px] ${light ? 'text-ink-500' : 'text-chrome-300'} ${center ? 'mx-auto' : ''}`}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1, ease: EASE_EXPO, delay: 0.2 }}
        >
          {desc}
        </motion.p>
      )}
    </div>
  );
}
