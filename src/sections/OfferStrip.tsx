import React from 'react';
import { Sparkles } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';

export const OfferStrip: React.FC = () => {
  return (
    <div className="bg-marigold text-dhaba-ink py-3 px-4 border-y-2 border-amber-600/30">
      <div className="max-w-6xl mx-auto flex items-center justify-center gap-2 text-center font-heading font-bold text-sm sm:text-base">
        <Sparkles className="w-5 h-5 text-chilli shrink-0" />
        <p>
          Direct order pe {RESTAURANT_INFO.directDiscountPercent}% off. Website se order karo, koi
          app charge nahi. ₹{RESTAURANT_INFO.freeDeliveryAbove} se upar delivery free.
        </p>
      </div>
    </div>
  );
};
