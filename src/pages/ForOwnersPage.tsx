import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  BadgeIndianRupee,
  Bike,
  Check,
  ChevronDown,
  Globe,
  MessageCircle,
  Palette,
  Phone,
  QrCode,
  Search,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { NKTECH, getNKtechWhatsAppUrl } from '../data/nktech';
import { RESTAURANT_INFO } from '../data/restaurant';

const inr = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function useAnimatedNumber(target: number, duration = 600): number {
  const [value, setValue] = useState(target);
  const fromRef = useRef(target);
  const reduce = prefersReducedMotion();

  useEffect(() => {
    if (reduce) {
      fromRef.current = target;
      return;
    }
    const from = fromRef.current;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = from + (target - from) * eased;
      fromRef.current = current;
      setValue(current);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration, reduce]);

  return reduce ? target : value;
}

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5, ease: 'easeOut' },
} as const;

/* ---------------- Calculator ---------------- */

interface SliderProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (v: number) => void;
}

const Slider: React.FC<SliderProps> = ({ id, label, value, min, max, step, display, onChange }) => (
  <div>
    <div className="flex items-baseline justify-between gap-3 mb-2">
      <label htmlFor={id} className="font-semibold text-dhaba-ink">
        {label}
      </label>
      <span className="font-heading font-extrabold text-xl text-chilli">{display}</span>
    </div>
    <input
      id={id}
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="w-full h-2 rounded-full accent-chilli cursor-pointer"
    />
  </div>
);

const SavingsCalculator: React.FC = () => {
  const [sales, setSales] = useState(500000);
  const [commission, setCommission] = useState(25);
  const [directShare, setDirectShare] = useState(30);

  const commissionPaid = (sales * commission) / 100;
  const savedMonthly = (sales * (directShare / 100) * commission) / 100;
  const savedYearly = savedMonthly * 12;

  const aPaid = useAnimatedNumber(commissionPaid);
  const aMonthly = useAnimatedNumber(savedMonthly);
  const aYearly = useAnimatedNumber(savedYearly);

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-amber-100 space-y-7">
        <Slider
          id="sales"
          label="Mahine ki online sale (Swiggy/Zomato)"
          value={sales}
          min={50000}
          max={3000000}
          step={10000}
          display={inr(sales)}
          onChange={setSales}
        />
        <Slider
          id="commission"
          label="Commission kitna jaata hai"
          value={commission}
          min={10}
          max={35}
          step={1}
          display={`${commission}%`}
          onChange={setCommission}
        />
        <Slider
          id="direct"
          label="Kitne orders direct aa sakte hain (regular customers)"
          value={directShare}
          min={10}
          max={70}
          step={5}
          display={`${directShare}%`}
          onChange={setDirectShare}
        />
        <p className="text-xs text-dhaba-muted">
          Andaza hai. Delivery ka kharcha alag hai, aur asli bachat aapke orders pe depend karti hai.
        </p>
      </div>

      <div className="rounded-3xl p-6 sm:p-8 bg-dhaba-ink text-white flex flex-col justify-between gap-6 relative overflow-hidden">
        <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-chilli/30 blur-3xl" aria-hidden />
        <div className="relative">
          <p className="text-amber-200 text-sm font-semibold">Abhi har mahine commission mein ja raha hai</p>
          <p className="font-heading font-extrabold text-4xl sm:text-5xl text-chilli-bright tabular-nums" aria-live="polite">
            {inr(aPaid)}
          </p>
        </div>
        <div className="relative border-t border-white/15 pt-6">
          <p className="text-amber-200 text-sm font-semibold">Apni website se har mahine bachat</p>
          <p className="font-heading font-extrabold text-5xl sm:text-6xl text-marigold tabular-nums" aria-live="polite">
            {inr(aMonthly)}
          </p>
        </div>
        <div className="relative rounded-2xl bg-white/10 p-4 flex items-center justify-between gap-4">
          <span className="font-semibold">Saal bhar ki bachat</span>
          <span className="font-heading font-extrabold text-2xl sm:text-3xl text-white tabular-nums">
            {inr(aYearly)}
          </span>
        </div>
        <a
          href={getNKtechWhatsAppUrl(
            `Namaste NKtech! Calculator ke hisaab se main har mahine ${inr(savedMonthly)} bacha sakta hoon. Mujhe apne restaurant ki website chahiye.`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="relative btn-chunky-gold min-h-[52px] px-5 flex items-center justify-center gap-2 text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <MessageCircle className="w-5 h-5" /> Yeh bachat shuru karo
        </a>
      </div>
    </div>
  );
};

/* ---------------- Phone mockup ---------------- */

const SAMPLE_ORDER = [
  `*Naya Order: ${RESTAURANT_INFO.name}*`,
  'Order ID: PD-0912-4821',
  '',
  '*Customer*',
  'Naam: Rohit Sharma',
  'Phone: 98xxxxxx21',
  'Type: Delivery',
  'Location: maps.google.com/?q=...',
  '',
  '*Items*',
  '2 x Butter Naan = ₹80',
  '1 x Dal Makhani = ₹240',
  '1 x Paneer Tikka = ₹280',
  '',
  'Direct discount (10%): -₹60',
  'Delivery: Free',
  '*Total: ₹540*',
  'Payment: UPI',
];

const PhoneMockup: React.FC = () => (
  <div className="mx-auto w-[280px] sm:w-[300px] rounded-[2.5rem] bg-neutral-900 p-3 shadow-2xl ring-1 ring-black/10">
    <div className="rounded-[2rem] overflow-hidden bg-[#e5ddd5]">
      <div className="bg-[#075e54] text-white px-4 py-3 flex items-center gap-3">
        <span className="w-9 h-9 rounded-full bg-marigold text-dhaba-ink font-heading font-extrabold flex items-center justify-center">
          PD
        </span>
        <div className="leading-tight">
          <p className="font-semibold text-sm">{RESTAURANT_INFO.name} Orders</p>
          <p className="text-[11px] text-emerald-100">online</p>
        </div>
      </div>
      <div className="p-3 min-h-[420px]">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="bg-white rounded-xl rounded-tl-none p-3 text-[12px] leading-relaxed text-neutral-800 shadow-sm max-w-[95%]"
        >
          {SAMPLE_ORDER.map((line, i) =>
            line === '' ? (
              <div key={i} className="h-2" />
            ) : (
              <p key={i} className={line.startsWith('*') ? 'font-bold' : undefined}>
                {line.replace(/\*/g, '')}
              </p>
            )
          )}
          <p className="text-right text-[10px] text-neutral-400 mt-1">8:42 PM ✓✓</p>
        </motion.div>
      </div>
    </div>
  </div>
);

/* ---------------- Data ---------------- */

const STEPS = [
  { icon: Smartphone, title: 'Customer order karta hai', text: 'Aapki website ya QR menu se, bina koi app download kiye.' },
  { icon: MessageCircle, title: 'Order WhatsApp pe aata hai', text: 'Items, address, location aur total ke saath, seedha aapke phone pe.' },
  { icon: Bike, title: 'Aap deliver karte hain', text: 'Apne delivery boy se, delivery app se, ya customer khud pickup kare.' },
  { icon: BadgeIndianRupee, title: '0% commission', text: 'Poora paisa aapka. Koi beech wala nahi.' },
];

const FEATURES = [
  { icon: Globe, title: 'Aapki apni website', text: 'Aapke naam, logo aur brand ke saath.' },
  { icon: ShoppingCart, title: 'Online ordering', text: 'Menu, cart, checkout: sab mobile pe smooth.' },
  { icon: MessageCircle, title: 'WhatsApp orders', text: 'Har order ek saaf message ban ke aata hai.' },
  { icon: QrCode, title: 'QR table menu', text: 'Table pe scan karo, order karo.' },
  { icon: Search, title: 'Google pe upar', text: '"Dhaba near me" search mein aapka naam.' },
  { icon: Palette, title: 'Custom design', text: 'Template nahi: aapke restaurant jaisa design.' },
  { icon: Wrench, title: 'Monthly support', text: 'Menu ya price badalna ho, ek message kijiye.' },
  { icon: Sparkles, title: 'Offers aur discounts', text: 'Direct order pe apna offer khud chalaiye.' },
];

const COMPARISON: { label: string; aggregator: string; own: string }[] = [
  { label: 'Har order pe commission', aggregator: '18-30%', own: '0%' },
  { label: 'Customer ka number aur data', aggregator: 'App ke paas', own: 'Aapke paas' },
  { label: 'Branding', aggregator: 'Hazaaron restaurants ke beech', own: 'Sirf aapka naam' },
  { label: 'Offers aur price', aggregator: 'App ke rules', own: 'Aapki marzi' },
  { label: 'Paisa kab milta hai', aggregator: 'Hafte baad, cut ke saath', own: 'Turant, seedha aapko' },
];

const FAQS = [
  {
    q: 'Kya Swiggy/Zomato chhodna padega?',
    a: 'Bilkul nahi. Wahan se naye customers aate rahenge. Website aapke regular customers ke liye hai, taaki unke orders pe commission na jaaye.',
  },
  {
    q: 'Delivery kaun karega?',
    a: 'Aapke apne delivery boy, ya Borzo/Porter jaise delivery apps se rider book kar sakte hain. Pickup aur dine-in ka option bhi hota hai. Delivery ka kharcha lagakar bhi aksar commission se zyada bachat hoti hai.',
  },
  {
    q: 'Customer meri website pe aayega kaise?',
    a: 'Har parcel mein QR card ("next time direct order karo, 10% off"), table pe QR menu, Google pe ranking, aur WhatsApp/Instagram pe link. Regular customers jaldi aadat bana lete hain.',
  },
  {
    q: 'Mujhe technology nahi aati, chalaunga kaise?',
    a: 'Aapko kuch nahi karna. Order WhatsApp pe aata hai, bas wahi dekhna hai. Menu ya price badalna ho toh humein message kar dijiye.',
  },
  {
    q: 'Website kitne din mein ready hogi?',
    a: 'Menu aur photos milne ke baad aam taur pe 3-5 din mein aapki website live ho jaati hai.',
  },
  {
    q: 'Monthly fee kis cheez ki hai?',
    a: 'Hosting, security, updates, menu changes, Google SEO aur support. Aapki website hamesha chalti rahe, yeh hamari zimmedari.',
  },
];

/* ---------------- Page ---------------- */

const FaqItem: React.FC<{ q: string; a: string }> = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-white rounded-2xl border border-amber-100 shadow-sm">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="w-full min-h-[56px] px-5 py-4 flex items-center justify-between gap-4 text-left font-heading font-bold text-lg text-dhaba-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-chilli rounded-2xl"
      >
        {q}
        <ChevronDown className={`w-5 h-5 shrink-0 text-chilli transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <p className="px-5 pb-5 text-dhaba-muted leading-relaxed">{a}</p>}
    </div>
  );
};

const ForOwnersPage: React.FC = () => {
  useEffect(() => {
    const prev = document.title;
    document.title = `${NKTECH.name}: Restaurant ki apni website, 0% commission`;
    window.scrollTo(0, 0);
    return () => {
      document.title = prev;
    };
  }, []);

  const waUrl = getNKtechWhatsAppUrl();

  return (
    <div className="min-h-screen bg-dhaba-bg text-dhaba-ink">
      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-dhaba-ink/95 backdrop-blur text-white border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              aria-label="Demo website pe wapas jao"
              className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-marigold"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <span className="font-heading font-extrabold text-xl tracking-tight">
              NK<span className="text-marigold">tech</span>
            </span>
          </div>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-chunky-gold min-h-[44px] px-4 flex items-center gap-2 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Baat karein</span>
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-dhaba-ink text-white">
        <div className="absolute inset-0 opacity-40" aria-hidden>
          <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-chilli blur-[120px]" />
          <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-marigold/60 blur-[140px]" />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 pt-14 pb-20 sm:pt-20 sm:pb-28 grid lg:grid-cols-[1.2fr_1fr] gap-12 items-center">
          <motion.div {...fadeUp}>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-semibold text-amber-100">
              <Sparkles className="w-3.5 h-3.5 text-marigold" /> Restaurant owners ke liye
            </span>
            <h1 className="mt-5 font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">
              Regular customers pe <span className="text-marigold">25% commission</span> dena band karo
            </h1>
            <p className="mt-5 text-lg text-amber-50/90 max-w-xl">
              Aapke restaurant ki apni ordering website. Order seedha aapke WhatsApp pe, aur har direct order pe{' '}
              <b className="text-white">0% commission</b>. Swiggy/Zomato bhi saath chalte rahenge.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-chunky-gold min-h-[52px] px-6 flex items-center justify-center gap-2 text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <MessageCircle className="w-5 h-5" /> Apni website banwao
              </a>
              <a
                href="#calculator"
                className="min-h-[52px] px-6 rounded-xl border-2 border-white/30 hover:bg-white/10 font-heading font-bold flex items-center justify-center gap-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-marigold"
              >
                <BadgeIndianRupee className="w-5 h-5" /> Apni bachat calculate karo
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-amber-100">
              {['3-5 din mein live', 'Custom design', 'Monthly support'].map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-marigold" /> {t}
                </span>
              ))}
            </div>
          </motion.div>
          <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.15 }} className="hidden lg:block">
            <PhoneMockup />
          </motion.div>
        </div>
      </section>

      {/* Calculator */}
      <section id="calculator" className="max-w-6xl mx-auto px-4 py-16 sm:py-24 scroll-mt-20">
        <motion.div {...fadeUp} className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl">Aap kitna bacha sakte hain?</h2>
          <p className="mt-3 text-dhaba-muted text-lg">Apne numbers daaliye aur dekhiye har mahine kitna paisa bach sakta hai.</p>
        </motion.div>
        <motion.div {...fadeUp}>
          <SavingsCalculator />
        </motion.div>
      </section>

      {/* How it works */}
      <section className="bg-white border-y border-amber-100">
        <div className="max-w-6xl mx-auto px-4 py-16 sm:py-24">
          <motion.h2 {...fadeUp} className="font-heading font-extrabold text-3xl sm:text-4xl text-center mb-12">
            Kaise kaam karta hai
          </motion.h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map((s, i) => (
              <motion.div
                key={s.title}
                {...fadeUp}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="relative rounded-3xl bg-dhaba-bg p-6 border border-amber-100"
              >
                <span className="absolute top-5 right-5 font-heading font-extrabold text-4xl text-amber-200">{i + 1}</span>
                <span className="w-12 h-12 rounded-2xl bg-chilli text-white flex items-center justify-center shadow-chunky">
                  <s.icon className="w-6 h-6" />
                </span>
                <h3 className="mt-5 font-heading font-bold text-xl">{s.title}</h3>
                <p className="mt-2 text-dhaba-muted">{s.text}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-14 lg:hidden">
            <p className="text-center font-heading font-bold text-xl mb-6">Order aapke phone pe aisa dikhega</p>
            <PhoneMockup />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 py-16 sm:py-24">
        <motion.div {...fadeUp} className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl">Aapko kya milega</h2>
          <p className="mt-3 text-dhaba-muted text-lg">
            Sirf website nahi: online business ka poora system.{' '}
            <Link to="/" className="text-chilli font-semibold underline">
              Demo dekhiye
            </Link>
            .
          </p>
        </motion.div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              {...fadeUp}
              transition={{ duration: 0.4, delay: (i % 4) * 0.06 }}
              className="rounded-2xl bg-white p-5 shadow-card border border-amber-50 hover:-translate-y-1 transition-transform"
            >
              <f.icon className="w-7 h-7 text-chilli" />
              <h3 className="mt-3 font-heading font-bold text-lg leading-tight">{f.title}</h3>
              <p className="mt-1 text-sm text-dhaba-muted">{f.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Comparison */}
      <section className="bg-dhaba-ink text-white">
        <div className="max-w-4xl mx-auto px-4 py-16 sm:py-24">
          <motion.h2 {...fadeUp} className="font-heading font-extrabold text-3xl sm:text-4xl text-center mb-10">
            Food apps vs <span className="text-marigold">aapki apni website</span>
          </motion.h2>
          <motion.div {...fadeUp} className="rounded-3xl overflow-hidden border border-white/15">
            <div className="grid grid-cols-[1.3fr_1fr_1fr] bg-white/10 font-heading font-bold text-sm sm:text-base">
              <div className="p-4" />
              <div className="p-4 text-center text-amber-100">Swiggy / Zomato</div>
              <div className="p-4 text-center text-marigold">Apni website</div>
            </div>
            {COMPARISON.map((row) => (
              <div key={row.label} className="grid grid-cols-[1.3fr_1fr_1fr] border-t border-white/10 text-sm sm:text-base">
                <div className="p-4 font-semibold">{row.label}</div>
                <div className="p-4 text-center text-amber-100/80 flex items-center justify-center gap-1.5">
                  <X className="w-4 h-4 text-chilli-bright shrink-0" />
                  <span>{row.aggregator}</span>
                </div>
                <div className="p-4 text-center font-semibold flex items-center justify-center gap-1.5 bg-white/5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{row.own}</span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Packages */}
      <section className="max-w-6xl mx-auto px-4 py-16 sm:py-24">
        <motion.div {...fadeUp} className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl">Packages</h2>
          <p className="mt-3 text-dhaba-muted text-lg">Ek baar setup, phir chhoti si monthly fee mein sab kuch hum sambhalenge.</p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {NKTECH.packages.map((p, i) => (
            <motion.div
              key={p.name}
              {...fadeUp}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className={`relative rounded-3xl p-7 flex flex-col ${
                p.highlighted
                  ? 'bg-chilli text-white shadow-2xl md:-translate-y-3 ring-4 ring-marigold'
                  : 'bg-white shadow-card border border-amber-100'
              }`}
            >
              {p.highlighted && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-marigold text-dhaba-ink px-4 py-1 text-xs font-extrabold font-heading">
                  SABSE POPULAR
                </span>
              )}
              <h3 className="font-heading font-extrabold text-2xl">{p.name}</h3>
              <p className={`text-sm ${p.highlighted ? 'text-amber-100' : 'text-dhaba-muted'}`}>{p.bestFor}</p>
              <p className="mt-5 font-heading font-extrabold text-4xl">{inr(p.setupPrice)}</p>
              <p className={`text-sm ${p.highlighted ? 'text-amber-100' : 'text-dhaba-muted'}`}>
                setup + {inr(p.monthlyPrice)}/mahina
              </p>
              <ul className="mt-6 space-y-2.5 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className={`w-5 h-5 shrink-0 mt-0.5 ${p.highlighted ? 'text-marigold' : 'text-turquoise'}`} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href={getNKtechWhatsAppUrl(`Namaste NKtech! Mujhe ${p.name} package ke baare mein jaanna hai.`)}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-7 min-h-[50px] px-5 flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 ${
                  p.highlighted ? 'btn-chunky-gold focus-visible:ring-white' : 'btn-chunky-red focus-visible:ring-marigold'
                }`}
              >
                <MessageCircle className="w-5 h-5" /> {p.name} chahiye
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white border-t border-amber-100">
        <div className="max-w-3xl mx-auto px-4 py-16 sm:py-24">
          <motion.h2 {...fadeUp} className="font-heading font-extrabold text-3xl sm:text-4xl text-center mb-10">
            Aksar pooche jaane wale sawaal
          </motion.h2>
          <div className="space-y-3">
            {FAQS.map((f) => (
              <FaqItem key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-chilli text-white">
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-marigold/40 blur-[120px]" aria-hidden />
        <div className="relative max-w-4xl mx-auto px-4 py-16 sm:py-20 text-center">
          <motion.h2 {...fadeUp} className="font-heading font-extrabold text-3xl sm:text-5xl leading-tight">
            Aapka restaurant bhi online, <span className="text-marigold">aapki shartoon pe</span>
          </motion.h2>
          <p className="mt-4 text-lg text-amber-50">10 minute ki baat. Hum aapke restaurant ka free demo bana ke dikhayenge.</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-chunky-gold min-h-[54px] px-7 flex items-center justify-center gap-2 text-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <MessageCircle className="w-5 h-5" /> WhatsApp pe baat karein
            </a>
            <a
              href={`tel:${NKTECH.phone.replace(/\s/g, '')}`}
              className="min-h-[54px] px-7 rounded-xl border-2 border-white/40 hover:bg-white/10 font-heading font-bold text-lg flex items-center justify-center gap-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-marigold"
            >
              <Phone className="w-5 h-5" /> Call karein
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-dhaba-ink text-amber-100 text-sm">
        <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-center">
          <span className="font-heading font-extrabold text-lg text-white">
            NK<span className="text-marigold">tech</span>
            <span className="ml-2 font-body font-normal text-sm text-amber-100">{NKTECH.tagline}</span>
          </span>
          <div className="flex items-center gap-4">
            {NKTECH.instagram && (
              <a href={NKTECH.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-marigold">
                Instagram
              </a>
            )}
            {NKTECH.email && (
              <a href={`mailto:${NKTECH.email}`} className="hover:text-marigold">
                {NKTECH.email}
              </a>
            )}
            <span>{NKTECH.phone}</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ForOwnersPage;
