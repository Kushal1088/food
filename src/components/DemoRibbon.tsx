import React, { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AGENCY } from '../data/agency';

const KEY = 'agency-demo-ribbon-hidden';

export const DemoRibbon: React.FC = () => {
  const [hidden, setHidden] = useState(() => sessionStorage.getItem(KEY) === '1');
  if (hidden) return null;

  return (
    <div className="bg-dhaba-ink text-amber-50 text-xs sm:text-sm">
      <div className="max-w-6xl mx-auto px-4 py-2 flex items-center justify-center gap-3">
        <p className="text-center">
          Yeh <b className="text-marigold">{AGENCY.name}</b> ki demo website hai.{' '}
          <Link
            to="/for-owners"
            className="inline-flex items-center gap-1 font-bold underline underline-offset-2 hover:text-marigold focus:outline-none focus-visible:ring-2 focus-visible:ring-marigold rounded"
          >
            Apne restaurant ke liye chahiye? <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </p>
        <button
          type="button"
          aria-label="Band karo"
          onClick={() => {
            sessionStorage.setItem(KEY, '1');
            setHidden(true);
          }}
          className="shrink-0 w-7 h-7 rounded-md hover:bg-white/10 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-marigold"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
