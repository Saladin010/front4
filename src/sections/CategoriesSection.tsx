import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { RollArrow } from '@/components/ui';
import { CATEGORY_CARDS } from '@/data/axiomData';
import { ContinuousMarquee, HOVER_SCALE_MEDIA, SPRING_MEDIA_ZOOM } from '@/motion';

export function CategoriesSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="categories"
      aria-label="Shop by Category"
      className="flex w-full gap-[5px] overflow-x-auto no-scrollbar bg-axiom-bg lg:grid lg:grid-cols-4 lg:overflow-visible"
    >
      {CATEGORY_CARDS.map((card) => {
        const isHovered = hoveredId === card.id;
        return (
          <a
            key={card.id}
            href={card.href}
            onMouseEnter={() => setHoveredId(card.id)}
            onMouseLeave={() => setHoveredId(null)}
            className="group relative flex h-[376px] w-[368px] shrink-0 flex-col justify-between overflow-hidden border border-axiom-muted/55 bg-axiom-bg lg:h-[361px] lg:w-auto"
          >
            {/* Background Continuous Marquee Word */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-0 overflow-hidden opacity-35"
            >
              <ContinuousMarquee durationSeconds={14}>
                <span className="type-display-lg whitespace-nowrap pr-6 leading-[0.88] text-axiom-muted">
                  {card.title} {card.title} {card.title} {card.title}
                </span>
              </ContinuousMarquee>
            </div>

            {/* Centered Studio Product PNG (1.1x spring zoom on hover) */}
            <div className="relative z-10 flex flex-1 items-center justify-center overflow-hidden px-2 pt-5 pb-1">
              <motion.img
                src={card.image}
                alt={card.alt}
                loading="eager"
                className="h-[275px] w-auto object-contain will-change-transform lg:h-[285px]"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scale: isHovered ? HOVER_SCALE_MEDIA : 1 }
                }
                transition={SPRING_MEDIA_ZOOM}
              />
            </div>

            {/* Bottom Label & SHOP NOW CTA */}
            <div className="relative z-20 flex items-center justify-between px-4 pb-4">
              <span className="type-body-md text-axiom-text">{card.title}</span>
              <span className="type-label-compact inline-flex items-center gap-1.5 text-axiom-text">
                <span>SHOP NOW</span>
                <RollArrow isHovered={isHovered} />
              </span>
            </div>
          </a>
        );
      })}
    </section>
  );
}
