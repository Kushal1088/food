import React from 'react';

interface SectionDividerProps {
  topColor?: string;
  bottomColor?: string;
  accentColor?: string;
}

export const SectionDivider: React.FC<SectionDividerProps> = ({
  topColor = '#c8102e',
  bottomColor = '#fffaf3',
  accentColor = '#f5b301',
}) => {
  return (
    <div
      className="w-full overflow-hidden leading-none select-none"
      style={{ backgroundColor: bottomColor }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1200 28"
        preserveAspectRatio="none"
        className="w-full h-5 sm:h-7 block"
      >
        <defs>
          <pattern
            id="truck-art-zigzag"
            width="40"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <polygon points="0,0 40,0 20,24" fill={topColor} />
            <polygon points="0,0 20,24 0,24" fill="transparent" />
            <polyline
              points="0,0 20,24 40,0"
              fill="none"
              stroke={accentColor}
              strokeWidth="3"
            />
          </pattern>
        </defs>
        <rect width="1200" height="28" fill="url(#truck-art-zigzag)" />
      </svg>
    </div>
  );
};
