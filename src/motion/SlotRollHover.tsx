import { useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { SPRING_SLOT_ROLL } from './presets';

interface SlotRollHoverProps {
  children: ReactNode;
  className?: string;
  /** Optional externally controlled hover state (e.g. from a parent Button or ActionLink). */
  isHovered?: boolean;
}

/**
 * Dual-layer vertical slot-roll hover text primitive matching the Top/Bottom
 * displacement measured on Axiom navbar links, CTAs, and Subscribe button.
 */
export function SlotRollHover({ children, className, isHovered }: SlotRollHoverProps) {
  const [internalHovered, setInternalHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const active = isHovered ?? internalHovered;

  if (prefersReducedMotion) {
    return <span className={cn('inline-block', className)}>{children}</span>;
  }

  return (
    <span
      className={cn('relative inline-flex overflow-hidden align-middle', className)}
      onMouseEnter={isHovered === undefined ? () => setInternalHovered(true) : undefined}
      onMouseLeave={isHovered === undefined ? () => setInternalHovered(false) : undefined}
    >
      <motion.span
        className="inline-block will-change-transform"
        initial={false}
        animate={{ y: active ? '-100%' : '0%' }}
        transition={SPRING_SLOT_ROLL}
      >
        {children}
      </motion.span>
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 inline-block will-change-transform"
        initial={false}
        animate={{ y: active ? '0%' : '100%' }}
        transition={SPRING_SLOT_ROLL}
      >
        {children}
      </motion.span>
    </span>
  );
}
