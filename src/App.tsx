import { useState } from 'react';
import { CartDrawer, type CartItem } from '@/components/CartDrawer';
import {
  BEST_SELLERS_FEATURE,
  BEST_SELLERS_PRODUCTS,
  NEW_ARRIVALS_FEATURE,
  NEW_ARRIVALS_PRODUCTS,
} from '@/data/axiomData';
import { StickyRevealFooterShell } from '@/motion';
import { CategoriesSection } from '@/sections/CategoriesSection';
import { CollectionsAboutSection } from '@/sections/CollectionsAboutSection';
import { FollowUsSection } from '@/sections/FollowUsSection';
import { FooterSection } from '@/sections/FooterSection';
import { HeroSliderSection } from '@/sections/HeroSliderSection';
import { JournalSection } from '@/sections/JournalSection';
import { NavbarSection } from '@/sections/NavbarSection';
import { ProductDisplaySection } from '@/sections/ProductDisplaySection';
import { ProductShowcaseSection } from '@/sections/ProductShowcaseSection';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const handleAddToCart = (item: { id: string; title: string; price: string; image?: string }) => {
    setCartItems((prev) => {
      const existing = prev.find((p) => p.id === item.id);
      if (existing) {
        return prev.map((p) => (p.id === item.id ? { ...p, quantity: p.quantity + 1 } : p));
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const handleRemoveFromCart = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-axiom-bg text-axiom-text">
      <NavbarSection cartCount={totalCount} onOpenCart={() => setCartOpen(true)} />

      <StickyRevealFooterShell footer={<FooterSection />}>
        <main className="flex w-full flex-col bg-axiom-bg">
          {/* Section 2: Hero Slider */}
          <HeroSliderSection />

          {/* Sections 3–7: Catalog Stack (gap: 5px) */}
          <div className="flex w-full flex-col gap-[5px] bg-axiom-bg">
            <ProductShowcaseSection
              id="new-arrivals"
              title={NEW_ARRIVALS_FEATURE.title}
              ctaLabel={NEW_ARRIVALS_FEATURE.ctaLabel}
              ctaHref={NEW_ARRIVALS_FEATURE.href}
              featureImage={NEW_ARRIVALS_FEATURE.image}
              featureAlt={NEW_ARRIVALS_FEATURE.alt}
              hotspot={NEW_ARRIVALS_FEATURE.hotspot}
              products={NEW_ARRIVALS_PRODUCTS}
              onAddToCart={handleAddToCart}
            />

            <ProductShowcaseSection
              id="best-sellers"
              title={BEST_SELLERS_FEATURE.title}
              ctaLabel={BEST_SELLERS_FEATURE.ctaLabel}
              ctaHref={BEST_SELLERS_FEATURE.href}
              featureImage={BEST_SELLERS_FEATURE.image}
              featureAlt={BEST_SELLERS_FEATURE.alt}
              hotspot={BEST_SELLERS_FEATURE.hotspot}
              products={BEST_SELLERS_PRODUCTS}
              reverse
              onAddToCart={handleAddToCart}
            />

            <ProductDisplaySection onAddToCart={handleAddToCart} />

            <CategoriesSection />

            <CollectionsAboutSection />
          </div>

          {/* Section 8: Follow Us */}
          <FollowUsSection />

          {/* Section 9: Journal */}
          <JournalSection />
        </main>
      </StickyRevealFooterShell>

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onRemove={handleRemoveFromCart}
      />
    </div>
  );
}
