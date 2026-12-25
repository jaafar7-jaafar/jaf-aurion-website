import { useCallback, useState } from 'react';
import Header from './components/Header';
import Hero from './sections/Hero';
import Pledge from './sections/Pledge';
import Work from './sections/Work';
import Services from './sections/Services';
import Process from './sections/Process';
import Pricing from './sections/Pricing';
import Questions from './sections/Questions';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import { goTo, useSmoothScroll } from './lib/scroll';

export default function App() {
  useSmoothScroll();
  // A note chosen in Pricing travels into the brief in Contact.
  const [note, setNote] = useState(null);
  const pick = useCallback((n) => {
    setNote(n);
    goTo('contact');
  }, []);

  return (
    <>
      <a className="skip" href="#work">Skip to content</a>
      <Header />
      <main>
        <Hero />
        <Pledge />
        <Work />
        <Services />
        <Process />
        <Pricing pick={pick} />
        <Questions />
        <Contact note={note} />
      </main>
      <Footer />
    </>
  );
}
