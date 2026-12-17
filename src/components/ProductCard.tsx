import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { RollArrow } from '@/components/ui';
import type { ProductItem } from '@/data/axiomData';
import { cn } from '@/lib/cn';
import { EASE_OUT_CRISP, SPRING_MEDIA_ZOOM } from '@/motion';

interface ProductCardProps {
  product: ProductItem;
  onAddToCart?: (product: ProductItem) => void;
  className?: string;
}

export function ProductCard({ product, onAddToCart, className }: ProductCardProps) {
  const [hovered, setHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <a
      href={product.href}
      onClick={(e) => {
        if (onAddToCart) {
          e.preventDefault();
          onAddToCart(product);
        }
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        'group relative flex h-[378px] flex-col border border-axiom-muted/55 bg-axiom-bg text-axiom-text lg:h-[414px]',
        'focus-visible:outline focus-visible:outline-1 focus-visible:outline-axiom-text',
        className
      )}
    >
      {/* Top-Left Badges (NEW / SALE / BEST SELLER) */}
      {product.badges.length > 0 ? (
        <div className="pointer-events-none absolute left-0 top-0 z-10 flex items-center gap-[10px] p-[10px]">
          {product.badges.map((badge) => (
            <span key={badge} className="type-micro text-axiom-text">
              {badge}
            </span>
          ))}
        </div>
      ) : null}

      {/* Front / Back Product Image Swap */}
      <div className="relative h-[284px] w-full shrink-0 overflow-hidden border-b border-axiom-muted/55 bg-axiom-bg lg:h-[321px]">
        <motion.img
          src={product.frontImage}
          alt={product.title}
          loading="eager"
          className="h-full w-full object-cover object-center will-change-transform"
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  scale: hovered ? 1.04 : 1,
                  opacity: hovered ? 0 : 1,
                }
          }
          transition={{ duration: 0.35, ease: EASE_OUT_CRISP }}
        />
        <motion.img
          src={product.backImage}
          alt=""
          aria-hidden="true"
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
          initial={false}
          animate={
            prefersReducedMotion
              ? { opacity: hovered ? 1 : 0 }
              : {
                  scale: hovered ? 1.04 : 1,
                  opacity: hovered ? 1 : 0,
                }
          }
          transition={SPRING_MEDIA_ZOOM}
        />
      </div>

      {/* Product Metadata Row (93px desktop / 94px mobile) */}
      <div className="flex flex-1 flex-col justify-between p-[10px]">
        <div className="flex flex-col gap-[5px]">
          <p className="type-micro text-axiom-muted">{product.category}</p>
          <p className="type-body-md truncate text-axiom-text">{product.title}</p>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="type-body-md text-axiom-text">{product.price}</span>
            {product.comparePrice ? (
              <span className="type-body-md text-axiom-muted line-through">
                {product.comparePrice}
              </span>
            ) : null}
          </div>
          <RollArrow isHovered={hovered} className="text-axiom-text" />
        </div>
      </div>
    </a>
  );
}
