import { useEffect, useRef } from 'react';
import { fit } from '../lib/rosette';

/** A canvas that draws with paint(ctx, w, h) shortly before it scrolls into view, and again when it is resized. */
export default function GuillocheArt({ paint, className = '', deps = [] }) {
  const ref = useRef(null);
  const fn = useRef(paint);
  fn.current = paint;
  useEffect(() => {
    const canvas = ref.current;
    let near = false;
    const draw = () => {
      if (!near || !canvas.clientWidth) return;
      const { ctx, w, h } = fit(canvas);
      fn.current(ctx, w, h);
    };
    const ro = new ResizeObserver(draw);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      near = true;
      draw();
    }, { rootMargin: '500px' });
    io.observe(canvas);
    return () => { ro.disconnect(); io.disconnect(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
