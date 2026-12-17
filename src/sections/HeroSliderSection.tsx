import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { HERO_SLIDES } from '@/data/axiomData';
import { cn } from '@/lib/cn';
import { EASE_OUT_CRISP, SPRING_SLOT_ROLL } from '@/motion';

const SLIDE_DURATION_MS = 6000;

export function HeroSliderSection() {
  const [activeIndex, setActiveIndex] = useState(2); // Initial landing slide: JUST DROPPED
  const [ctaHovered, setCtaHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [activeIndex, prefersReducedMotion]);

  const currentSlide = HERO_SLIDES[activeIndex];

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section
      id="top"
      aria-label="Featured Releases"
      className="relative w-full bg-axiom-bg pt-nav-mobile lg:pt-hero-top"
    >
      <div className="relative h-[362px] w-full overflow-hidden bg-axiom-bg lg:h-[840px]">
        {/* Background Slides with Framer Unzoom entrance */}
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={currentSlide.id}
            className="absolute inset-0 h-full w-full"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.75, ease: EASE_OUT_CRISP }}
          >
            <img
              src={currentSlide.image}
              alt={currentSlide.alt}
              className="h-full w-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Bottom Dark Gradient Mask */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
        />

        {/* Invisible Left / Right click zones */}
        <button
          type="button"
          aria-label="Previous slide"
          onClick={goPrev}
          className="absolute inset-y-0 left-0 z-10 w-1/2 cursor-w-resize bg-transparent focus:outline-none"
        />
        <button
          type="button"
          aria-label="Next slide"
          onClick={goNext}
          className="absolute inset-y-0 right-0 z-10 w-1/2 cursor-e-resize bg-transparent focus:outline-none"
        />

        {/* Bottom-left Slider Text & CTA */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between p-5">
          <div className="pointer-events-auto flex max-w-[918px] flex-col items-start gap-[15px]">
            {/* Dark -> Light hover flip CTA matching Hero Dark/Top/Bottom */}
            <a
              href={currentSlide.href}
              onMouseEnter={() => setCtaHovered(true)}
              onMouseLeave={() => setCtaHovered(false)}
              className="relative inline-flex h-[44px] items-center justify-center overflow-hidden border border-axiom-text/30 bg-axiom-bg px-5 text-axiom-text focus-visible:outline focus-visible:outline-1 focus-visible:outline-axiom-text"
            >
              <motion.span
                className="type-label-compact inline-block will-change-transform"
                initial={false}
                animate={{ y: ctaHovered ? '-140%' : '0%' }}
                transition={SPRING_SLOT_ROLL}
              >
                {currentSlide.ctaLabel}
              </motion.span>
              <motion.span
                aria-hidden="true"
                className="type-label-compact pointer-events-none absolute inset-0 flex items-center justify-center bg-axiom-text text-axiom-bg will-change-transform"
                initial={false}
                animate={{ y: ctaHovered ? '0%' : '100%' }}
                transition={SPRING_SLOT_ROLL}
              >
                {currentSlide.ctaLabel}
              </motion.span>
            </a>

            <div className="flex flex-col gap-[10px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.h1
                  key={currentSlide.id + '-h1'}
                  className="type-display-xl text-axiom-text"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: EASE_OUT_CRISP }}
                >
                  {currentSlide.headline}
                </motion.h1>
              </AnimatePresence>
              <p className="type-body-md hidden max-w-description text-axiom-muted lg:block">
                {currentSlide.description}
              </p>
            </div>
          </div>

          {/* Desktop Bottom-Right Thumbnails (3 x 151x105, gap 5px) */}
          <div className="pointer-events-auto hidden items-center gap-[5px] lg:flex">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={`Show slide ${slide.headline}`}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    'relative h-[105px] w-[151px] overflow-hidden border transition-opacity duration-200 focus-visible:outline focus-visible:outline-1 focus-visible:outline-axiom-text',
                    isActive ? 'border-axiom-text/70 opacity-100' : 'border-axiom-muted/50 opacity-55 hover:opacity-85'
                  )}
                >
                  <img
                    src={slide.image}
                    alt={slide.alt}
                    className="h-full w-full object-cover"
                  />
                  {isActive && !prefersReducedMotion ? (
                    <motion.span
                      key={activeIndex}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-full origin-left bg-axiom-overlay"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: SLIDE_DURATION_MS / 1000, ease: 'linear' }}
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
