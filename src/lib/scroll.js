import { useEffect, useRef } from 'react';
import Lenis from 'lenis';

let lenis = null;
export const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Smooth wheel scrolling for mouse users only. Phones keep their native scroll. */
export function useSmoothScroll() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || still()) return undefined;
    lenis = new Lenis({ duration: 1.05, easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)) });
    let raf = requestAnimationFrame(function tick(t) {
      lenis?.raf(t);
      raf = requestAnimationFrame(tick);
    });
    return () => {
      cancelAnimationFrame(raf);
      lenis?.destroy();
      lenis = null;
    };
  }, []);
}

export function lockScroll(on) {
  document.documentElement.style.overflow = on ? 'hidden' : '';
  if (on) lenis?.stop();
  else lenis?.start();
}

export function goTo(id) {
  const el = id ? document.getElementById(id) : document.body;
  if (!el) return;
  if (lenis) lenis.scrollTo(id ? el : 0, { duration: 1.4 });
  else window.scrollTo({ top: id ? el.getBoundingClientRect().top + window.scrollY : 0, behavior: still() ? 'auto' : 'smooth' });
}

/** onClick for in-page links: scrolls, keeps the address shareable */
export const link = (id, then) => (e) => {
  e.preventDefault();
  then?.();
  goTo(id);
  window.history.replaceState(null, '', id ? `#${id}` : window.location.pathname);
};

/**
 * Calls fn(progress, element) while the element is on screen, once per frame at most.
 * progress: 0 when its top reaches the bottom of the screen, 1 when its bottom leaves the top.
 */
export function useScrub(fn) {
  const ref = useRef(null);
  const cb = useRef(fn);
  cb.current = fn;
  useEffect(() => {
    const el = ref.current;
    let raf = 0;
    let on = false;
    const run = () => {
      raf = 0;
      const b = el.getBoundingClientRect();
      const vh = window.innerHeight;
      cb.current(Math.min(1, Math.max(0, (vh - b.top) / (vh + b.height))), el, b);
    };
    const ask = () => {
      if (on && !raf) raf = requestAnimationFrame(run);
    };
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      run();
    }, { rootMargin: '10%' });
    io.observe(el);
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('scroll', ask);
      window.removeEventListener('resize', ask);
    };
  }, []);
  return ref;
}
