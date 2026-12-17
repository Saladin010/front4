import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AccountIcon,
  AxmLogoSvg,
  BagIcon,
  SearchIcon,
} from '@/components/icons/AxiomIcons';
import { ActionLink, Badge, CaretDownIcon } from '@/components/ui';
import { cn } from '@/lib/cn';
import {
  ANNOUNCEMENT_MESSAGES,
  MEGAMENU_CATEGORIES,
  MEGAMENU_COLLECTIONS,
  MEGAMENU_PROMOS,
} from '@/data/axiomData';
import { EASE_OUT_CRISP, SPRING_MEDIA_ZOOM, SPRING_SLOT_ROLL, SlotRollHover } from '@/motion';

interface NavbarSectionProps {
  cartCount: number;
  onOpenCart: () => void;
}

export function NavbarSection({ cartCount, onOpenCart }: NavbarSectionProps) {
  const [tickerIdx, setTickerIdx] = useState(0);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [shopHovered, setShopHovered] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTickerIdx((prev) => (prev + 1) % ANNOUNCEMENT_MESSAGES.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaMenuOpen(false);
        setMobileMenuOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <header
      className="fixed inset-x-0 top-0 z-navbar bg-axiom-bg"
      onMouseLeave={() => setMegaMenuOpen(false)}
    >
      {/* Desktop Navbar (61px) */}
      <nav
        aria-label="Primary Navigation"
        className="hidden h-nav-desktop w-full items-center justify-between border-y border-axiom-muted bg-axiom-bg lg:flex"
      >
        {/* Left: AXM Logo */}
        <a
          href="#top"
          aria-label="Axiom Home"
          className="flex h-full shrink-0 items-center px-5 text-axiom-text transition-opacity duration-200 hover:opacity-75 focus-visible:outline focus-visible:outline-1 focus-visible:outline-axiom-text"
        >
          <AxmLogoSvg />
        </a>

        {/* Center: Announcement Text Cycle */}
        <div className="relative flex h-full flex-1 items-center justify-center overflow-hidden px-4">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={tickerIdx}
              className="type-body-md whitespace-nowrap text-axiom-muted"
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -18, opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE_OUT_CRISP }}
            >
              {ANNOUNCEMENT_MESSAGES[tickerIdx]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Right: Main Menu Cells */}
        <div className="flex h-full shrink-0 items-center">
          {/* SHOP Dropdown Trigger */}
          <button
            type="button"
            aria-expanded={megaMenuOpen}
            onMouseEnter={() => {
              setShopHovered(true);
              setMegaMenuOpen(true);
            }}
            onMouseLeave={() => setShopHovered(false)}
            onClick={() => setMegaMenuOpen((prev) => !prev)}
            className={cn(
              'type-label-compact flex h-full w-[132px] items-center justify-center gap-2 border-l border-axiom-muted',
              'text-axiom-text transition-colors duration-200 focus-visible:outline focus-visible:outline-1 focus-visible:outline-axiom-text',
              megaMenuOpen ? 'bg-axiom-surface' : 'bg-transparent hover:bg-axiom-surface'
            )}
          >
            <SlotRollHover isHovered={shopHovered || megaMenuOpen}>SHOP</SlotRollHover>
            <CaretDownIcon
              className={cn('transition-transform duration-200', megaMenuOpen && 'rotate-180')}
            />
          </button>

          <div className="h-full w-[132px] border-l border-axiom-muted">
            <ActionLink href="#collections-about" variant="nav" className="w-full">
              ABOUT
            </ActionLink>
          </div>

          <div className="h-full w-[132px] border-l border-axiom-muted">
            <ActionLink href="#journal" variant="nav" className="w-full">
              JOURNAL
            </ActionLink>
          </div>

          <div className="h-full w-[132px] border-l border-axiom-muted">
            <ActionLink href="#footer" variant="nav" className="w-full">
              CONTACT
            </ActionLink>
          </div>

          {/* Utility Icons: Search / Account / Cart (122px total) */}
          <div className="flex h-full w-[122px] items-center">
            <button
              type="button"
              aria-label="Search"
              onClick={() => {
                setMegaMenuOpen(false);
                setSearchOpen((prev) => !prev);
              }}
              className="flex h-full flex-1 items-center justify-center border-l border-axiom-muted text-axiom-text transition-colors duration-200 hover:bg-axiom-surface focus-visible:outline focus-visible:outline-1 focus-visible:outline-axiom-text"
            >
              <SearchIcon />
            </button>
            <a
              href="#footer"
              aria-label="Account"
              className="flex h-full flex-1 items-center justify-center border-l border-axiom-muted text-axiom-text transition-colors duration-200 hover:bg-axiom-surface focus-visible:outline focus-visible:outline-1 focus-visible:outline-axiom-text"
            >
              <AccountIcon />
            </a>
            <button
              type="button"
              aria-label="Shopping Bag"
              onClick={onOpenCart}
              className="relative flex h-full flex-1 items-center justify-center border-l border-axiom-muted text-axiom-text transition-colors duration-200 hover:bg-axiom-surface focus-visible:outline focus-visible:outline-1 focus-visible:outline-axiom-text"
            >
              <BagIcon />
              <Badge variant="count" className="absolute right-0 top-0">
                {cartCount}
              </Badge>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Navbar (60px) */}
      <nav
        aria-label="Mobile Navigation"
        className="flex h-nav-mobile w-full items-center justify-between border-b border-axiom-muted bg-axiom-bg lg:hidden"
      >
        <button
          type="button"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="flex h-full w-[53px] shrink-0 flex-col items-center justify-center gap-1.5 border-r border-axiom-muted text-axiom-text"
        >
          <span
            className={cn(
              'block h-[2px] w-5 bg-axiom-text transition-transform duration-200',
              mobileMenuOpen && 'translate-y-[4px] rotate-45'
            )}
          />
          <span
            className={cn(
              'block h-[2px] w-5 bg-axiom-text transition-transform duration-200',
              mobileMenuOpen && '-translate-y-[4px] -rotate-45'
            )}
          />
        </button>

        <a href="#top" aria-label="Axiom Home" className="flex flex-1 items-center justify-center text-axiom-text">
          <AxmLogoSvg />
        </a>

        <div className="flex h-full shrink-0 items-center">
          <button
            type="button"
            aria-label="Search"
            onClick={() => setSearchOpen((prev) => !prev)}
            className="flex h-full w-[42px] items-center justify-center border-l border-axiom-muted text-axiom-text"
          >
            <SearchIcon />
          </button>
          <a
            href="#footer"
            aria-label="Account"
            className="flex h-full w-[42px] items-center justify-center border-l border-axiom-muted text-axiom-text"
          >
            <AccountIcon />
          </a>
          <button
            type="button"
            aria-label="Shopping Bag"
            onClick={onOpenCart}
            className="relative flex h-full w-[42px] items-center justify-center border-l border-axiom-muted text-axiom-text"
          >
            <BagIcon />
            <Badge variant="count" className="absolute right-0 top-0">
              {cartCount}
            </Badge>
          </button>
        </div>
      </nav>

      {/* Desktop MegaMenu */}
      <AnimatePresence>
        {megaMenuOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: EASE_OUT_CRISP }}
            className="hidden w-full border-b border-axiom-muted bg-axiom-bg lg:block"
          >
            <div className="grid grid-cols-12">
              <div className="col-span-2 flex flex-col gap-3 border-r border-axiom-muted p-6">
                <p className="type-label-md text-axiom-muted">CATEGORIES</p>
                <div className="flex flex-col gap-2">
                  {MEGAMENU_CATEGORIES.map((item) => (
                    <ActionLink
                      key={item.label}
                      href={item.href}
                      variant="muted"
                      onClick={() => setMegaMenuOpen(false)}
                    >
                      {item.label}
                    </ActionLink>
                  ))}
                </div>
              </div>

              <div className="col-span-2 flex flex-col gap-3 border-r border-axiom-muted p-6">
                <p className="type-label-md text-axiom-muted">COLLECTIONS</p>
                <div className="flex flex-col gap-2">
                  {MEGAMENU_COLLECTIONS.map((item) => (
                    <ActionLink
                      key={item.label}
                      href={item.href}
                      variant="muted"
                      onClick={() => setMegaMenuOpen(false)}
                    >
                      {item.label}
                    </ActionLink>
                  ))}
                </div>
              </div>

              <div className="col-span-8 grid grid-cols-2">
                {MEGAMENU_PROMOS.map((promo, i) => (
                  <a
                    key={promo.title}
                    href={promo.href}
                    onClick={() => setMegaMenuOpen(false)}
                    className={cn(
                      'group relative flex h-[339px] items-end overflow-hidden p-6',
                      i === 0 && 'border-r border-axiom-muted'
                    )}
                  >
                    <motion.img
                      src={promo.image}
                      alt={promo.alt}
                      className="absolute inset-0 h-full w-full object-cover will-change-transform"
                      whileHover={{ scale: 1.06 }}
                      transition={SPRING_MEDIA_ZOOM}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                    <div className="relative z-10 flex flex-col gap-1.5">
                      <h4 className="type-heading-sm text-axiom-text">{promo.title}</h4>
                      <p className="type-micro text-axiom-text/90">{promo.subtitle}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Search Bar Overlay */}
      <AnimatePresence>
        {searchOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={SPRING_SLOT_ROLL}
            className="w-full border-b border-axiom-muted bg-axiom-bg px-5 py-4"
          >
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSearchOpen(false);
              }}
              className="mx-auto flex max-w-content items-center gap-4 border border-axiom-muted px-4 py-2.5"
            >
              <SearchIcon className="text-axiom-muted" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="SEARCH AXIOM CATALOG..."
                autoFocus
                className="type-input w-full bg-transparent text-axiom-text placeholder:text-axiom-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="type-micro text-axiom-muted hover:text-axiom-text"
              >
                ESC
              </button>
            </form>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: EASE_OUT_CRISP }}
            className="fixed inset-x-0 top-[60px] bottom-0 z-navbar overflow-y-auto bg-axiom-bg p-5 lg:hidden"
          >
            <div className="flex flex-col gap-6 pb-10">
              <div className="flex flex-col gap-3 border-b border-axiom-muted pb-5">
                <p className="type-label-md text-axiom-muted">NAVIGATION</p>
                {[
                  { label: 'NEW ARRIVALS', href: '#new-arrivals' },
                  { label: 'BEST SELLERS', href: '#best-sellers' },
                  { label: 'CATEGORIES', href: '#categories' },
                  { label: 'ABOUT', href: '#collections-about' },
                  { label: 'JOURNAL', href: '#journal' },
                  { label: 'CONTACT', href: '#footer' },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="type-heading-sm text-axiom-text"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <p className="type-label-md text-axiom-muted">CATEGORIES</p>
                  {MEGAMENU_CATEGORIES.map((item) => (
                    <ActionLink
                      key={item.label}
                      href={item.href}
                      variant="muted"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.label}
                    </ActionLink>
                  ))}
                </div>
                <div className="flex flex-col gap-2">
                  <p className="type-label-md text-axiom-muted">COLLECTIONS</p>
                  {MEGAMENU_COLLECTIONS.map((item) => (
                    <ActionLink
                      key={item.label}
                      href={item.href}
                      variant="muted"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.label}
                    </ActionLink>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
