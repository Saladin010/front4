import type { Transition } from 'framer-motion';

/**
 * Crisp ease-out curve tuned to Framer's signature deceleration.
 */
export const EASE_OUT_CRISP = [0.22, 1, 0.36, 1] as const;

export const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;

/**
 * Spring physics matching the Top/Bottom vertical slot-roll on nav links & CTAs
 * measured in _reference/motion.json.
 */
export const SPRING_SLOT_ROLL: Transition = {
  type: 'spring',
  stiffness: 420,
  damping: 34,
  mass: 0.8,
};

/**
 * Spring physics for 1.1x Category / Product card media hover zoom
 * (measured matrix(1.10018, ...) in _reference/motion.json).
 */
export const SPRING_MEDIA_ZOOM: Transition = {
  type: 'spring',
  stiffness: 260,
  damping: 28,
  mass: 0.9,
};

/**
 * Spring physics for pulsing product hotspot rings (Outer Circle / Inner Circle).
 */
export const SPRING_HOTSPOT: Transition = {
  type: 'spring',
  stiffness: 300,
  damping: 24,
};

export const VIEWPORT_DEFAULT = {
  once: true,
  amount: 0.15,
} as const;

export const STAGGER_FAST = 0.05;
export const STAGGER_DEFAULT = 0.08;

/**
 * Measured Category Card media hover scale from _reference/motion.json.
 */
export const HOVER_SCALE_MEDIA = 1.1;

/**
 * Lenis smooth scroll configuration matching the "Lenis Smooth Scroll" component
 * detected in the reference DOM.
 */
export const LENIS_CONFIG = {
  duration: 1.1,
  easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  touchMultiplier: 1.5,
} as const;
