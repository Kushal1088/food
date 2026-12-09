import React, { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { RESTAURANT_INFO } from '../data/restaurant';

const NAV_LINKS = [
  { href: '#menu', label: 'Menu' },
  { href: '#kahani', label: 'Hamari kahani' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#pata', label: 'Pata' },
];

export const Header: React.FC = () => {
  const { totalItems, openDrawer } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-chilli text-white border-b-4 border-marigold transition-all duration-200 ${
        scrolled ? 'py-2 shadow-lg' : 'py-3 sm:py-3.5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between gap-3">
        <a
          href="#"
          className="flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-marigold rounded-lg"
        >
          <span className="w-10 h-10 rounded-xl bg-marigold text-dhaba-ink font-heading font-extrabold text-xl flex items-center justify-center shadow-sm border-2 border-white">
            PD
          </span>
          <div className="leading-tight">
            <span className="font-heading font-extrabold text-lg sm:text-xl tracking-tight block">
              {RESTAURANT_INFO.name}
            </span>
            <span className="text-[11px] text-amber-100 hidden sm:block">
              {RESTAURANT_INFO.tagline}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-heading font-bold text-base hover:text-marigold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-marigold rounded px-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Cart dekho, ${totalItems} items`}
            className="relative min-h-[44px] px-3.5 sm:px-4 rounded-xl bg-marigold text-dhaba-ink font-heading font-bold text-sm sm:text-base shadow-chunky-gold active:translate-y-1 active:shadow-none transition-all flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="hidden sm:inline">Cart</span>
            {totalItems > 0 && (
              <span className="min-w-[22px] h-[22px] px-1.5 rounded-full bg-chilli text-white text-xs font-extrabold flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Menu band karo' : 'Menu kholo'}
            aria-expanded={mobileOpen}
            className="md:hidden w-11 h-11 rounded-xl bg-chilli-dark flex items-center justify-center hover:bg-black/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-marigold"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <nav
          className="md:hidden bg-chilli-dark border-t border-white/15 px-4 py-3 space-y-1"
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block min-h-[44px] leading-[44px] px-3 rounded-lg font-heading font-bold text-base hover:bg-white/10"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};
