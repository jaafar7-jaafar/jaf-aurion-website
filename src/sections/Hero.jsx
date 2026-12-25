import { useCallback, useEffect, useRef, useState } from 'react';
import SealCanvas from '../components/SealCanvas';
import Seal from '../components/Seal';
import { Arrow } from '../components/Icons';
import { link, still, useScrub } from '../lib/scroll';

const BAR = 72;
const EDGE = 1.265; // outer edge of the woven border, in seal radii
let headline = 400; // where the headline starts on phones, measured below

// Where the seal sits: beside the headline, or on phones in the space above it.
const layout = (w, h) => {
  if (w >= 900 || (w >= 600 && h < 540)) return { x: w * 0.715, y: h * 0.51, r: Math.min(w * 0.2, h * 0.335) };
  const room = headline - BAR;
  return { x: w / 2, y: BAR + room * 0.49, r: Math.max(56, Math.min(w * 0.325, (room * 0.93) / 2 / EDGE)) };
};

const STEM = 0.158; // width of the J's stem, in seal radii

/*
 * Scrolling moves the camera into the J until its white stem fills the screen,
 * and the white of the letter becomes the white of the next section.
 */
export default function Hero() {
  const view = useRef({ zoom: 1, spin: 0 });
  const text = useRef(null);
  const [flat, setFlat] = useState(false);
  const fail = useCallback(() => setFlat(true), []);
  useEffect(() => {
    const h1 = text.current.querySelector('h1');
    const ro = new ResizeObserver(() => { headline = h1.offsetTop; });
    ro.observe(text.current);
    ro.observe(h1);
    return () => ro.disconnect();
  }, []);
  const ref = useScrub((_, el, b) => {
    const vh = window.innerHeight;
    const q = Math.min(1, Math.max(0, -b.top / Math.max(1, b.height - vh)));
    const calm = still() || flat;
    const { r } = layout(window.innerWidth, vh);
    const far = (1.3 * window.innerWidth) / (STEM * r);
    view.current.zoom = calm ? 1 : Math.exp(Math.log(far) * q ** 1.7);
    view.current.spin = calm ? 0 : q * 0.5;
    const fade = calm ? 1 : Math.max(0, 1 - q * 3.4);
    text.current.style.opacity = fade;
    text.current.style.transform = `translate3d(0, ${-q * 120}px, 0)`;
    text.current.style.visibility = fade ? 'visible' : 'hidden';
    el.dataset.toneNow = !calm && q > 0.8 ? 'light' : 'dark';
  });

  return (
    <section ref={ref} className={`hero ${flat ? 'is-flat' : ''}`} data-tone="dark">
      <div className="hero-pin">
        {flat ? <Seal className="hero-flat" /> : <SealCanvas className="hero-canvas" layout={layout} view={view} onFail={fail} />}
        <div className="hero-text wrap" ref={text}>
          <h1>Software we put our seal on.</h1>
          <p>JAF-AURION designs and builds websites, shop tills, clinic platforms and online stores for businesses that depend on them every day.</p>
          <div className="actions">
            <a className="btn btn-light" href="#contact" onClick={link('contact')}>Start a project <Arrow /></a>
            <a className="btn btn-line" href="#work" onClick={link('work')}>See the work</a>
          </div>
        </div>
      </div>
    </section>
  );
}
