import { useState } from 'react';
import { Layers } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  darkSurface?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = 'h-full w-full object-cover',
  fallbackTitle,
  darkSurface = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center ${
          darkSurface
            ? 'bg-gradient-to-br from-[#141416] via-[#1C1C20] to-[#0B0B0C] text-zinc-300'
            : 'bg-gradient-to-br from-zinc-100 via-zinc-200 to-zinc-100 text-zinc-700'
        }`}
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#FF5500]/30 bg-[#FF5500]/10 text-[#FF5500]">
          <Layers className="h-5 w-5" aria-hidden="true" />
        </div>
        <span className="max-w-[22ch] text-sm font-semibold tracking-tight">
          {fallbackTitle ?? alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
