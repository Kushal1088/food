import { RESTAURANT_INFO } from '../data/restaurant';
import type { CartItem, CustomerDetails, PriceBreakdown } from '../types';

export function generateOrderId(): string {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const rand = String(Math.floor(1000 + Math.random() * 9000));
  return `PD-${dd}${mm}-${rand}`;
}

export function buildWhatsAppOrderMessage(
  orderId: string,
  customer: CustomerDetails,
  items: CartItem[],
  pricing: PriceBreakdown
): string {
  const lines: string[] = [
    `*Naya Order: ${RESTAURANT_INFO.name}*`,
    `Order ID: ${orderId}`,
    '',
    '*Customer*',
    `Naam: ${customer.name.trim()}`,
    `Phone: ${customer.phone.trim()}`,
    `Type: ${customer.orderType}`,
  ];

  if (customer.orderType === 'Delivery') {
    lines.push(`Address: ${customer.address.trim()}`);
    if (customer.landmark.trim()) {
      lines.push(`Landmark: ${customer.landmark.trim()}`);
    }
    if (customer.locationLink.trim()) {
      lines.push(`Location: ${customer.locationLink.trim()}`);
    }
  } else if (customer.orderType === 'Dine-in' && customer.tableNumber.trim()) {
    lines.push(`Table No: ${customer.tableNumber.trim()}`);
  }

  lines.push('', '*Items*');
  items.forEach(({ item, quantity }) => {
    lines.push(`${quantity} x ${item.name} = ₹${item.price * quantity}`);
  });

  lines.push(
    '',
    `Subtotal: ₹${pricing.subtotal}`,
    `Direct discount (${RESTAURANT_INFO.directDiscountPercent}%): -₹${pricing.discountAmount}`,
    `Delivery: ${pricing.deliveryCharge === 0 ? 'Free' : `₹${pricing.deliveryCharge}`}`,
    `*Total: ₹${pricing.grandTotal}*`,
    `Payment: ${customer.paymentMethod}`
  );

  if (customer.note.trim()) {
    lines.push('', `Note: ${customer.note.trim()}`);
  }

  return lines.join('\n');
}

export function getWhatsAppOrderUrl(message: string): string {
  return `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getWhatsAppChatUrl(text = 'Namaste Pandey Dhaba! Mujhe ek jaankari chahiye.'): string {
  return `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
