import React from 'react';
import { Check } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';

export const StorySection: React.FC = () => {
  return (
    <section id="kahani" className="py-12 px-4 max-w-6xl mx-auto" aria-labelledby="story-heading">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-5">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-chilli dark:text-marigold">
              1999 Se Highway Ki Shaan
            </span>
            <h2 id="story-heading" className="font-heading font-extrabold text-2xl sm:text-3xl">
              Hamari Kahani
            </h2>
          </div>

          <p className="text-base sm:text-lg text-dhaba-muted dark:text-[#d8c4b8] leading-relaxed">
            {RESTAURANT_INFO.story}
          </p>

          <div className="grid grid-cols-3 gap-3 pt-2">
            {RESTAURANT_INFO.stats.map((stat) => (
              <div
                key={stat.label}
                className="p-3.5 rounded-2xl bg-white dark:bg-dhaba-darkCard border border-amber-200 dark:border-[#3e2922] text-center shadow-sm"
              >
                <div className="font-heading font-extrabold text-xl sm:text-2xl text-chilli dark:text-marigold">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-dhaba-muted dark:text-[#cbb5aa] font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Truck-art painted signboard card */}
        <div className="lg:col-span-5">
          <div className="p-2 rounded-3xl bg-marigold shadow-xl">
            <div className="p-1.5 rounded-[20px] bg-turquoise">
              <div className="p-6 sm:p-7 rounded-2xl bg-chilli text-white">
                <div className="text-center border-b-2 border-dashed border-marigold/70 pb-3 mb-4">
                  <span className="text-xs uppercase tracking-widest text-marigold font-bold">
                    ★ Pandey Dhaba Guarantee ★
                  </span>
                  <h3 className="font-heading font-extrabold text-2xl mt-0.5">
                    Asli Swaad Ki Pehchaan
                  </h3>
                </div>

                <ul className="space-y-3">
                  {RESTAURANT_INFO.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm sm:text-base font-medium">
                      <span className="w-6 h-6 rounded-full bg-marigold text-dhaba-ink flex items-center justify-center shrink-0">
                        <Check className="w-4 h-4" strokeWidth={3} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
