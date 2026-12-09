// NKtech (agency) details: yahan apni details badlo.
// Yeh sirf /for-owners page aur demo ribbon mein use hota hai.

export interface NKtechPackage {
  name: string;
  setupPrice: number;
  monthlyPrice: number;
  bestFor: string;
  features: string[];
  highlighted?: boolean;
}

export const NKTECH = {
  name: 'NKtech',
  tagline: 'Restaurants ke liye apni website, apne orders',
  // 91 + 10-digit number, bina + ya space ke
  whatsappNumber: '919005011088',
  phone: '+91 9005011088',
  instagram: '', // e.g. 'https://instagram.com/nktech'
  email: '', // e.g. 'hello@nktech.in'
  whatsappMessage:
    'Namaste NKtech! Maine aapki demo website dekhi. Mujhe apne restaurant ke liye aisi website chahiye.',
  packages: [
    {
      name: 'Basic',
      setupPrice: 9999,
      monthlyPrice: 999,
      bestFor: 'Chhote dhabe aur dukaanein',
      features: [
        'Mobile-friendly website',
        'Menu / catalog with photos',
        'WhatsApp order button',
        'Google Business Profile setup',
        'Hosting + basic support',
      ],
    },
    {
      name: 'Standard',
      setupPrice: 19999,
      monthlyPrice: 2499,
      bestFor: 'Zyada tar restaurants ke liye',
      highlighted: true,
      features: [
        'Basic ka sab kuch',
        'Full online ordering + cart',
        'Order seedha aapke WhatsApp pe',
        'QR table menu + parcel QR cards',
        'Aapke brand ke liye custom design',
        'Monthly SEO (Google ranking)',
      ],
    },
    {
      name: 'Premium',
      setupPrice: 34999,
      monthlyPrice: 4999,
      bestFor: 'Bade restaurant aur cloud kitchen',
      features: [
        'Standard ka sab kuch',
        'Delivery partner integration',
        'Instagram marketing posts',
        'Customers ko WhatsApp offers',
        'Repeat order / loyalty discount',
        'Monthly sales report',
      ],
    },
  ] satisfies NKtechPackage[],
};

export function getNKtechWhatsAppUrl(text: string = NKTECH.whatsappMessage): string {
  return `https://wa.me/${NKTECH.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
