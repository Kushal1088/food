import React from 'react';
import { Flame, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import type { MenuItem } from '../types';
import { FoodImage } from './FoodImage';
import { QtyStepper } from './QtyStepper';
import { VegMark } from './VegMark';

interface ItemCardProps {
  item: MenuItem;
}

export const ItemCard: React.FC<ItemCardProps> = ({ item }) => {
  const { getQuantity, addItem, increment, decrement } = useCart();
  const qty = getQuantity(item.id);

  return (
    <article className="group flex gap-3 sm:gap-4 p-3 sm:p-4 rounded-2xl bg-white dark:bg-dhaba-darkCard border border-amber-200/80 dark:border-[#3e2922] shadow-card hover:border-marigold transition-colors">
      <FoodImage
        src={item.image}
        alt={item.name}
        className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl shrink-0"
      />

      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div>
          <div className="flex items-start gap-2 flex-wrap">
            <VegMark isVeg={item.isVeg} className="mt-1" />
            <h3 className="font-heading font-bold text-base sm:text-lg leading-snug text-dhaba-ink dark:text-[#fff3eb]">
              {item.name}
            </h3>
          </div>

          {item.tags && item.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-1">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                    tag === 'Bestseller'
                      ? 'bg-marigold/25 text-amber-900 dark:text-marigold-light'
                      : 'bg-chilli/15 text-chilli dark:text-chilli-bright'
                  }`}
                >
                  {tag === 'Bestseller' ? (
                    <Star className="w-3 h-3 fill-current" />
                  ) : (
                    <Flame className="w-3 h-3 fill-current" />
                  )}
                  {tag}
                </span>
              ))}
            </div>
          )}

          <p className="mt-1.5 text-xs sm:text-sm text-dhaba-muted dark:text-[#cbb5aa] line-clamp-2">
            {item.description}
          </p>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="font-heading font-extrabold text-base sm:text-lg text-dhaba-ink dark:text-marigold-light">
            ₹{item.price}
          </span>

          {qty === 0 ? (
            <button
              type="button"
              onClick={() => addItem(item)}
              className="min-h-[44px] px-4 rounded-xl bg-marigold text-dhaba-ink font-heading font-bold text-sm sm:text-base shadow-chunky-gold hover:bg-marigold-light active:translate-y-1 active:shadow-none transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-turquoise"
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
};
