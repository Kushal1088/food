import React from 'react';

interface VegMarkProps {
  isVeg: boolean;
  className?: string;
}

export const VegMark: React.FC<VegMarkProps> = ({ isVeg, className = '' }) => {
  return (
    <span
      className={`inline-flex items-center justify-center w-4 h-4 rounded-[3px] border-[1.5px] shrink-0 ${
        isVeg ? 'border-emerald-700 bg-white dark:bg-dhaba-darkCard' : 'border-chilli bg-white dark:bg-dhaba-darkCard'
      } ${className}`}
      title={isVeg ? 'Veg' : 'Non-Veg'}
      aria-label={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
    >
      {isVeg ? (
        <span className="w-2 h-2 rounded-full bg-emerald-700" />
      ) : (
        <span
          className="w-0 h-0 border-l-[4px] border-r-[4px] border-b-[7px] border-l-transparent border-r-transparent border-b-chilli"
          aria-hidden="true"
        />
      )}
    </span>
  );
};
