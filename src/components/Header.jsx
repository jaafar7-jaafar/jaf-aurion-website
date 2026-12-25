import { useEffect, useRef, useState } from 'react';
import JAMark from './JAMark';
import { brand, contact, navLinks } from '../data/content';
import { link, lockScroll } from '../lib/scroll';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState({ tone: 'dark', away: false, top: true });
  const last = useRef(0);
  const menuBtn = useRef(null);

  // The bar takes its colours from the section underneath and steps aside while reading down.
  useEffect(() => {
    let raf = 0;
    const run = () => {
      raf = 0;
      const y = window.scrollY;
      const dir = y - last.current;
      const under = [...document.querySelectorAll('[data-tone]')].reverse().find((s) => s.getBoundingClientRect().top <= 36);
      const tone = under?.dataset.toneNow || under?.dataset.tone || 'dark';
      const over = under?.classList.contains('hero') || !under;
      setState((s) => {
        const away = Math.abs(dir) < 6 ? s.away : dir > 0 && y > 80;
        const top = over; // over the hero the bar has no ground of its own
        return s.tone === tone && s.away === away && s.top === top ? s : { tone, away, top };
      });
      if (Math.abs(dir) >= 6) last.current = y;
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(run); };
    window.addEventListener('scroll', ask, { passive: true });
    run();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', ask); };
  }, []);

  useEffect(() => {
    lockScroll(open);
    if (!open) return undefined;
    const key = (e) => {
      if (e.key === 'Escape') { setOpen(false); menuBtn.current?.focus(); }
    };
    const wide = window.matchMedia('(min-width: 900px)');
    const close = () => wide.matches && setOpen(false);
    window.addEventListener('keydown', key);
    wide.addEventListener('change', close);
    return () => { window.removeEventListener('keydown', key); wide.removeEventListener('change', close); };
  }, [open]);

  const shut = () => setOpen(false);
  return (
    <header className={`bar ${open ? 'is-open' : ''}`} data-tone-bar={open ? 'dark' : state.tone} data-away={!open && state.away} data-top={state.top}>
      <div className="bar-in wrap">
        <a href="/" className="logo" onClick={link('', shut)} aria-label={`${brand.name}, back to top`}>
          <JAMark title="" />
          <span>{brand.name}</span>
        </a>
        <nav className="bar-nav" aria-label="Main">
          {navLinks.map((l) => <a key={l.id} href={`#${l.id}`} onClick={link(l.id)}>{l.label}</a>)}
        </nav>
        <a href="#contact" className="btn btn-sm bar-cta" onClick={link('contact', shut)}>Start a project</a>
        <button ref={menuBtn} type="button" className="menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      <div id="menu" className="menu" hidden={!open}>
        <nav aria-label="Menu">
          {[...navLinks, { id: 'contact', label: 'Contact' }].map((l) => <a key={l.id} href={`#${l.id}`} onClick={link(l.id, shut)}>{l.label}</a>)}
        </nav>
        <p>
          <a href={contact.whatsapp} target="_blank" rel="noreferrer">WhatsApp {contact.phone}</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </p>
      </div>
    </header>
  );
}
