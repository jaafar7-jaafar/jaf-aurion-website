import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import AuroraCanvas from '../components/AuroraCanvas';
import LogoEmblem from '../components/LogoEmblem';
import RevealText from '../components/RevealText';
import Button from '../components/Button';
import LocalTime from '../components/LocalTime';
import { heroChips } from '../data/content';
import { useApp } from '../context/AppContext';
import { EASE_EXPO } from '../lib/motion';

export default function Hero() {
  const { ready, scrollTo } = useApp();
  const ref = useRef(null);
  const emblemRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
  const emblemScale = useTransform(scrollYProgress, [0, 1], [1, 0.6]);
  const emblemRotate = useTransform(scrollYProgress, [0, 1], [0, 90]);

  const fade = (delay) => ({
    initial: { opacity: 0, y: 20 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 1, ease: EASE_EXPO, delay },
  });

  return (
    <section id="home" ref={ref} className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      <AuroraCanvas anchorRef={emblemRef} active={ready} className="-z-10" />
      <div aria-hidden className="bg-grid absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(ellipse_60%_55%_at_50%_40%,#000_0%,transparent_75%)]" />

      <motion.div
        className="container-x flex flex-1 flex-col items-center justify-center pb-24 pt-28 text-center sm:pb-28 sm:pt-32"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <motion.div style={{ scale: emblemScale, rotate: emblemRotate }}>
          <LogoEmblem ref={emblemRef} play={ready} className="w-[132px] xs:w-[150px] sm:w-[190px] lg:w-[210px]" />
        </motion.div>

        <motion.div {...fade(0.55)} className="mt-10 sm:mt-12">
          <span className="pill-label border-white/15 bg-white/[0.06] text-chrome-100">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-ping2 rounded-full bg-emerald-400" />
              <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Now booking projects for 2026
          </span>
        </motion.div>

        <h1 className="mt-6 max-w-[15ch] font-display text-[clamp(2.75rem,11.5vw,7.4rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-white sm:max-w-none">
          <RevealText
            as="span"
            play={ready}
            delay={0.62}
            stagger={0.08}
            segments={[
              { text: 'We build' },
              { text: 'brilliant', className: 'serif-accent text-chrome pr-[0.06em] tracking-[-0.02em]' },
              { br: true },
              { text: 'digital products.' },
            ]}
          />
        </h1>

        <motion.p {...fade(1.05)} className="mt-6 max-w-[34rem] text-[15px] leading-relaxed text-chrome-200 sm:text-lg">
          Websites, web apps, SaaS, desktop software, POS systems and SEO — designed with taste and engineered to grow your
          business.
        </motion.p>

        <motion.div {...fade(1.2)} className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Button href="#contact" size="lg" variant="light">
            Start a project
          </Button>
          <Button href="#work" size="lg" variant="ghost">
            See our work
          </Button>
        </motion.div>

        <motion.ul {...fade(1.35)} className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {heroChips.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2 text-[13px] text-chrome-300">
              <Icon size={16} weight="duotone" className="text-glow-300" />
              {label}
            </li>
          ))}
        </motion.ul>
      </motion.div>

      {/* bottom rail */}
      <motion.div
        className="container-x absolute inset-x-0 bottom-0 flex items-end justify-between pb-6 text-[12px] text-chrome-400"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ delay: 1.7, duration: 1 }}
      >
        <span className="hidden sm:block">
          Local time <span className="text-chrome-100"><LocalTime /></span>
        </span>
        <a
          href="#studio"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('#studio');
          }}
          className="absolute left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 p-3"
          aria-label="Scroll to content"
        >
          <span className="relative h-10 w-[22px] rounded-full border border-white/25">
            <span className="absolute left-1/2 top-2 h-2 w-[3px] -translate-x-1/2 animate-scroll-cue rounded-full bg-glow" />
          </span>
        </a>
        <span className="hidden sm:block">Remote-first · Worldwide</span>
      </motion.div>
    </section>
  );
}
