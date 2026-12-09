import React from 'react';
import { Link } from 'react-router-dom';
import { AGENCY } from '../data/agency';
import { RESTAURANT_INFO } from '../data/restaurant';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-chilli text-white border-t-4 border-marigold py-8 px-4">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div>
          <h2 className="font-heading font-extrabold text-2xl">{RESTAURANT_INFO.name}</h2>
          <p className="text-sm text-amber-100">{RESTAURANT_INFO.tagline}</p>
        </div>

        <div className="text-sm text-amber-50 space-y-1">
          <p className="font-semibold">Dine-in · Takeaway · Home delivery</p>
          <p className="text-xs text-amber-200">Rozana: 11:00 AM – 11:30 PM</p>
        </div>

        <div className="text-xs text-amber-100">
          <Link
            to="/menu"
            className="underline hover:text-marigold font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-marigold rounded"
          >
            QR Table Menu
          </Link>
        </div>
      </div>
      <p className="max-w-6xl mx-auto mt-6 pt-4 border-t border-white/20 text-center text-xs text-amber-100">
        Designed &amp; developed by <span className="font-bold text-marigold">{AGENCY.name}</span>
        {' · '}
        <Link
          to="/for-owners"
          className="underline hover:text-marigold font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-marigold rounded"
        >
          Apne restaurant ke liye aisi website banwao
        </Link>
      </p>
    </footer>
  );
};
