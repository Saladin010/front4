import { useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/cn';

interface ContinuousMarqueeProps {
  children: ReactNode;
  className?: string;
  trackClassName?: string;
  /** Duration in seconds for one complete seamless loop cycle. */
  durationSeconds?: number;
  direction?: 'left' | 'right';
  pauseOnHover?: boolean;
}

/**
 * Seamless infinite horizontal ticker matching Framer Ticker / Category marquee
 * and Follow Us gallery continuous motion in _reference/motion.json.
 */
export function ContinuousMarquee({
  children,
  className,
  trackClassName,
  durationSeconds = 18,
  direction = 'left',
  pauseOnHover = false,
}: ContinuousMarqueeProps) {
  const prefersReducedMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);

  if (prefersReducedMotion) {
    return (
      <div className={cn('overflow-hidden', className)}>
        <div className={cn('flex w-max', trackClassName)}>{children}</div>
      </div>
    );
  }

  const xKeyframes = direction === 'left' ? ['0%', '-50%'] : ['-50%', '0%'];

  return (
    <div
      className={cn('overflow-hidden', className)}
      onMouseEnter={pauseOnHover ? () => setPaused(true) : undefined}
      onMouseLeave={pauseOnHover ? () => setPaused(false) : undefined}
    >
      <motion.div
        className={cn('flex w-max will-change-transform', trackClassName)}
        animate={paused ? undefined : { x: xKeyframes }}
        transition={{
          repeat: Infinity,
          repeatType: 'loop',
          duration: durationSeconds,
          ease: 'linear',
        }}
      >
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden="true">
          {children}
        </div>
      </motion.div>
    </div>
  );
}
