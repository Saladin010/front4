import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface StickyRevealFooterShellProps {
  children: ReactNode;
  footer: ReactNode;
  className?: string;
}

/**
 * Curtain-reveal layout shell matching Axiom's desktop architecture:
 * `<main>` sits at `z-index: 2` over a `position: sticky; bottom: 0; z-index: 1`
 * footer container on desktop (`lg+`), reverting to normal document flow on mobile.
 */
export function StickyRevealFooterShell({ children, footer, className }: StickyRevealFooterShellProps) {
  return (
    <div className={cn('relative bg-axiom-bg', className)}>
      <div className="relative z-main bg-axiom-bg">{children}</div>
      <div className="relative z-footer-curtain lg:sticky lg:bottom-0">{footer}</div>
    </div>
  );
}
