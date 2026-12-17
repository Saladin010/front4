import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { SPRING_SLOT_ROLL } from '@/motion';

interface IconProps {
  className?: string;
}

/**
 * Exact 16x16 northeast diagonal arrow from _reference/structure.json
 * (svg-1311537242_217 rotated -45deg).
 */
export function ArrowUpRightIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn('h-4 w-4 shrink-0 -rotate-45', className)}
    >
      <path
        d="M5 12h14m-4 4 4-4m-4-4 4 4"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
}

interface RollArrowProps {
  isHovered?: boolean;
  className?: string;
}

/**
 * Dual-layer Top Arrow / Bottom Arrow diagonal shift on hover
 * matching the Framer CTA arrow structure in _reference/structure.json.
 */
export function RollArrow({ isHovered = false, className }: RollArrowProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <ArrowUpRightIcon className={className} />;
  }

  return (
    <span className={cn('relative inline-flex h-4 w-4 shrink-0 overflow-hidden', className)}>
      <motion.span
        aria-hidden="true"
        className="inline-flex h-4 w-4 items-center justify-center will-change-transform"
        initial={false}
        animate={{
          x: isHovered ? '100%' : '0%',
          y: isHovered ? '-100%' : '0%',
        }}
        transition={SPRING_SLOT_ROLL}
      >
        <ArrowUpRightIcon />
      </motion.span>
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 inline-flex h-4 w-4 items-center justify-center will-change-transform"
        initial={false}
        animate={{
          x: isHovered ? '0%' : '-100%',
          y: isHovered ? '0%' : '100%',
        }}
        transition={SPRING_SLOT_ROLL}
      >
        <ArrowUpRightIcon />
      </motion.span>
    </span>
  );
}

/**
 * Exact 16x16 downward caret extracted from Navbar Shop dropdown (svg10627049995).
 */
export function CaretDownIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={cn('h-4 w-4 shrink-0', className)}>
      <path
        d="M 4.461 6.594 C 4.648 6.407 4.952 6.407 5.139 6.594 L 8 9.455 L 10.861 6.594 C 11.05 6.418 11.345 6.423 11.527 6.606 C 11.71 6.789 11.715 7.083 11.539 7.273 L 8.339 10.473 C 8.152 10.66 7.848 10.66 7.661 10.473 L 4.461 7.273 C 4.274 7.085 4.274 6.782 4.461 6.594 Z"
        fill="currentColor"
      />
    </svg>
  );
}
