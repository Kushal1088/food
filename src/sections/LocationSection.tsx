import React from 'react';
import { Clock, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';
import { getOpenStatus } from '../utils/hours';
import { getWhatsAppChatUrl } from '../utils/whatsapp';

export const LocationSection: React.FC = () => {
  const { today } = getOpenStatus();

  return (
    <section id="pata" className="py-12 px-4 max-w-6xl mx-auto" aria-labelledby="location-heading">
      <div className="mb-6">
        <span className="text-xs font-bold uppercase tracking-wider text-chilli dark:text-marigold">
          Aaiye Kabhi Dhabe Pe
        </span>
        <h2 id="location-heading" className="font-heading font-extrabold text-2xl sm:text-3xl">
          Pata aur Timings
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Map */}
        <div className="lg:col-span-6 rounded-2xl overflow-hidden border-2 border-amber-200 dark:border-[#3e2922] shadow-card min-h-[280px] bg-amber-100 dark:bg-[#33221c]">
          <iframe
            title="Pandey Dhaba Location Map"
            src={RESTAURANT_INFO.googleMapsEmbedUrl}
            className="w-full h-full min-h-[280px] border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* Details & Hours */}
        <div className="lg:col-span-6 p-5 sm:p-6 rounded-2xl bg-white dark:bg-dhaba-darkCard border border-amber-200 dark:border-[#3e2922] shadow-card flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-chilli dark:text-marigold shrink-0 mt-0.5" />
              <div>
                <h3 className="font-heading font-bold text-lg">Address</h3>
                <p className="text-sm sm:text-base text-dhaba-muted dark:text-[#cbb5aa]">
                  {RESTAURANT_INFO.address}
                </p>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-5 h-5 text-chilli dark:text-marigold" />
                <h3 className="font-heading font-bold text-lg">Khulne ka samay</h3>
              </div>
              <div className="divide-y divide-amber-100 dark:divide-[#3e2922] text-sm">
                {RESTAURANT_INFO.openingHours.map((row) => {
                  const isToday = row.day === today;
                  return (
                    <div
                      key={row.day}
                      className={`py-1.5 px-2 rounded-lg flex justify-between ${
                        isToday
                          ? 'bg-marigold/20 font-bold text-dhaba-ink dark:text-marigold-light'
                          : 'text-dhaba-muted dark:text-[#cbb5aa]'
                      }`}
                    >
                      <span>
                        {row.day} {isToday && '(Aaj)'}
                      </span>
                      <span>{row.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
            <a
              href={RESTAURANT_INFO.googleMapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-3 btn-chunky-gold text-sm inline-flex items-center justify-center gap-1.5"
            >
              <Navigation className="w-4 h-4" />
              Directions
            </a>
            <a
              href={getWhatsAppChatUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-heading font-bold text-sm inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
            <a
              href={`tel:${RESTAURANT_INFO.phone.replace(/\s+/g, '')}`}
              className="min-h-[44px] px-3 rounded-xl bg-turquoise hover:bg-turquoise-dark text-white font-heading font-bold text-sm inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <Phone className="w-4 h-4" />
              Call karo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
