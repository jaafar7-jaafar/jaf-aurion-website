import { Suspense, lazy, startTransition, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { AppProvider, useApp } from './context/AppContext';
import Splash from './components/Splash';
import Navbar from './components/Navbar';
import Cursor from './components/Cursor';
import ScrollProgress from './components/ScrollProgress';
import Hero from './sections/Hero';

// Below-the-fold content ships as a separate chunk (smaller first download & parse).
const loadBelow = () => import('./sections/BelowFold');
const loadFooter = () => import('./sections/Footer');
const BelowFold = lazy(loadBelow);
const Footer = lazy(loadFooter);

function Site() {
  const { ready, setReady, setPageBuilt } = useApp();
  const finish = useCallback(() => setReady(true), [setReady]);
  const [stage, setStage] = useState(0);

  // Let the intro's opening beats play first, then build the rest of the page in three
  // spaced, interruptible steps (React transitions are time-sliced) — all done well
  // before the doors open.
  useEffect(() => {
    let quick = false;
    try {
      quick = sessionStorage.getItem('jaf-intro') === '1';
    } catch {
      /* private mode */
    }
    loadBelow();
    loadFooter();
    const schedule = quick ? [120, 320, 520] : [450, 950, 1450];
    const timers = schedule.map((ms, i) => setTimeout(() => startTransition(() => setStage(i + 1)), ms));
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (stage === 3) setPageBuilt(true);
  }, [stage, setPageBuilt]);

  // Pause decorative CSS loops (spinning rings, marquees, map routes…) in sections that are
  // off-screen, so phones only spend effort on what is actually visible.
  useEffect(() => {
    if (stage < 3) return undefined;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.removeAttribute('data-offscreen');
          else e.target.setAttribute('data-offscreen', '');
        }),
      { rootMargin: '150px 0px' },
    );
    const id = requestAnimationFrame(() => document.querySelectorAll('main > section, main > div > section, footer').forEach((el) => io.observe(el)));
    return () => {
      cancelAnimationFrame(id);
      io.disconnect();
    };
  }, [stage]);

  return (
    <>
      <AnimatePresence>{!ready && <Splash key="splash" onDone={finish} />}</AnimatePresence>

      <ScrollProgress />
      <Navbar />
      <Cursor />
      <div className="grain" aria-hidden />

      <main className="relative [overflow-x:clip]">
        <Hero />
        <Suspense fallback={null}>{stage > 0 && <BelowFold stage={stage} />}</Suspense>
      </main>
      <Suspense fallback={null}>{stage > 2 && <Footer />}</Suspense>
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <Site />
      </AppProvider>
    </MotionConfig>
  );
}
