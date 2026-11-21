import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '../lib/gsap';

const AppContext = createContext(null);

// Address-bar show/hide on phones must not trigger expensive re-layouts.
ScrollTrigger.config({ ignoreMobileResize: true });

export function AppProvider({ children }) {
  const [ready, setReady] = useState(false);
  const [locked, setLocked] = useState(false);
  const [pageBuilt, setPageBuilt] = useState(false);
  const lenisRef = useRef(null);

  // Smooth scroll ONLY for mouse/trackpad users. Touch devices keep native scrolling —
  // it is faster, more reliable and what thumbs expect.
  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return undefined;

    const lenis = new Lenis({ duration: 1.1, easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)) });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Lock scrolling during the intro and while the mobile menu is open.
  useEffect(() => {
    const shouldLock = !ready || locked;
    const { body } = document;
    if (shouldLock) {
      body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      lenisRef.current?.stop();
    } else {
      body.style.overflow = '';
      document.documentElement.style.overflow = '';
      lenisRef.current?.start();
    }
  }, [ready, locked]);

  // Recalculate trigger positions once the intro is gone and fonts are in.
  useEffect(() => {
    if (!ready) return undefined;
    const id = setTimeout(() => ScrollTrigger.refresh(), 150);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => clearTimeout(id);
  }, [ready]);

  const scrollTo = useCallback((target) => {
    const el = typeof target === 'string' ? document.querySelector(target) : target;
    if (target !== 0 && !el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target === 0 ? 0 : el, { duration: 1.5 });
    } else {
      const top = target === 0 ? 0 : el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }, []);

  const value = useMemo(
    () => ({ ready, setReady, locked, setLocked, pageBuilt, setPageBuilt, scrollTo }),
    [ready, locked, pageBuilt, scrollTo],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);
