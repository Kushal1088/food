import type { RestaurantInfo } from '../types';

export const RESTAURANT_INFO: RestaurantInfo = {
  name: 'Pandey Dhaba',
  tagline: 'Asli desi swaad',
  subTagline: 'Desi ghee, mitti ka tandoor aur maa ke haath jaisa swaad — seedha NH-44 se aapke ghar.',
  story:
    '1999 mein ek chhoti si charpai aur mitti ke tandoor se shuru hua Pandey Dhaba aaj highway ke har musafir aur family ka pasandida thikana hai. Subah taaza paneer banta hai, raat bhar kaali dal dheemi aanch par pakti hai, aur har thali pyaar se parosi jaati hai.',
  phone: '+91 9005011088',
  whatsappNumber: '919005011088',
  address: 'NH-44 Highway, Near Toll Plaza, Sector 18, Sonipat, Haryana 131001',
  googleMapsLink: 'https://maps.google.com/?q=NH-44+Sonipat+Haryana',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Sonipat,Haryana&output=embed',
  openingHours: [
    { day: 'Monday', open: '11:00', close: '23:30', label: '11:00 AM – 11:30 PM' },
    { day: 'Tuesday', open: '11:00', close: '23:30', label: '11:00 AM – 11:30 PM' },
    { day: 'Wednesday', open: '11:00', close: '23:30', label: '11:00 AM – 11:30 PM' },
    { day: 'Thursday', open: '11:00', close: '23:30', label: '11:00 AM – 11:30 PM' },
    { day: 'Friday', open: '11:00', close: '23:30', label: '11:00 AM – 11:30 PM' },
    { day: 'Saturday', open: '11:00', close: '23:30', label: '11:00 AM – 11:30 PM' },
    { day: 'Sunday', open: '11:00', close: '23:30', label: '11:00 AM – 11:30 PM' },
  ],
  rating: 4.5,
  reviewCount: 1280,
  directDiscountPercent: 10,
  freeDeliveryAbove: 499,
  deliveryFee: 30,
  minimumOrder: 199,
  deliveryTimeMinutes: 30,
  startingThaliPrice: 199,
  stats: [
    { label: 'Saal ka bharosa', value: '27+ saal' },
    { label: 'Khush customers', value: '50k+' },
    { label: 'Desi dishes', value: '36' },
  ],
  highlights: [
    '100% Shuddh Desi Ghee',
    'Asli Mitti ka Clay Tandoor',
    'Roz Subah Fresh Paneer',
    'Saaf-Suthra Open Kitchen',
    'Family Seating & Free Parking',
  ],
  socialLinks: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
  },
  seo: {
    title: 'Pandey Dhaba — Asli Desi Swaad',
    description:
      'Direct website se order karo aur 10% off pao! ₹499 se upar delivery free.',
  },
};
