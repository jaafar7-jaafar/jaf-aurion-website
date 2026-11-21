import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { navLinks, brand } from '../data/content';
import { useApp } from '../context/AppContext';
import { EASE_EXPO, asset } from '../lib/motion';
import Button from './Button';
import TextRoll from './TextRoll';
import MobileMenu from './MobileMenu';

/* "Menu" pill: label rolls to "Close", the two bars fold into an X. */
function MenuButton({ open, onClick, buttonRef }) {
  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onClick}
      aria-label={open ? 'Close menu' : 'Open menu'}
      aria-expanded={open}
      className="relative flex h-11 items-center gap-2.5 rounded-full bg-white pl-4 pr-1.5 text-ink shadow-[0_8px_24px_-10px_rgba(0,0,0,0.6)] transition-transform duration-300 active:scale-95 lg:hidden"
    >
      <span className="relative h-[18px] overflow-hidden text-[14px] font-medium leading-[18px]">
        <motion.span className="flex flex-col" animate={{ y: open ? '-50%' : '0%' }} transition={{ duration: 0.55, ease: EASE_EXPO }}>
          <span>Menu</span>
          <span>Close</span>
        </motion.span>
      </span>
      <span className="relative grid h-8 w-8 place-items-center rounded-full bg-ink">
        <motion.span
          className="absolute h-[1.5px] w-3.5 rounded-full bg-white"
          animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -2.5 }}
          transition={{ duration: 0.5, ease: EASE_EXPO }}
        />
        <motion.span
          className="absolute h-[1.5px] w-3.5 rounded-full bg-white"
          animate={open ? { rotate: -45, y: 0, scaleX: 1 } : { rotate: 0, y: 2.5, scaleX: 0.6 }}
          style={{ originX: 1 }}
          transition={{ duration: 0.5, ease: EASE_EXPO }}
        />
      </span>
    </button>
  );
}

export default function Navbar() {
  const { ready, pageBuilt, scrollTo, setLocked } = useApp();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [origin, setOrigin] = useState('calc(100% - 34px) 34px');
  const openRef = useRef(false);
  const menuBtn = useRef(null);

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  const toggle = () => {
    const r = menuBtn.current?.getBoundingClientRect();
    // circle grows from the centre of the button icon; panel is inset 8px from the viewport
    if (r) setOrigin(`${Math.round(r.right - 22 - 8)}px ${Math.round(r.top + r.height / 2 - 8)}px`);
    setOpen((o) => !o);
  };

  useMotionValueEvent(scrollY, 'change', (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    const nextHidden = v > prev && v > 520;
    if (nextHidden !== hidden) setHidden(nextHidden);
    const nextScrolled = v > 30;
    if (nextScrolled !== scrolled) setScrolled(nextScrolled);
  });

  useEffect(() => {
    const els = navLinks.map((l) => document.getElementById(l.id)).filter(Boolean);
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)), {
      rootMargin: '-45% 0px -50% 0px',
    });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ready, pageBuilt]);

  useEffect(() => setLocked(open), [open, setLocked]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const go = useCallback(
    (id) => (e) => {
      e.preventDefault();
      const wasOpen = openRef.current;
      setOpen(false);
      setTimeout(() => scrollTo(id === 'home' ? 0 : `#${id}`), wasOpen ? 520 : 0);
    },
    [scrollTo],
  );

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4"
        initial={{ y: -110 }}
        animate={{ y: ready && (!hidden || open) ? 0 : -110 }}
        transition={{ duration: 0.7, ease: EASE_EXPO, delay: ready && !scrolled ? 1.15 : 0 }}
      >
        <nav
          aria-label="Main"
          className={`mx-auto flex h-[60px] max-w-7xl items-center justify-between rounded-full pl-2 pr-2 transition-[background-color,border-color,box-shadow] duration-500 sm:pl-3 ${
            scrolled && !open ? 'glass shadow-[0_20px_50px_-25px_rgba(0,0,0,0.9)]' : 'border border-transparent'
          }`}
        >
          <a href="#home" onClick={go('home')} className="group flex items-center gap-2.5" aria-label={`${brand.name} — home`}>
            <img
              src={asset('/brand/logo-96.webp')}
              alt=""
              className="h-10 w-10 rounded-full transition-transform duration-700 ease-expo group-hover:rotate-[360deg]"
              width="40"
              height="40"
            />
            <span className="text-chrome font-display text-[15px] font-semibold tracking-[0.14em]">{brand.name}</span>
          </a>

          <ul className="hidden items-center lg:flex">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={go(l.id)}
                  className={`group relative flex items-center px-4 py-2 text-[14px] transition-colors duration-300 ${
                    active === l.id ? 'text-white' : 'text-chrome-300 hover:text-white'
                  }`}
                >
                  <TextRoll>{l.label}</TextRoll>
                  {active === l.id && (
                    <motion.span layoutId="nav-dot" className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-glow shadow-[0_0_8px_#5fd4ff]" />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <div className={`hidden transition-opacity duration-300 sm:block ${open ? 'pointer-events-none opacity-0' : ''}`}>
              <Button href="#contact" size="sm" variant="light">
                Start a project
              </Button>
            </div>
            <MenuButton open={open} onClick={toggle} buttonRef={menuBtn} />
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>{open && <MobileMenu active={active} origin={origin} onNavigate={go} onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  );
}
