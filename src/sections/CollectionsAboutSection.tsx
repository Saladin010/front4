import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { RollArrow } from '@/components/ui';
import { COLLECTIONS_ABOUT_PANELS } from '@/data/axiomData';
import { SPRING_MEDIA_ZOOM } from '@/motion';

export function CollectionsAboutSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="collections-about"
      aria-label="Collections and About Us"
      className="grid w-full grid-cols-1 gap-[5px] bg-axiom-bg lg:grid-cols-2"
    >
      {COLLECTIONS_ABOUT_PANELS.map((panel) => {
        const isHovered = hoveredId === panel.id;
        return (
          <a
            key={panel.id}
            href={panel.href}
            onMouseEnter={() => setHoveredId(panel.id)}
            onMouseLeave={() => setHoveredId(null)}
            className="group relative flex h-[422px] w-full items-end overflow-hidden bg-axiom-bg p-5 lg:h-[900px]"
          >
            <motion.img
              src={panel.image}
              alt={panel.alt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-top will-change-transform"
              animate={prefersReducedMotion ? undefined : { scale: isHovered ? 1.04 : 1 }}
              transition={SPRING_MEDIA_ZOOM}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
            />
            <div className="relative z-10 flex flex-col items-start gap-[10px]">
              <span className="type-label-compact inline-flex items-center gap-1.5 text-axiom-text">
                <span>{panel.ctaLabel}</span>
                <RollArrow isHovered={isHovered} />
              </span>
              <h2 className="type-display-lg text-axiom-text">
                {panel.titleLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h2>
            </div>
          </a>
        );
      })}
    </section>
  );
}
