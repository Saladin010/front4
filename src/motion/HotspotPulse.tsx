import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { SPRING_HOTSPOT } from './presets';

interface HotspotPulseProps {
  className?: string;
  label?: string;
  onClick?: () => void;
  active?: boolean;
}

/**
 * Interactive pulsing hotspot marker matching `Pulse` / `Outer Circle` / `Inner Circle`
 * in _reference/section-03, section-04, and section-05: crisp black disc with
 * centered white core and subtle pulse ring.
 */
export function HotspotPulse({ className, label = 'Inspect product', onClick, active = false }: HotspotPulseProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        'group relative inline-flex h-10 w-10 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-1 focus-visible:outline-axiom-text',
        className
      )}
    >
      <motion.span
        aria-hidden="true"
        className="absolute h-6 w-6 rounded-full border border-axiom-text/50"
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: [1, 1.85, 1],
                opacity: [0.55, 0, 0.55],
              }
        }
        transition={{
          duration: 2.4,
          repeat: Infinity,
          ease: 'easeOut',
        }}
      />
      <motion.span
        aria-hidden="true"
        className={cn(
          'relative flex h-6 w-6 items-center justify-center rounded-full bg-axiom-bg/95 transition-shadow duration-200',
          active ? 'shadow-hotspot ring-1 ring-axiom-text' : 'group-hover:shadow-hotspot'
        )}
        whileHover={prefersReducedMotion ? undefined : { scale: 1.15 }}
        transition={SPRING_HOTSPOT}
      >
        <span className="block h-1.5 w-1.5 rounded-full bg-axiom-text" />
      </motion.span>
    </button>
  );
}
