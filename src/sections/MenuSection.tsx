import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, Utensils, X } from 'lucide-react';
import { ItemCard } from '../components/ItemCard';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menu';

interface MenuSectionProps {
  stickyTopOffsetClass?: string;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  stickyTopOffsetClass = 'top-[64px]',
}) => {
  const [search, setSearch] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [activeCat, setActiveCat] = useState(MENU_CATEGORIES[0].id);

  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  const filteredByCategory = useMemo(() => {
    const q = search.trim().toLowerCase();
    return MENU_CATEGORIES.map((cat) => {
      const items = MENU_ITEMS.filter((item) => {
        if (item.categoryId !== cat.id) return false;
        if (vegOnly && !item.isVeg) return false;
        if (!q) return true;
        return (
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
        );
      });
      return { category: cat, items };
    }).filter((group) => group.items.length > 0);
  }, [search, vegOnly]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          const id = visible[0].target.getAttribute('data-cat-id');
          if (id) setActiveCat(id);
        }
      },
      { rootMargin: '-140px 0px -60% 0px', threshold: 0.05 }
    );

    Object.values(sectionRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [filteredByCategory]);

  const scrollToCategory = (catId: string) => {
    setActiveCat(catId);
    const el = sectionRefs.current[catId];
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 135;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section id="menu" className="py-10 sm:py-12 px-4 max-w-6xl mx-auto" aria-labelledby="menu-heading">
      <div className="mb-6">
        <span className="text-xs font-bold uppercase tracking-wider text-chilli dark:text-marigold">
          36 Desi Dishes
        </span>
        <h2 id="menu-heading" className="font-heading font-extrabold text-2xl sm:text-3xl">
          Poora Menu
        </h2>
      </div>

      {/* Search + Sirf Veg */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Search className="w-5 h-5 text-dhaba-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Paneer, dal, biryani, chai search karo..."
            aria-label="Menu mein search karo"
            className="w-full min-h-[46px] pl-11 pr-10 rounded-xl border-2 border-amber-200 dark:border-[#3e2922] bg-white dark:bg-dhaba-darkCard text-sm sm:text-base focus:outline-none focus:border-marigold"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              aria-label="Search clear karo"
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg flex items-center justify-center text-dhaba-muted hover:text-chilli"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={vegOnly}
          onClick={() => setVegOnly((v) => !v)}
          className={`min-h-[46px] px-4 rounded-xl border-2 font-heading font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-turquoise ${
            vegOnly
              ? 'bg-emerald-700 text-white border-emerald-700'
              : 'bg-white dark:bg-dhaba-darkCard border-amber-200 dark:border-[#3e2922] text-dhaba-ink dark:text-[#f8efe8]'
          }`}
        >
          <span
            className={`w-3.5 h-3.5 rounded-sm border flex items-center justify-center bg-white ${
              vegOnly ? 'border-white' : 'border-emerald-700'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-700" />
          </span>
          Sirf veg
        </button>
      </div>

      {/* Sticky Category Tabs */}
      {filteredByCategory.length > 0 && (
        <div
          className={`sticky ${stickyTopOffsetClass} z-30 -mx-4 px-4 py-2.5 bg-dhaba-bg/95 dark:bg-dhaba-darkBg/95 backdrop-blur-sm border-b border-amber-200/80 dark:border-[#3e2922] mb-6`}
        >
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {filteredByCategory.map(({ category }) => {
              const isActive = activeCat === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => scrollToCategory(category.id)}
                  className={`shrink-0 min-h-[40px] px-4 rounded-full font-heading font-bold text-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-marigold ${
                    isActive
                      ? 'bg-chilli text-white shadow-sm'
                      : 'bg-white dark:bg-dhaba-darkCard border border-amber-200 dark:border-[#3e2922] text-dhaba-ink dark:text-[#f8efe8] hover:border-marigold'
                  }`}
                >
                  {category.name}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Menu Groups or Empty State */}
      {filteredByCategory.length === 0 ? (
        <div className="py-14 text-center rounded-2xl bg-white dark:bg-dhaba-darkCard border border-amber-200 dark:border-[#3e2922] px-4">
          <Utensils className="w-10 h-10 mx-auto text-chilli dark:text-marigold mb-3 opacity-80" />
          <h3 className="font-heading font-bold text-xl">Kuch nahi mila!</h3>
          <p className="text-sm text-dhaba-muted dark:text-[#cbb5aa] mt-1">
            &ldquo;{search}&rdquo; ke liye koi dish nahi mili. Search badal ke dekho.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setVegOnly(false);
            }}
            className="mt-4 min-h-[44px] px-5 btn-chunky-gold text-sm"
          >
            Poora menu dikhao
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {filteredByCategory.map(({ category, items }) => (
            <div
              key={category.id}
              data-cat-id={category.id}
              ref={(el) => {
                sectionRefs.current[category.id] = el;
              }}
            >
              <div className="flex items-baseline justify-between mb-4 border-b-2 border-marigold/50 pb-1.5">
                <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-chilli dark:text-marigold">
                  {category.name}
                </h3>
                {category.subtitle && (
                  <span className="text-xs sm:text-sm text-dhaba-muted dark:text-[#cbb5aa]">
                    {category.subtitle}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {items.map((item) => (
                  <ItemCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
