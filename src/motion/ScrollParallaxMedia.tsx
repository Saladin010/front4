import { useRef, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { cn } from '@/lib/cn';
import { HOVER_SCALE_MEDIA, SPRING_MEDIA_ZOOM } from './presets';

interface ScrollParallaxMediaProps {
  children: ReactNode;
  className?: string;
  /** Vertical translate range across scroll progress, e.g. ['0px', '40px']. */
  yRange?: [string, string];
  /** Scale range across scroll progress, e.g. [1.2, 1.115] matching BG Image / Unzoom. */
  scaleRange?: [number, number];
  /** Opacity range across scroll progress, e.g. [0.22, 0.54] matching BG Image. */
  opacityRange?: [number, number];
  /** Apply Category Card 1.1x spring zoom on hover. */
  scaleOnHover?: boolean;
}

/**
 * Scroll-linked parallax, unzoom, and optional 1.1x hover scale container
 * grounded in _reference/motion.json (`Unzoom`, `BG Image`, `Category Card`).
 */
export function ScrollParallaxMedia({
  children,
  className,
  yRange,
  scaleRange,
  opacityRange,
  scaleOnHover = false,
}: ScrollParallaxMediaProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], yRange ?? ['0px', '0px']);
  const scale = useTransform(scrollYProgress, [0, 1], scaleRange ?? [1, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], opacityRange ?? [1, 1]);

  if (prefersReducedMotion) {
    return <div className={cn('overflow-hidden', className)}>{children}</div>;
  }

  return (
    <div ref={containerRef} className={cn('overflow-hidden', className)}>
      <motion.div
        className="h-full w-full will-change-transform"
        style={{
          y: yRange ? y : undefined,
          scale: scaleRange ? scale : undefined,
          opacity: opacityRange ? opacity : undefined,
        }}
        whileHover={scaleOnHover ? { scale: HOVER_SCALE_MEDIA } : undefined}
        transition={SPRING_MEDIA_ZOOM}
      >
        {children}
      </motion.div>
    </div>
  );
}
