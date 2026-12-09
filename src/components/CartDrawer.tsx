import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { RESTAURANT_INFO } from '../data/restaurant';
import type { CustomerDetails, OrderType } from '../types';
import { getOpenStatus } from '../utils/hours';
import { calculatePriceBreakdown } from '../utils/pricing';
import {
  buildWhatsAppOrderMessage,
  generateOrderId,
  getWhatsAppOrderUrl,
} from '../utils/whatsapp';
import { CheckoutForm } from './CheckoutForm';
import { QtyStepper } from './QtyStepper';
import { VegMark } from './VegMark';

type Step = 'cart' | 'details' | 'success';

const DEFAULT_CUSTOMER: CustomerDetails = {
  name: '',
  phone: '',
  orderType: 'Delivery',
  address: '',
  landmark: '',
  locationLink: '',
  tableNumber: '',
  note: '',
  paymentMethod: 'Cash',
};

export const CartDrawer: React.FC = () => {
  const { items, isDrawerOpen, closeDrawer, increment, decrement, clearCart } = useCart();
  const [step, setStep] = useState<Step>('cart');
  const [orderType, setOrderType] = useState<OrderType>('Delivery');
  const [lastOrderSummary, setLastOrderSummary] = useState<{
    orderId: string;
    total: number;
    itemCount: number;
  } | null>(null);

  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const { isOpen: isOpenNow } = getOpenStatus();
  const pricing = calculatePriceBreakdown(items, orderType);

  useEffect(() => {
    if (!isDrawerOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeDrawer();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isDrawerOpen, closeDrawer]);

  const handleClose = () => {
    if (step === 'success') {
      setStep('cart');
    }
    closeDrawer();
  };

  const handlePlaceOrder = (details: CustomerDetails) => {
    const orderId = generateOrderId();
    const finalPricing = calculatePriceBreakdown(items, details.orderType);
    const message = buildWhatsAppOrderMessage(orderId, details, items, finalPricing);
    const url = getWhatsAppOrderUrl(message);

    window.open(url, '_blank', 'noopener,noreferrer');

    const count = items.reduce((s, e) => s + e.quantity, 0);
    setLastOrderSummary({
      orderId,
      total: finalPricing.grandTotal,
      itemCount: count,
    });
    clearCart();
    setStep('success');
  };

  const handleNewOrder = () => {
    setStep('cart');
    closeDrawer();
  };

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Aapka Cart"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="relative z-10 w-full max-w-md bg-dhaba-bg dark:bg-dhaba-darkBg text-dhaba-ink dark:text-[#f8efe8] h-full flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 sm:px-5 py-4 bg-chilli text-white border-b-4 border-marigold">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-marigold" />
                <h2 className="font-heading font-bold text-xl">
                  {step === 'cart' && 'Aapka Cart'}
                  {step === 'details' && 'Aapki Details'}
                  {step === 'success' && 'Order Bhej Diya!'}
                </h2>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={handleClose}
                aria-label="Cart band karo"
                className="w-11 h-11 rounded-xl flex items-center justify-center hover:bg-chilli-dark transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-marigold"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5">
              {step === 'cart' && (
                <>
                  {items.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center py-12">
                      <div className="w-16 h-16 rounded-full bg-marigold/20 text-chilli flex items-center justify-center mb-4">
                        <ShoppingBag className="w-8 h-8" />
                      </div>
                      <p className="font-heading font-bold text-lg">
                        Cart khaali hai.
                      </p>
                      <p className="text-sm text-dhaba-muted dark:text-[#cbb5aa] mt-1">
                        Menu se kuch tasty add karo!
                      </p>
                      <button
                        type="button"
                        onClick={handleClose}
                        className="mt-5 min-h-[44px] px-6 btn-chunky-gold text-sm"
                      >
                        Menu dekho
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {!isOpenNow && (
                        <div className="p-3 rounded-xl bg-amber-100 dark:bg-amber-900/30 border border-marigold text-xs sm:text-sm text-amber-950 dark:text-amber-200 font-medium">
                          Abhi band hai, order 11 baje subah confirm hoga.
                        </div>
                      )}

                      <ul className="space-y-3">
                        {items.map(({ item, quantity }) => (
                          <li
                            key={item.id}
                            className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white dark:bg-dhaba-darkCard border border-amber-200/80 dark:border-[#3e2922]"
                          >
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2">
                                <VegMark isVeg={item.isVeg} />
                                <span className="font-heading font-bold text-sm sm:text-base truncate">
                                  {item.name}
                                </span>
                              </div>
                              <p className="text-xs text-dhaba-muted dark:text-[#cbb5aa] mt-0.5">
                                ₹{item.price} × {quantity} ={' '}
                                <strong className="text-dhaba-ink dark:text-marigold-light">
                                  ₹{item.price * quantity}
                                </strong>
                              </p>
                            </div>
                            <QtyStepper
                              compact
                              quantity={quantity}
                              onIncrement={() => increment(item.id)}
                              onDecrement={() => decrement(item.id)}
                              itemName={item.name}
                            />
                          </li>
                        ))}
                      </ul>

                      {pricing.amountForFreeDelivery > 0 && orderType === 'Delivery' && (
                        <div className="p-3 rounded-xl bg-turquoise/10 border border-turquoise/30 text-xs sm:text-sm text-turquoise-dark dark:text-turquoise-light font-semibold">
                          ₹{pricing.amountForFreeDelivery} aur add karo, delivery free!
                        </div>
                      )}

                      {/* Bill */}
                      <div className="p-4 rounded-2xl bg-white dark:bg-dhaba-darkCard border border-amber-200 dark:border-[#3e2922] space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-dhaba-muted dark:text-[#cbb5aa]">Subtotal</span>
                          <span>₹{pricing.subtotal}</span>
                        </div>
                        <div className="flex justify-between text-emerald-700 dark:text-emerald-400 font-medium">
                          <span>Direct discount ({RESTAURANT_INFO.directDiscountPercent}%)</span>
                          <span>-₹{pricing.discountAmount}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-dhaba-muted dark:text-[#cbb5aa]">Delivery</span>
                          <span className={pricing.deliveryCharge === 0 ? 'text-emerald-700 dark:text-emerald-400 font-semibold' : ''}>
                            {pricing.deliveryCharge === 0 ? 'Free' : `₹${pricing.deliveryCharge}`}
                          </span>
                        </div>
                        <div className="pt-2 border-t border-amber-200 dark:border-[#3e2922] flex justify-between font-heading font-extrabold text-lg">
                          <span>Grand Total</span>
                          <span>₹{pricing.grandTotal}</span>
                        </div>
                      </div>

                      {pricing.isBelowMinimum && (
                        <div className="p-3 rounded-xl bg-chilli/10 border border-chilli/30 text-xs sm:text-sm text-chilli dark:text-chilli-bright font-semibold">
                          Minimum order ₹{RESTAURANT_INFO.minimumOrder} hai. ₹
                          {RESTAURANT_INFO.minimumOrder - pricing.subtotal} ka aur add karo.
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}

              {step === 'details' && (
                <CheckoutForm
                  initialDetails={{ ...DEFAULT_CUSTOMER, orderType }}
                  isOpenNow={isOpenNow}
                  onOrderTypeChange={setOrderType}
                  onBack={() => setStep('cart')}
                  onSubmit={handlePlaceOrder}
                />
              )}

              {step === 'success' && lastOrderSummary && (
                <div className="h-full flex flex-col items-center justify-center text-center py-8 space-y-4">
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                    className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center"
                  >
                    <CheckCircle2 className="w-12 h-12" />
                  </motion.div>

                  <div>
                    <h3 className="font-heading font-extrabold text-2xl">
                      Order WhatsApp pe bhej diya!
                    </h3>
                    <p className="text-sm text-dhaba-muted dark:text-[#cbb5aa] mt-1">
                      WhatsApp khul gaya hoga — bas <strong>Send</strong> button dabana na bhoolein!
                    </p>
                  </div>

                  <div className="w-full p-4 rounded-2xl bg-white dark:bg-dhaba-darkCard border border-amber-200 dark:border-[#3e2922] text-sm space-y-1.5">
                    <div className="flex justify-between">
                      <span className="text-dhaba-muted dark:text-[#cbb5aa]">Order ID</span>
                      <strong className="font-mono">{lastOrderSummary.orderId}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-dhaba-muted dark:text-[#cbb5aa]">Items</span>
                      <span>{lastOrderSummary.itemCount}</span>
                    </div>
                    <div className="flex justify-between font-heading font-bold text-base pt-1 border-t border-amber-100 dark:border-[#3e2922]">
                      <span>Total</span>
                      <span>₹{lastOrderSummary.total}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleNewOrder}
                    className="w-full min-h-[48px] btn-chunky-gold text-base"
                  >
                    Naya order shuru karo
                  </button>
                </div>
              )}
            </div>

            {/* Footer CTA for Step 1 */}
            {step === 'cart' && items.length > 0 && (
              <div className="p-4 sm:p-5 border-t border-amber-200 dark:border-[#3e2922] bg-white dark:bg-dhaba-darkCard">
                <button
                  type="button"
                  disabled={pricing.isBelowMinimum}
                  onClick={() => setStep('details')}
                  className="w-full min-h-[48px] btn-chunky-gold text-base disabled:opacity-50 disabled:cursor-not-allowed disabled:active:translate-y-0"
                >
                  Aage badho · ₹{pricing.grandTotal}
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
