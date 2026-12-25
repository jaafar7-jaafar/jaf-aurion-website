import { useId } from 'react';

/*
 * JAF-AURION brand mark — interlocked JA monogram.
 *
 * Built from Cinzel 700 (OFL) letterforms with fontkit + paper.js booleans: the J's stem is the
 * central axis of the A, its top serif is mirrored into a symmetric crown over the apex, the J passes
 * OVER the A's crossbar and UNDER its left foot (true-offset gaps). One filled path — any size.
 * Source files for print/ads: assets-source/ja-logo/
 */
export const JA_D = 'M75.89,73.22c1.10,1.77 2.36,3.06 3.77,3.88c1.77,1.10 3.51,1.66 5.21,1.66h0.88v1.10h-31.96v-1.68c0.55,-0.30 1.07,-0.71 1.56,-1.25c1.10,-1.22 1.22,-2.94 0.33,-5.15l-3.45,-8.68v-41.56zM24.18,58.13l-5.76,14.09c-0.44,1.25 -0.51,2.36 -0.22,3.32c0.36,1.03 0.99,1.83 1.88,2.38c0.88,0.55 1.77,0.83 2.66,0.83h0.99v1.10h-23.74v-1.10h0.99c1.70,0 3.47,-0.55 5.32,-1.66c1.40,-0.81 2.62,-2.10 3.66,-3.88l22.19,-50.17v15.96l-5.99,14.45h5.99v4.66zM50.53,8.09v66.23c0,4.06 -0.81,7.74 -2.44,11.03c-1.62,3.29 -3.82,6.08 -6.60,8.37c-2.77,2.29 -5.93,3.97 -9.48,5.04c-3.55,1.07 -7.24,1.42 -11.09,1.05v-0.99c3.10,-1.33 5.62,-3.31 7.54,-5.93c1.92,-2.62 3.31,-5.58 4.16,-8.87c0.85,-3.29 1.27,-6.63 1.27,-10.04v-65.90c-0.00,-0.13 -0.01,-0.26 -0.02,-0.39c-0.15,-1.75 -0.86,-3.26 -2.13,-4.53c-1.36,-1.36 -3.01,-2.05 -4.93,-2.05h-1.44v-1.10h33.72v1.10h-1.44c-1.92,0 -3.56,0.68 -4.93,2.05c-1.27,1.27 -1.98,2.78 -2.13,4.53c-0.01,0.13 -0.01,0.26 -0.02,0.39z';
export const JA_W = 85.77;
export const JA_H = 100;
export const JA_VIEWBOX = `-6 -4 ${JA_W + 12} 108`;

/** Static mark (colour follows currentColor unless `color` is given). */
export default function JAMark({ className = '', color = 'currentColor', title = 'JAF-AURION' }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox={JA_VIEWBOX} className={className} {...(title ? { role: 'img', 'aria-labelledby': `${id}-t` } : { 'aria-hidden': true })}>
      {title && <title id={`${id}-t`}>{title}</title>}
      <path d={JA_D} fill={color} />
    </svg>
  );
}
