import { RESTAURANT_INFO } from '../data/restaurant';
import type { CartItem, OrderType, PriceBreakdown } from '../types';

export function calculatePriceBreakdown(
  items: CartItem[],
  orderType: OrderType = 'Delivery'
): PriceBreakdown {
  const subtotal = items.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0);
  const discountAmount = Math.round((subtotal * RESTAURANT_INFO.directDiscountPercent) / 100);
  const discountedSubtotal = subtotal - discountAmount;

  const qualifiesForFreeDelivery =
    discountedSubtotal >= RESTAURANT_INFO.freeDeliveryAbove || orderType !== 'Delivery';

  const deliveryCharge =
    items.length === 0 || qualifiesForFreeDelivery ? 0 : RESTAURANT_INFO.deliveryFee;

  const grandTotal = discountedSubtotal + deliveryCharge;
  const amountForFreeDelivery = Math.max(
    0,
    RESTAURANT_INFO.freeDeliveryAbove - discountedSubtotal
  );
  const isBelowMinimum = subtotal < RESTAURANT_INFO.minimumOrder;

  return {
    subtotal,
    discountAmount,
    discountedSubtotal,
    deliveryCharge,
    grandTotal,
    amountForFreeDelivery,
    isBelowMinimum,
  };
}
