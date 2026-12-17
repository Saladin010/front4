import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { EASE_OUT_CRISP, VIEWPORT_DEFAULT } from './presets';

interface RevealOnScrollProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
  duration?: number;
}

/**
 * Viewport-triggered entrance reveal matching Framer appear transitions.
 */
export function RevealOnScroll({
  children,
  className,
  delay = 0,
  yOffset = 20,
  duration = 0.55,
}: RevealOnScrollProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={cn('will-change-transform', className)}
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_DEFAULT}
      transition={{ duration, delay, ease: EASE_OUT_CRISP }}
    >
      {children}
    </motion.div>
  );
}
