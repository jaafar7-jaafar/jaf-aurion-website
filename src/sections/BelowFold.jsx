import { useEffect } from 'react';
import { ScrollTrigger } from '../lib/gsap';
import Ribbons from './Ribbons';
import Studio from './Studio';
import Services from './Services';
import Work from './Work';
import Process from './Process';
import Packages from './Packages';
import Faq from './Faq';
import Contact from './Contact';

/**
 * Everything below the hero. Loaded as its own chunk and mounted in stages while the
 * intro plays, so the intro never competes with one giant render on slower phones.
 */
export default function BelowFold({ stage }) {
  useEffect(() => {
    // Content above/below changed size → recompute scroll-trigger positions.
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [stage]);

  return (
    <>
      <Ribbons />
      <Studio />
      <Services />
      {stage > 1 && (
        <>
          <Work />
          <Process />
        </>
      )}
      {stage > 2 && (
        <>
          <Packages />
          <Faq />
          <Contact />
        </>
      )}
    </>
  );
}
