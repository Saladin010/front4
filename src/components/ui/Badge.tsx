import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

type BadgeVariant = 'tag' | 'count' | 'pill';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  variant?: BadgeVariant;
}

const BADGE_CLASSES: Record<BadgeVariant, string> = {
  tag: 'type-micro inline-flex items-center justify-center rounded-none bg-transparent px-1.5 py-1 text-axiom-text',
  count:
    'type-badge-count inline-flex min-w-[18px] h-[18px] items-center justify-center rounded-none bg-axiom-text px-1 text-axiom-bg',
  pill: 'type-micro inline-flex items-center justify-center rounded-pill border border-axiom-surface bg-axiom-bg/80 px-3 py-1.5 text-axiom-text',
};

/**
 * Reusable status tag (`NEW`, `BEST SELLER`, `SALE`), cart counter (`0`),
 * and pill indicator (`30px` radius) matching _reference/tokens.json.
 */
export function Badge({ children, variant = 'tag', className, ...rest }: BadgeProps) {
  return (
    <span className={cn(BADGE_CLASSES[variant], className)} {...rest}>
      {children}
    </span>
  );
}
