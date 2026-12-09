import React, { useState } from 'react';
import { Utensils } from 'lucide-react';

interface FoodImageProps {
  src: string;
  alt: string;
  className?: string;
}

export const FoodImage: React.FC<FoodImageProps> = ({ src, alt, className = '' }) => {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-amber-100/80 dark:bg-[#33221c] text-chilli dark:text-marigold ${className}`}
        role="img"
        aria-label={alt}
      >
        <Utensils className="w-7 h-7 opacity-70" />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-amber-100/70 dark:bg-[#33221c] ${className}`}>
      {!loaded && (
        <div
          className="absolute inset-0 animate-pulse bg-gradient-to-r from-amber-100 via-amber-50 to-amber-100 dark:from-[#33221c] dark:via-[#3e2a23] dark:to-[#33221c]"
          aria-hidden="true"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
        className={`w-full h-full object-cover transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};
