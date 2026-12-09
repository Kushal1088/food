import React from 'react';
import { MapPin, Star, UtensilsCrossed } from 'lucide-react';
import { HeroScene } from '../components/HeroScene';
import { RESTAURANT_INFO } from '../data/restaurant';
import { getOpenStatus } from '../utils/hours';

export const Hero: React.FC = () => {
  const { isOpen, statusText } = getOpenStatus();

  return (
    <section className="relative bg-chilli text-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 pt-7 pb-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left copy */}
        <div className="lg:col-span-7 space-y-4 sm:space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/25 border border-white/20 text-xs sm:text-sm font-semibold">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-amber-300'
              }`}
              aria-hidden="true"
            />
            <span>{statusText}</span>
            <span className="opacity-75">· 11 AM – 11:30 PM</span>
          </div>

          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight">
            {RESTAURANT_INFO.name}{' '}
            <span className="block text-marigold">{RESTAURANT_INFO.tagline}</span>
          </h1>

          <p className="text-base sm:text-lg text-amber-50/95 max-w-xl leading-relaxed">
            {RESTAURANT_INFO.subTagline}
          </p>

          {/* Quick facts */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm font-semibold text-amber-100">
            <span className="inline-flex items-center gap-1">
              <Star className="w-4 h-4 text-marigold fill-marigold" />
              {RESTAURANT_INFO.rating} ({RESTAURANT_INFO.reviewCount.toLocaleString('en-IN')} reviews)
            </span>
            <span aria-hidden="true">·</span>
            <span>{RESTAURANT_INFO.deliveryTimeMinutes} min delivery</span>
            <span aria-hidden="true">·</span>
            <span>₹{RESTAURANT_INFO.startingThaliPrice} se thali</span>
          </div>

          {/* CTAs */}
          <div className="pt-2 flex flex-wrap gap-3">
            <a
              href="#menu"
              className="min-h-[48px] px-6 btn-chunky-gold text-base sm:text-lg inline-flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <UtensilsCrossed className="w-5 h-5" />
              Order karo
            </a>
            <a
              href={RESTAURANT_INFO.googleMapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] px-5 rounded-xl bg-white/15 hover:bg-white/25 border-2 border-white/40 text-white font-heading font-bold text-base inline-flex items-center justify-center gap-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-marigold"
            >
              <MapPin className="w-5 h-5 text-marigold" />
              Rasta dekho
            </a>
          </div>
        </div>

        {/* Right illustration */}
        <div className="lg:col-span-5">
          <HeroScene />
        </div>
      </div>
    </section>
  );
};
