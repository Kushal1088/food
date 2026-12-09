export type DayOfWeek =
  | 'Monday'
  | 'Tuesday'
  | 'Wednesday'
  | 'Thursday'
  | 'Friday'
  | 'Saturday'
  | 'Sunday';

export interface OpeningHour {
  day: DayOfWeek;
  open: string; // HH:MM 24h
  close: string; // HH:MM 24h
  label: string;
}

export interface RestaurantInfo {
  name: string;
  tagline: string;
  subTagline: string;
  story: string;
  phone: string;
  whatsappNumber: string; // "91XXXXXXXXXX"
  address: string;
  googleMapsLink: string;
  googleMapsEmbedUrl: string;
  openingHours: OpeningHour[];
  rating: number;
  reviewCount: number;
  directDiscountPercent: number;
  freeDeliveryAbove: number;
  deliveryFee: number;
  minimumOrder: number;
  deliveryTimeMinutes: number;
  startingThaliPrice: number;
  stats: { label: string; value: string }[];
  highlights: string[];
  socialLinks: {
    instagram?: string;
    facebook?: string;
  };
  seo: {
    title: string;
    description: string;
  };
}

export type MenuTag = 'Bestseller' | 'Teekha';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  categoryId: string;
  isVeg: boolean;
  tags?: MenuTag[];
  image: string;
}

export interface MenuCategory {
  id: string;
  name: string;
  subtitle?: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  rating: number;
  comment: string;
  tag: string;
  date: string;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export type OrderType = 'Delivery' | 'Pickup' | 'Dine-in';
export type PaymentMethod = 'Cash' | 'UPI';

export interface CustomerDetails {
  name: string;
  phone: string;
  orderType: OrderType;
  address: string;
  landmark: string;
  locationLink: string;
  tableNumber: string;
  note: string;
  paymentMethod: PaymentMethod;
}

export interface PriceBreakdown {
  subtotal: number;
  discountAmount: number;
  discountedSubtotal: number;
  deliveryCharge: number;
  grandTotal: number;
  amountForFreeDelivery: number;
  isBelowMinimum: boolean;
}
