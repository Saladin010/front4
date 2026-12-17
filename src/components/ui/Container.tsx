import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

type ContainerSize = 'full' | 'viewport' | 'content' | 'narrow' | 'description';

interface ContainerProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  size?: ContainerSize;
  bordered?: boolean;
  as?: ElementType;
}

const SIZE_CLASSES: Record<ContainerSize, string> = {
  full: 'w-full',
  viewport: 'w-full max-w-viewport mx-auto',
  content: 'w-full max-w-content mx-auto',
  narrow: 'w-full max-w-narrow',
  description: 'w-full max-w-description',
};

/**
 * Layout container matching Axiom's extracted `maxWidth` scale
 * (`500px`, `600px`, `1200px`, `1440px`) and structural hairline borders.
 */
export function Container({
  children,
  size = 'viewport',
  bordered = false,
  as: Component = 'div',
  className,
  ...rest
}: ContainerProps) {
  return (
    <Component
      className={cn(SIZE_CLASSES[size], bordered && 'border border-axiom-surface', className)}
      {...rest}
    >
      {children}
    </Component>
  );
}
