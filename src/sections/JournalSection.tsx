import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ActionLink, RollArrow } from '@/components/ui';
import { JOURNAL_ENTRIES, JOURNAL_FEATURED } from '@/data/axiomData';
import { SPRING_MEDIA_ZOOM } from '@/motion';

export function JournalSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="journal"
      aria-label="From the Journal"
      className="w-full bg-axiom-bg pt-section-mobile lg:pt-section-desktop"
    >
      {/* Header / Description / View All */}
      <div className="flex flex-col gap-5 p-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-[10px]">
          <h2 className="type-display-lg text-axiom-text">FROM THE JOURNAL</h2>
          <p className="type-body-lg max-w-description text-axiom-muted">
            EXPLORING THE PRINCIPLES OF DESIGN AND HOW WE APPROACH EVERYDAY PIECES.
          </p>
        </div>

        <ActionLink href="#journal" variant="cta" className="self-end">
          VIEW ALL
        </ActionLink>
      </div>

      {/* Featured Journal Split Card */}
      <a
        href={JOURNAL_FEATURED.href}
        onMouseEnter={() => setHoveredId(JOURNAL_FEATURED.id)}
        onMouseLeave={() => setHoveredId(null)}
        className="group grid w-full grid-cols-1 border-y border-axiom-muted/55 bg-axiom-bg lg:grid-cols-[816fr_624fr]"
      >
        <div className="h-[220px] w-full overflow-hidden border-b border-axiom-muted/55 lg:h-[450px] lg:border-b-0 lg:border-r">
          <motion.img
            src={JOURNAL_FEATURED.image}
            alt={JOURNAL_FEATURED.alt}
            loading="eager"
            className="h-full w-full object-cover object-center will-change-transform"
            animate={
              prefersReducedMotion
                ? undefined
                : { scale: hoveredId === JOURNAL_FEATURED.id ? 1.04 : 1 }
            }
            transition={SPRING_MEDIA_ZOOM}
          />
        </div>

        <div className="flex flex-col justify-center gap-4 p-5 lg:p-10">
          <span className="type-micro text-axiom-muted">{JOURNAL_FEATURED.date}</span>
          <h2 className="type-display-md text-axiom-text">{JOURNAL_FEATURED.title}</h2>
          {JOURNAL_FEATURED.excerpt ? (
            <p className="type-prose max-w-narrow text-axiom-text/90">
              {JOURNAL_FEATURED.excerpt}
            </p>
          ) : null}
          <span className="type-label-compact mt-2 inline-flex items-center gap-1.5 text-axiom-text">
            <span>READ ENTRY</span>
            <RollArrow isHovered={hoveredId === JOURNAL_FEATURED.id} />
          </span>
        </div>
      </a>

      {/* Bottom 3-Column Journal Entries (Horizontal strip on mobile) */}
      <div className="flex w-full gap-[5px] overflow-x-auto no-scrollbar border-b border-axiom-muted/55 bg-axiom-bg lg:grid lg:grid-cols-3 lg:gap-0 lg:overflow-visible">
        {JOURNAL_ENTRIES.map((entry, idx) => {
          const isHovered = hoveredId === entry.id;
          return (
            <a
              key={entry.id}
              href={entry.href}
              onMouseEnter={() => setHoveredId(entry.id)}
              onMouseLeave={() => setHoveredId(null)}
              className={`group flex w-[366px] shrink-0 flex-col border-r border-axiom-muted/55 bg-axiom-bg lg:w-auto ${
                idx === JOURNAL_ENTRIES.length - 1 ? 'lg:border-r-0' : ''
              }`}
            >
              <div className="h-[220px] w-full overflow-hidden border-b border-axiom-muted/55 lg:h-[268px]">
                <motion.img
                  src={entry.image}
                  alt={entry.alt}
                  loading="eager"
                  className="h-full w-full object-cover object-center will-change-transform"
                  animate={
                    prefersReducedMotion ? undefined : { scale: isHovered ? 1.04 : 1 }
                  }
                  transition={SPRING_MEDIA_ZOOM}
                />
              </div>

              <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                <div className="flex flex-col gap-2">
                  <span className="type-micro text-axiom-muted">{entry.date}</span>
                  <h3 className="type-heading-sm text-axiom-text">{entry.title}</h3>
                </div>
                <span className="type-label-compact inline-flex items-center gap-1.5 text-axiom-text">
                  <span>READ ENTRY</span>
                  <RollArrow isHovered={isHovered} />
                </span>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
