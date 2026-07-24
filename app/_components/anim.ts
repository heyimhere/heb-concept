// Shared motion variants. Transforms here are automatically disabled for
// visitors who prefer reduced motion, via <MotionProvider> (reducedMotion="user").
import type { Variants } from "motion/react";

// A calm, slightly-overshooting ease for reveals.
const EASE = [0.22, 1, 0.36, 1] as const;

// Fade up with an index-driven stagger delay. Pass the map index as `custom`.
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: (i as number) * 0.06, ease: EASE },
  }),
};

// Fade up for a child inside a staggered container (timing comes from parent).
export const fadeUpItem: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

// Container that staggers its direct children.
export const stagger = (amount = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: amount, delayChildren } },
});

// Standard viewport config for scroll-triggered reveals.
export const inView = { once: true, margin: "-60px" } as const;
