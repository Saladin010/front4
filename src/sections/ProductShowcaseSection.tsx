import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ActionLink } from '@/components/ui';
import { ProductCard } from '@/components/ProductCard';
import type { HotspotInfo, ProductItem } from '@/data/axiomData';
import { cn } from '@/lib/cn';
import { EASE_OUT_CRISP, HotspotPulse } from '@/motion';

interface ProductShowcaseSectionProps {
  id: string;
  title: string;
  ctaLabel: string;
  ctaHref: string;
  featureImage: string;
  featureAlt: string;
  hotspot: HotspotInfo;
  products: ProductItem[];
  reverse?: boolean;
  onAddToCart?: (item: { id: string; title: string; price: string; image?: string }) => void;
}

export function ProductShowcaseSection({
  id,
  title,
  ctaLabel,
  ctaHref,
  featureImage,
  featureAlt,
  hotspot,
  products,
  reverse = false,
  onAddToCart,
}: ProductShowcaseSectionProps) {
  const [hotspotOpen, setHotspotOpen] = useState(false);

  return (
    <section
      id={id}
      aria-label={title}
      className="grid w-full grid-cols-1 gap-[5px] bg-axiom-bg lg:grid-cols-[574fr_861fr]"
    >
      {/* Sticky Feature Column (574px desktop / 276px mobile) */}
      <div className={cn('relative w-full', reverse ? 'lg:order-2' : 'lg:order-1')}>
        <div className="relative h-[276px] w-full overflow-hidden lg:sticky lg:top-[65px] lg:h-[431px]">
          <img
            src={featureImage}
            alt={featureAlt}
            loading="eager"
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/20"
          />

          {/* Top-Left Sticky Header & CTA */}
          <div className="absolute left-0 top-0 z-10 flex flex-col items-start gap-[10px] p-5">
            <ActionLink href={ctaHref} variant="cta">
              {ctaLabel}
            </ActionLink>
            <h2 className="type-display-lg text-axiom-text">{title}</h2>
          </div>

          {/* Interactive Hotspot Marker */}
          <div
            className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${hotspot.leftPct}%`, top: `${hotspot.topPct}%` }}
          >
            <HotspotPulse
              label={`Inspect ${hotspot.title}`}
              active={hotspotOpen}
              onClick={() => setHotspotOpen((prev) => !prev)}
            />
            <AnimatePresence>
              {hotspotOpen ? (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.96 }}
                  transition={{ duration: 0.2, ease: EASE_OUT_CRISP }}
                  className="absolute left-1/2 top-full z-30 mt-2 w-52 -translate-x-1/2 border border-axiom-muted bg-axiom-bg p-3 shadow-lg"
                >
                  <p className="type-micro text-axiom-muted">{hotspot.category}</p>
                  <p className="type-body-md mt-1 text-axiom-text">{hotspot.title}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="type-body-md text-axiom-text">{hotspot.price}</span>
                    <button
                      type="button"
                      onClick={() => {
                        onAddToCart?.({
                          id: hotspot.id,
                          title: hotspot.title,
                          price: hotspot.price,
                          image: featureImage,
                        });
                        setHotspotOpen(false);
                      }}
                      className="type-micro border border-axiom-muted px-2 py-1 text-axiom-text hover:bg-axiom-text hover:text-axiom-bg"
                    >
                      + BAG
                    </button>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* 2x2 Product Grid (Desktop) / Horizontal Swipe Strip (Mobile) */}
      <div
        className={cn(
          'flex w-full gap-[5px] overflow-x-auto no-scrollbar lg:grid lg:grid-cols-2 lg:overflow-visible',
          reverse ? 'lg:order-1' : 'lg:order-2'
        )}
      >
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={(p) =>
              onAddToCart?.({
                id: p.id,
                title: p.title,
                price: p.price,
                image: p.frontImage,
              })
            }
            className="w-[366px] shrink-0 lg:w-auto"
          />
        ))}
      </div>
    </section>
  );
}
