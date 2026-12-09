import React from 'react';

export const HeroScene: React.FC = () => {
  return (
    <div
      className="relative w-full max-w-md mx-auto select-none"
      aria-label="Pandey Dhaba illustration: clay tandoor, charpai with thali, kulhad chai and festive lights"
      role="img"
    >
      <svg
        viewBox="0 0 420 340"
        className="w-full h-auto drop-shadow-2xl"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="tandoorGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffdd55" stopOpacity="0.85" />
            <stop offset="60%" stopColor="#f57c00" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#c8102e" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="clayGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#d96b38" />
            <stop offset="100%" stopColor="#8e3518" />
          </linearGradient>
        </defs>

        {/* String lights & festive bunting */}
        <path
          d="M 10 26 Q 110 52 210 26 T 410 26"
          fill="none"
          stroke="#24140e"
          strokeWidth="2.5"
        />
        {/* Bunting triangles */}
        <polygon points="35,31 55,34 45,54" fill="#f5b301" />
        <polygon points="75,37 95,38 85,58" fill="#0b8a82" />
        <polygon points="115,39 135,38 125,58" fill="#ffffff" />
        <polygon points="155,36 175,34 165,54" fill="#f5b301" />
        <polygon points="245,20 265,17 255,37" fill="#0b8a82" />
        <polygon points="285,16 305,15 295,35" fill="#f5b301" />
        <polygon points="325,16 345,18 335,38" fill="#ffffff" />
        <polygon points="365,20 385,23 375,43" fill="#0b8a82" />

        {/* Glowing string light bulbs */}
        {[25, 65, 105, 145, 185, 225, 265, 305, 345, 385].map((x, idx) => (
          <g key={x}>
            <circle
              cx={x}
              cy={idx % 2 === 0 ? 32 : 24}
              r="7"
              fill="#ffe066"
              opacity="0.35"
            />
            <circle
              cx={x}
              cy={idx % 2 === 0 ? 32 : 24}
              r="3.5"
              fill={idx % 3 === 0 ? '#fff6cc' : '#ffd147'}
            />
          </g>
        ))}

        {/* Warm ground shadow */}
        <ellipse cx="210" cy="306" rx="180" ry="18" fill="#6d0818" opacity="0.55" />

        {/* Clay Tandoor (left) */}
        <g transform="translate(26, 128)">
          <circle cx="72" cy="40" r="64" fill="url(#tandoorGlow)" />
          {/* Tandoor body */}
          <path
            d="M 24 165 L 34 60 Q 72 48 110 60 L 120 165 Z"
            fill="url(#clayGrad)"
            stroke="#5c1f0c"
            strokeWidth="3"
          />
          {/* Decorative truck-art band on tandoor */}
          <path
            d="M 30 112 Q 72 120 114 112"
            fill="none"
            stroke="#f5b301"
            strokeWidth="4"
            strokeDasharray="8 6"
          />
          <path
            d="M 28 128 Q 72 136 116 128"
            fill="none"
            stroke="#0b8a82"
            strokeWidth="4"
          />
          {/* Tandoor rim */}
          <ellipse
            cx="72"
            cy="58"
            rx="38"
            ry="11"
            fill="#4a1808"
            stroke="#f5b301"
            strokeWidth="3"
          />
          {/* Glowing charcoal inside */}
          <ellipse cx="72" cy="58" rx="28" ry="7" fill="#ff5722" />
          {/* Animated Flames */}
          <g className="animate-flame">
            <path
              d="M 55 58 Q 62 32 72 48 Q 78 24 88 58 Z"
              fill="#ff9800"
            />
            <path
              d="M 62 58 Q 68 38 74 50 Q 80 35 84 58 Z"
              fill="#ffeb3b"
            />
          </g>
          {/* Skewers with tikka */}
          <line x1="48" y1="70" x2="96" y2="10" stroke="#e2e8f0" strokeWidth="2.5" />
          <rect x="70" y="34" width="10" height="10" rx="2" fill="#d94e1f" transform="rotate(-35 75 39)" />
          <rect x="78" y="24" width="10" height="10" rx="2" fill="#f5b301" transform="rotate(-35 83 29)" />

          <line x1="94" y1="68" x2="54" y2="8" stroke="#e2e8f0" strokeWidth="2.5" />
          <rect x="64" y="28" width="10" height="10" rx="2" fill="#d94e1f" transform="rotate(35 69 33)" />
        </g>

        {/* Charpai with Thali & Kulhad Chai (right) */}
        <g transform="translate(172, 168)">
          {/* Charpai wooden legs */}
          <rect x="18" y="82" width="10" height="52" rx="3" fill="#6b3410" />
          <rect x="192" y="82" width="10" height="52" rx="3" fill="#6b3410" />
          <rect x="38" y="68" width="8" height="44" rx="3" fill="#4f250a" />
          <rect x="174" y="68" width="8" height="44" rx="3" fill="#4f250a" />

          {/* Charpai frame & woven top */}
          <polygon
            points="10,78 40,56 208,56 218,78"
            fill="#d9a05b"
            stroke="#7c3f12"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          {/* Woven pattern */}
          <line x1="36" y1="67" x2="202" y2="67" stroke="#b57b38" strokeWidth="2" strokeDasharray="6 5" />
          <line x1="58" y1="57" x2="40" y2="77" stroke="#b57b38" strokeWidth="1.5" />
          <line x1="98" y1="57" x2="80" y2="77" stroke="#b57b38" strokeWidth="1.5" />
          <line x1="138" y1="57" x2="120" y2="77" stroke="#b57b38" strokeWidth="1.5" />
          <line x1="178" y1="57" x2="160" y2="77" stroke="#b57b38" strokeWidth="1.5" />

          {/* Steel Thali on Charpai */}
          <ellipse cx="102" cy="60" rx="46" ry="16" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2.5" />
          <ellipse cx="102" cy="60" rx="40" ry="12" fill="#f8fafc" />
          {/* Katori bowls inside thali */}
          <circle cx="80" cy="57" r="8" fill="#d97706" stroke="#cbd5e1" strokeWidth="1.5" />
          <circle cx="102" cy="54" r="8" fill="#c8102e" stroke="#cbd5e1" strokeWidth="1.5" />
          <circle cx="124" cy="57" r="8" fill="#15803d" stroke="#cbd5e1" strokeWidth="1.5" />
          {/* Butter Naan */}
          <ellipse cx="102" cy="66" rx="16" ry="6" fill="#fde68a" stroke="#d97706" strokeWidth="1" />

          {/* Kulhad Chai */}
          <g transform="translate(162, 34)">
            {/* Steam */}
            <path
              d="M 8 -4 Q 4 -12 10 -20"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2.2"
              strokeLinecap="round"
              className="animate-steam-1"
            />
            <path
              d="M 15 -2 Q 19 -11 14 -21"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2"
              strokeLinecap="round"
              className="animate-steam-2"
            />
            <path
              d="M 21 -5 Q 25 -13 20 -20"
              fill="none"
              stroke="#ffffff"
              strokeWidth="1.8"
              strokeLinecap="round"
              className="animate-steam-3"
            />
            {/* Kulhad cup */}
            <path
              d="M 4 4 L 24 4 L 21 28 Q 14 31 7 28 Z"
              fill="#c86432"
              stroke="#7c2d12"
              strokeWidth="2"
            />
            <ellipse cx="14" cy="4" rx="10" ry="3" fill="#d97706" />
          </g>
        </g>
      </svg>
    </div>
  );
};
