import { useState, type AnchorHTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { SlotRollHover } from '@/motion';
import { CaretDownIcon, RollArrow } from './ArrowIcon';

type ActionLinkVariant = 'cta' | 'nav' | 'muted';

interface ActionLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  variant?: ActionLinkVariant;
  trailingArrow?: boolean;
  hasDropdownCaret?: boolean;
  /** Invert muted footer links so they start muted and brighten to white on hover. */
  invertMuted?: boolean;
}

/**
 * Reusable link primitive matching Axiom's three measured link behaviors:
 * - `cta`: uppercase action link with SlotRollHover + diagonal RollArrow (`SHOP NOW`, `READ ENTRY`, `VIEW ALL`)
 * - `nav`: navbar cell link transitioning background `transparent -> #1c1c1c` with SlotRollHover
 * - `muted`: footer / legal link matching preset `az5ccq` (`#fff -> #7a7a7a` or `#7a7a7a -> #fff`)
 */
export function ActionLink({
  children,
  variant = 'cta',
  trailingArrow,
  hasDropdownCaret = false,
  invertMuted = false,
  className,
  onMouseEnter,
  onMouseLeave,
  ...rest
}: ActionLinkProps) {
  const [isHovered, setIsHovered] = useState(false);
  const showArrow = trailingArrow ?? variant === 'cta';

  const variantClasses: Record<ActionLinkVariant, string> = {
    cta: 'type-label-compact inline-flex items-center gap-1.5 text-axiom-text',
    nav: cn(
      'type-label-compact inline-flex items-center justify-center gap-2 px-5 h-full rounded-none',
      'text-axiom-text bg-transparent hover:bg-axiom-surface transition-colors duration-200'
    ),
    muted: cn(
      'type-label-md inline-flex items-center transition-colors duration-200',
      invertMuted
        ? 'text-axiom-muted hover:text-axiom-text'
        : 'text-axiom-text hover:text-axiom-muted'
    ),
  };

  return (
    <a
      className={cn(
        'focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-axiom-text',
        variantClasses[variant],
        className
      )}
      onMouseEnter={(e) => {
        setIsHovered(true);
        onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        setIsHovered(false);
        onMouseLeave?.(e);
      }}
      {...rest}
    >
      {variant === 'muted' ? (
        children
      ) : (
        <SlotRollHover isHovered={isHovered}>{children}</SlotRollHover>
      )}
      {hasDropdownCaret ? (
        <CaretDownIcon
          className={cn('transition-transform duration-200', isHovered && 'rotate-180')}
        />
      ) : null}
      {showArrow ? <RollArrow isHovered={isHovered} /> : null}
    </a>
  );
}
