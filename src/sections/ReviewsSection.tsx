import React from 'react';
import { Star } from 'lucide-react';
import { REVIEWS } from '../data/reviews';

export const ReviewsSection: React.FC = () => {
  return (
    <section id="reviews" className="py-12 px-4 max-w-6xl mx-auto" aria-labelledby="reviews-heading">
      <div className="mb-6">
        <span className="text-xs font-bold uppercase tracking-wider text-chilli dark:text-marigold">
          Customers Ka Pyaar
        </span>
        <h2 id="reviews-heading" className="font-heading font-extrabold text-2xl sm:text-3xl">
          Log Kya Kehte Hain
        </h2>
      </div>

      <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2">
        {REVIEWS.map((rev) => (
          <article
            key={rev.id}
            className="snap-start shrink-0 w-[280px] sm:w-[320px] p-5 rounded-2xl bg-white dark:bg-dhaba-darkCard border border-amber-200 dark:border-[#3e2922] shadow-card flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-1 mb-2" aria-label={`${rev.rating} out of 5 stars`}>
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className={`w-4 h-4 ${
                      idx < rev.rating
                        ? 'text-marigold fill-marigold'
                        : 'text-amber-200 dark:text-[#4b332b]'
                    }`}
                  />
                ))}
              </div>
              <p className="text-sm sm:text-base text-dhaba-ink dark:text-[#f8efe8] leading-relaxed">
                &ldquo;{rev.comment}&rdquo;
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-amber-100 dark:border-[#3e2922] flex items-center justify-between text-xs">
              <strong className="font-heading text-sm">{rev.name}</strong>
              <span className="text-dhaba-muted dark:text-[#cbb5aa]">
                {rev.tag} · {rev.date}
              </span>
            </div>
          </article>
        ))}
      </div>

      <p className="mt-4 text-xs text-dhaba-muted dark:text-[#cbb5aa] italic">
        Demo website: reviews, address aur number sample hain.
      </p>
    </section>
  );
};
