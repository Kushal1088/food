import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { FoodImage } from '../components/FoodImage';
import { QtyStepper } from '../components/QtyStepper';
import { VegMark } from '../components/VegMark';
import { useCart } from '../context/CartContext';
import { MENU_ITEMS } from '../data/menu';

export const Bestsellers: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { getQuantity, addItem, increment, decrement } = useCart();

  const bestsellers = MENU_ITEMS.filter((item) => item.tags?.includes('Bestseller'));

  const scrollByAmount = (dir: -1 | 1) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir * 290, behavior: 'smooth' });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollByAmount(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollByAmount(-1);
    }
  };

  return (
    <section className="py-10 sm:py-12 px-4 max-w-6xl mx-auto" aria-labelledby="bestsellers-heading">
      <div className="flex items-center justify-between gap-3 mb-5">
        <div>
          <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-chilli dark:text-marigold">
            <Star className="w-3.5 h-3.5 fill-current" />
            Sabse Zyada Pasand
          </span>
          <h2 id="bestsellers-heading" className="font-heading font-extrabold text-2xl sm:text-3xl">
            Dhaba ke Bestsellers
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByAmount(-1)}
            aria-label="Pichhla bestseller"
            className="w-11 h-11 rounded-xl border-2 border-amber-300 dark:border-[#4b332b] bg-white dark:bg-dhaba-darkCard flex items-center justify-center hover:border-chilli focus:outline-none focus-visible:ring-2 focus-visible:ring-marigold"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount(1)}
            aria-label="Agla bestseller"
            className="w-11 h-11 rounded-xl border-2 border-amber-300 dark:border-[#4b332b] bg-white dark:bg-dhaba-darkCard flex items-center justify-center hover:border-chilli focus:outline-none focus-visible:ring-2 focus-visible:ring-marigold"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        aria-label="Bestsellers list, arrow keys se scroll karein"
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-marigold rounded-2xl"
      >
        {bestsellers.map((item) => {
          const qty = getQuantity(item.id);
          return (
            <article
              key={item.id}
              className="snap-start shrink-0 w-[260px] sm:w-[280px] rounded-2xl bg-white dark:bg-dhaba-darkCard border border-amber-200 dark:border-[#3e2922] shadow-card overflow-hidden flex flex-col"
            >
              <FoodImage src={item.image} alt={item.name} className="w-full h-40" />
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <VegMark isVeg={item.isVeg} />
                    <h3 className="font-heading font-bold text-lg truncate">{item.name}</h3>
                  </div>
                  <p className="mt-1 text-xs sm:text-sm text-dhaba-muted dark:text-[#cbb5aa] line-clamp-2">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <span className="font-heading font-extrabold text-lg text-dhaba-ink dark:text-marigold-light">
                    ₹{item.price}
                  </span>
                  {qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => addItem(item)}
                      className="min-h-[44px] px-4 rounded-xl bg-marigold text-dhaba-ink font-heading font-bold text-sm shadow-chunky-gold hover:bg-marigold-light active:translate-y-1 active:shadow-none transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-turquoise"
                    >
                      Add +
                    </button>
                  ) : (
                    <QtyStepper
                      quantity={qty}
                      onIncrement={() => increment(item.id)}
                      onDecrement={() => decrement(item.id)}
                      itemName={item.name}
                    />
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
