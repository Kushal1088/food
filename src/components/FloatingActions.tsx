import React from 'react';
import { MessageCircle, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { calculatePriceBreakdown } from '../utils/pricing';
import { getWhatsAppChatUrl } from '../utils/whatsapp';

export const FloatingActions: React.FC = () => {
  const { items, totalItems, openDrawer } = useCart();
  const pricing = calculatePriceBreakdown(items, 'Delivery');

  return (
    <>
      {/* Floating WhatsApp chat button (bottom right) */}
      <a
        href={getWhatsAppChatUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp par baat karein"
        className={`fixed right-4 z-30 w-13 h-13 p-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-xl flex items-center justify-center transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-marigold ${
          totalItems > 0 ? 'bottom-20 sm:bottom-5' : 'bottom-5'
        }`}
      >
        <MessageCircle className="w-6 h-6" />
      </a>

      {/* Floating mobile cart bar */}
      {totalItems > 0 && (
        <div className="fixed bottom-3 inset-x-3 z-30 sm:hidden">
          <button
            type="button"
            onClick={openDrawer}
            className="w-full min-h-[52px] px-4 rounded-2xl bg-chilli text-white border-2 border-marigold shadow-2xl flex items-center justify-between font-heading font-bold text-base active:translate-y-0.5 transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-marigold"
          >
            <span className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-marigold" />
              {totalItems} {totalItems === 1 ? 'item' : 'items'} · ₹{pricing.grandTotal}
            </span>
            <span className="px-3 py-1 rounded-lg bg-marigold text-dhaba-ink text-sm">
              Cart dekho
            </span>
          </button>
        </div>
      )}
    </>
  );
};
