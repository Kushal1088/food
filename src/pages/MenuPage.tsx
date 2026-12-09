import React from 'react';
import { ArrowLeft, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { RESTAURANT_INFO } from '../data/restaurant';
import { MenuSection } from '../sections/MenuSection';

const MenuPage: React.FC = () => {
  const { totalItems, openDrawer } = useCart();

  return (
    <div className="min-h-screen flex flex-col pb-20 sm:pb-8">
      <header className="sticky top-0 z-40 bg-chilli text-white border-b-4 border-marigold px-4 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              aria-label="Home page par wapas jao"
              className="w-10 h-10 rounded-xl bg-chilli-dark flex items-center justify-center hover:bg-black/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-marigold"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="font-heading font-extrabold text-lg sm:text-xl leading-tight">
                {RESTAURANT_INFO.name}
              </h1>
              <p className="text-xs text-amber-100">QR Table Menu · Direct 10% Off</p>
            </div>
          </div>

          <button
            type="button"
            onClick={openDrawer}
            className="min-h-[44px] px-4 rounded-xl bg-marigold text-dhaba-ink font-heading font-bold text-sm shadow-chunky-gold flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Cart ({totalItems})</span>
          </button>
        </div>
      </header>

      <main className="flex-1">
        <MenuSection stickyTopOffsetClass="top-[68px]" />
      </main>
    </div>
  );
};

export default MenuPage;
