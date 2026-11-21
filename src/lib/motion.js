// Shared easing curves & variants — one motion language across the site.
export const EASE_EXPO = [0.16, 1, 0.3, 1];
export const EASE_IN_OUT = [0.76, 0, 0.24, 1];

export const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE_EXPO, delay: i * 0.08 },
  }),
};

export const asset = (path) => `${process.env.PUBLIC_URL}${path}`;
