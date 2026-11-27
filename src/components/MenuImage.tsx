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
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      className={className}
      onError={() => setHasError(true)}
    />
  );
}
