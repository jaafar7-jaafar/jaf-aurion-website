import { StarFour } from '@phosphor-icons/react';
import Marquee from '../components/Marquee';
import { ribbonServices, techStack } from '../data/content';

/** Two crossing ribbons — services on electric blue, stack on chrome. CSS-only motion. */
export default function Ribbons() {
  return (
    <section aria-label="What we do" className="relative overflow-hidden py-14 sm:py-20">
      <div className="relative -mx-[5vw] -rotate-[4deg] bg-gradient-to-r from-aurion-600 via-aurion to-aurion-400 py-3.5 shadow-[0_20px_60px_-20px_rgba(31,123,255,0.8)] sm:py-5">
        <Marquee duration={38}>
          {ribbonServices.map((s, i) => (
            <span key={s} className="flex items-center">
              <span
                className={`px-5 text-[1.7rem] leading-none text-white sm:px-8 sm:text-5xl ${i % 2 ? 'serif-accent' : 'font-display font-semibold tracking-tight'}`}
              >
                {s}
              </span>
              <StarFour size={20} weight="fill" className="shrink-0 text-glow-100" />
            </span>
          ))}
        </Marquee>
      </div>
      <div className="relative -mx-[5vw] -mt-3 rotate-[2.5deg] bg-pearl py-3 sm:-mt-4 sm:py-4">
        <Marquee duration={46} reverse>
          {techStack.map((t) => (
            <span key={t} className="flex items-center">
              <span className="px-5 font-display text-lg font-medium text-ink sm:px-7 sm:text-2xl">{t}</span>
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-aurion" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
