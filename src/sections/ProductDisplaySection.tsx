import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PRODUCT_DISPLAY_PANELS } from '@/data/axiomData';
import { EASE_OUT_CRISP, HotspotPulse } from '@/motion';

interface ProductDisplaySectionProps {
  onAddToCart?: (item: { id: string; title: string; price: string; image?: string }) => void;
}

export function ProductDisplaySection({ onAddToCart }: ProductDisplaySectionProps) {
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);

  return (
    <section
      aria-label="Product Display"
      className="grid w-full grid-cols-1 gap-[5px] bg-axiom-bg lg:grid-cols-2"
    >
      {PRODUCT_DISPLAY_PANELS.map((panel) => {
        const isOpen = activeHotspot === panel.hotspot.id;
        return (
          <div
            key={panel.id}
            className="group relative h-[292.5px] w-full overflow-hidden border border-axiom-muted/55 bg-axiom-bg lg:h-[538px]"
          >
            <img
              src={panel.image}
              alt={panel.alt}
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />

            <div
              className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${panel.hotspot.leftPct}%`, top: `${panel.hotspot.topPct}%` }}
            >
              <HotspotPulse
                label={`Inspect ${panel.hotspot.title}`}
                active={isOpen}
                onClick={() => setActiveHotspot(isOpen ? null : panel.hotspot.id)}
              />
              <AnimatePresence>
                {isOpen ? (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.96 }}
                    transition={{ duration: 0.2, ease: EASE_OUT_CRISP }}
                    className="absolute left-1/2 top-full z-30 mt-2 w-52 -translate-x-1/2 border border-axiom-muted bg-axiom-bg p-3 shadow-lg"
                  >
                    <p className="type-micro text-axiom-muted">{panel.hotspot.category}</p>
                    <p className="type-body-md mt-1 text-axiom-text">{panel.hotspot.title}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="type-body-md text-axiom-text">{panel.hotspot.price}</span>
                      <button
                        type="button"
                        onClick={() => {
                          onAddToCart?.({
                            id: panel.hotspot.id,
                            title: panel.hotspot.title,
                            price: panel.hotspot.price,
                            image: panel.image,
                          });
                          setActiveHotspot(null);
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
        );
      })}
    </section>
  );
}
