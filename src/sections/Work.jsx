import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowLeft, ArrowUpRight, HandSwipeRight } from '@phosphor-icons/react';
import { gsap } from '../lib/gsap';
import ProjectVisual from '../components/ProjectVisual';
import { Label } from '../components/SectionHeading';
import RevealText from '../components/RevealText';
import Button from '../components/Button';
import useMedia from '../hooks/useMedia';
import { projects } from '../data/content';
import { EASE_EXPO } from '../lib/motion';

function ProjectCard({ p, i, total }) {
  const light = p.visual === 'realty';
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-white/10 bg-navy-950 lg:grid lg:grid-cols-[1.45fr_1fr]">
      {/* artwork */}
      <div className="relative aspect-[16/11] overflow-hidden lg:aspect-auto lg:h-full" style={{ background: p.bg }}>
        <div aria-hidden className={`absolute inset-0 opacity-60 ${light ? 'bg-grid-dark' : 'bg-grid'}`} />
        <div aria-hidden className="absolute inset-0" style={{ background: `radial-gradient(circle at 70% 20%, ${p.accent}33, transparent 60%)` }} />
        <div data-work-visual className="absolute inset-0">
          <div className="h-full w-full p-4 transition-transform duration-1000 ease-expo group-hover:scale-[1.03] xs:p-5 sm:p-8 lg:p-10">
            <ProjectVisual type={p.visual} />
          </div>
        </div>
      </div>

      {/* story */}
      <div className="relative flex flex-1 flex-col p-5 sm:p-7 lg:p-9">
        <div className="flex items-center justify-between gap-3 text-[12px] text-chrome-400">
          <span className="flex items-center gap-2.5">
            <span>
              <span className="serif-accent text-base text-gold-300">{String(i + 1).padStart(2, '0')}</span> / {String(total).padStart(2, '0')}
            </span>
            <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-[11px] font-medium text-chrome-100">{p.category}</span>
          </span>
          <span>{p.year}</span>
        </div>
        <h3 className="mt-4 font-display text-[2rem] font-semibold leading-none tracking-[-0.035em] text-white sm:text-4xl lg:mt-6 lg:text-5xl">{p.title}</h3>
        <p className="mt-2 text-[15px]" style={{ color: p.accent }}>
          {p.subtitle}
        </p>
        <p className="mb-6 mt-3 text-[14px] leading-relaxed text-chrome-300 sm:text-[15px]">{p.desc}</p>

        <div className="mt-auto flex items-end gap-3 border-t border-white/10 pt-5">
          <span className="text-chrome font-display text-[2.6rem] font-semibold leading-none tracking-[-0.04em] sm:text-5xl">{p.result}</span>
          <span className="mb-1 text-[13px] text-chrome-400">{p.resultLabel}</span>
        </div>
        <div className="mt-5 flex items-center justify-between gap-3">
          <ul className="flex flex-wrap gap-1.5">
            {p.stack.map((s) => (
              <li key={s} className="rounded-full bg-white/[0.06] px-2.5 py-1 text-[11px] text-chrome-200">
                {s}
              </li>
            ))}
          </ul>
          <span className="hidden h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-ink transition-transform duration-700 ease-expo group-hover:rotate-45 sm:grid">
            <ArrowUpRight size={18} weight="bold" />
          </span>
        </div>
      </div>
    </article>
  );
}

function Intro({ pinned }) {
  return (
    <div className={pinned ? 'w-[30vw] shrink-0 pr-6' : 'container-x'}>
      <Label>Selected work</Label>
      <RevealText
        as="h2"
        segments={[{ text: 'Crafted to' }, { br: true }, { text: 'perform.', className: 'serif-accent text-glow pr-[0.05em]' }]}
        className="mt-5 font-display text-[2.6rem] font-semibold leading-[0.98] tracking-[-0.04em] text-white sm:text-6xl xl:text-7xl"
      />
      <p className="mt-5 max-w-md text-[15px] leading-relaxed text-chrome-300">
        Stores, platforms and systems we've launched — each one designed to look exceptional and to move real business numbers.
      </p>
      {pinned && (
        <p className="mt-8 flex items-center gap-2 text-[13px] text-chrome-400">
          Keep scrolling <ArrowRight size={14} className="text-glow" />
        </p>
      )}
    </div>
  );
}

/* Desktop with mouse: pinned horizontal gallery driven by scroll */
function PinnedWork() {
  const pinRef = useRef(null);
  const trackRef = useRef(null);
  const barRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: pinRef.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (barRef.current) barRef.current.style.transform = `scaleX(${self.progress})`;
          },
        },
      });
      gsap.utils.toArray('[data-work-visual]').forEach((el) => {
        gsap.fromTo(el, { xPercent: -5 }, { xPercent: 5, ease: 'none', scrollTrigger: { trigger: el, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } });
      });
    }, pinRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={pinRef} className="relative h-screen overflow-hidden">
      <div ref={trackRef} className="flex h-full w-max items-center gap-8 px-[6vw]">
        <Intro pinned />
        {projects.map((p, i) => (
          <div key={p.title} className="h-[min(74vh,620px)] w-[min(78vw,1100px)] shrink-0">
            <ProjectCard p={p} i={i} total={projects.length} />
          </div>
        ))}
        <div className="flex w-[30vw] shrink-0 flex-col items-start pl-6">
          <p className="font-display text-5xl font-semibold leading-[1] tracking-[-0.04em] text-white">
            Your project
            <br />
            <span className="serif-accent text-glow pr-[0.05em]">could be next.</span>
          </p>
          <p className="mt-4 max-w-xs text-[15px] text-chrome-300">Tell us what you're building — we reply within 24 hours with ideas.</p>
          <div className="mt-8">
            <Button href="#contact" variant="light">
              Let's talk
            </Button>
          </div>
        </div>
      </div>
      <div className="absolute inset-x-[6vw] bottom-8 h-px bg-white/10">
        <div ref={barRef} className="h-full origin-left scale-x-0 bg-gradient-to-r from-aurion to-glow" />
      </div>
    </div>
  );
}

/* Phones & tablets: native swipe carousel with snapping (smooth, never clipped) */
function SwipeWork() {
  const scroller = useRef(null);
  const [index, setIndex] = useState(0);
  const raf = useRef(0);

  const onScroll = useCallback(() => {
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      const el = scroller.current;
      if (!el) return;
      const card = el.children[0];
      const step = card ? card.getBoundingClientRect().width + 16 : el.clientWidth;
      setIndex(Math.min(projects.length - 1, Math.max(0, Math.round(el.scrollLeft / step))));
    });
  }, []);

  const go = (dir) => {
    const el = scroller.current;
    if (!el) return;
    const card = el.children[0];
    const step = card ? card.getBoundingClientRect().width + 16 : el.clientWidth;
    el.scrollTo({ left: Math.max(0, (index + dir) * step), behavior: 'smooth' });
  };

  return (
    <div className="py-24 sm:py-32">
      <Intro />
      <div
        ref={scroller}
        onScroll={onScroll}
        className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-2 sm:px-6"
        style={{ scrollPaddingInline: '16px', WebkitOverflowScrolling: 'touch' }}
      >
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            className="w-[86vw] max-w-[460px] shrink-0 snap-start sm:w-[62vw] sm:max-w-[520px]"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: EASE_EXPO, delay: Math.min(i, 2) * 0.08 }}
          >
            <ProjectCard p={p} i={i} total={projects.length} />
          </motion.div>
        ))}
        <div className="w-px shrink-0" aria-hidden />
      </div>

      <div className="container-x mt-6 flex items-center justify-between">
        <div className="flex items-center gap-1.5" aria-hidden>
          {projects.map((p, i) => (
            <span key={p.title} className={`h-1.5 rounded-full transition-all duration-500 ease-expo ${i === index ? 'w-8 bg-glow' : 'w-1.5 bg-white/20'}`} />
          ))}
        </div>
        <span className="flex items-center gap-2 text-[12px] text-chrome-400 sm:hidden">
          <HandSwipeRight size={16} className="text-glow-300" /> Swipe
        </span>
        <div className="hidden gap-2 sm:flex">
          <button type="button" onClick={() => go(-1)} aria-label="Previous project" className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white disabled:opacity-30" disabled={index === 0}>
            <ArrowLeft size={16} />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next project" className="grid h-11 w-11 place-items-center rounded-full bg-white text-ink disabled:opacity-30" disabled={index === projects.length - 1}>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Work() {
  const pinned = useMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)');
  return (
    <section id="work" className="relative">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-1/4 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,rgba(31,123,255,0.14),transparent_65%)]" />
      </div>
      {pinned ? <PinnedWork /> : <SwipeWork />}
    </section>
  );
}
