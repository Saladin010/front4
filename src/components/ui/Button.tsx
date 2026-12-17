import { useState, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { SlotRollHover } from '@/motion';
import { RollArrow } from './ArrowIcon';

type ButtonVariant = 'dark' | 'light' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  trailingArrow?: boolean;
  icon?: ReactNode;
  className?: string;
}

type ButtonAsButton = BaseButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseButtonProps> & {
    href?: undefined;
  };

type ButtonAsAnchor = BaseButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseButtonProps> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsAnchor;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  dark: 'bg-axiom-bg text-axiom-text border border-axiom-text/25 hover:bg-axiom-surface hover:border-axiom-text/50',
  light: 'bg-axiom-text text-axiom-bg border border-axiom-text hover:bg-axiom-text/90',
  ghost: 'bg-transparent text-axiom-text border border-transparent hover:bg-axiom-surface',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 gap-2',
  md: 'h-11 px-5 gap-2.5',
  lg: 'h-[50px] px-7 gap-3',
};

/**
 * Sharp-edged brutalist button / link-button primitive with SlotRollHover text roll
 * and optional diagonal RollArrow shift.
 */
export function Button(props: ButtonProps) {
  const {
    children,
    variant = 'dark',
    size = 'md',
    trailingArrow = false,
    icon,
    className,
    href,
    ...rest
  } = props;

  const [isHovered, setIsHovered] = useState(false);

  const classes = cn(
    'type-label-compact inline-flex items-center justify-center rounded-none whitespace-nowrap select-none',
    'transition-colors duration-200 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-axiom-text',
    'disabled:pointer-events-none disabled:opacity-40',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );

  const content = (
    <>
      <SlotRollHover isHovered={isHovered}>{children}</SlotRollHover>
      {icon}
      {trailingArrow ? <RollArrow isHovered={isHovered} /> : null}
    </>
  );

  if (href !== undefined) {
    const anchorProps = rest as Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseButtonProps>;
    return (
      <a
        href={href}
        className={classes}
        onMouseEnter={(e) => {
          setIsHovered(true);
          anchorProps.onMouseEnter?.(e);
        }}
        onMouseLeave={(e) => {
          setIsHovered(false);
          anchorProps.onMouseLeave?.(e);
        }}
        {...anchorProps}
      >
        {content}
      </a>
    );
  }

  const buttonProps = rest as Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseButtonProps>;
  return (
    <button
      type={buttonProps.type ?? 'button'}
      className={classes}
      onMouseEnter={(e) => {
        setIsHovered(true);
        buttonProps.onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        setIsHovered(false);
        buttonProps.onMouseLeave?.(e);
      }}
      {...buttonProps}
    >
      {content}
    </button>
  );
}
