import { strands } from './rosette';
import { JA_D } from '../components/JAMark';

const rosette = (ctx, rings, x, y, R, colour, alpha = 1, width = 0.7) => {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.globalAlpha = alpha;
  rings.forEach((ring) => strands(ctx, ring, x, y, R));
  ctx.globalAlpha = 1;
};

/** The woven ground of a banknote: two families of waves that cross each other. */
export function ground(ctx, w, h, colour, { alpha = 0.3, gap = 7, amp = 14, long = 190, shift = 0 } = {}) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = 0.6;
  ctx.globalAlpha = alpha;
  for (let f = 0; f < 2; f++) {
    for (let y = -amp * 2; y < h + amp * 2; y += gap) {
      ctx.beginPath();
      for (let x = 0; x <= w + 8; x += 8) {
        const a = (x / long) * Math.PI * 2 + shift + (f ? Math.PI : 0);
        const yy = y + Math.sin(a + y * 0.02) * amp + Math.sin(a * 0.5 + y * 0.011) * amp * 0.6;
        if (x) ctx.lineTo(x, yy);
        else ctx.moveTo(x, yy);
      }
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
}

let mark;
export function letters(ctx, x, y, height, colour, outline = 0) {
  mark = mark || new Path2D(JA_D);
  ctx.save();
  ctx.translate(x - (85.77 / 200) * height, y - height / 2);
  ctx.scale(height / 100, height / 100);
  if (outline) {
    ctx.strokeStyle = colour;
    ctx.lineWidth = (outline * 100) / height;
    ctx.stroke(mark);
  } else {
    ctx.fillStyle = colour;
    ctx.fill(mark);
  }
  ctx.restore();
}

export function circle(ctx, x, y, r, colour, width = 1, fill = false) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = colour; ctx.fill(); } else { ctx.strokeStyle = colour; ctx.lineWidth = width; ctx.stroke(); }
}

export { rosette };
