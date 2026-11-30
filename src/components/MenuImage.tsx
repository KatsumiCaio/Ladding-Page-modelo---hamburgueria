import { useState } from 'react';
import { Flame } from 'lucide-react';

interface MenuImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function MenuImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
}: MenuImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  if (hasError || !src) {
    return (
      <div
        className="w-full h-full bg-gradient-to-br from-amber-900/25 via-zinc-900 to-zinc-950 border border-zinc-800/70 flex flex-col items-center justify-center text-center p-6"
        role="img"
        aria-label={alt}
      >
        <Flame className="w-10 h-10 text-brand-amber/80 mb-3" />
        <span className="text-xs font-semibold text-zinc-300">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden">
      {isLoading && (
        <div className="absolute inset-0 bg-zinc-800/80 animate-pulse flex items-center justify-center">
          <Flame className="w-6 h-6 text-zinc-600 animate-bounce" />
        </div>
      )}
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        className={`${className} transition-opacity duration-300 ${
          isLoading ? 'opacity-0' : 'opacity-100'
        }`}
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setIsLoading(false);
          setHasError(true);
        }}
      />
    </div>
  );
}
