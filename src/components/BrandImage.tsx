import { useState } from 'react';
import { Shirt } from 'lucide-react';

interface BrandImageProps {
  src: string;
  alt: string;
  className?: string;
  positionClass?: string;
}

export function BrandImage({
  src,
  alt,
  className = '',
  positionClass = 'object-center',
}: BrandImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-off-white via-surface-container to-surface-container-high text-secondary-ink p-4 text-center ${className}`}
      >
        <Shirt className="w-6 h-6 opacity-60" strokeWidth={1.5} />
        <span className="text-xs font-medium tracking-wide max-w-[140px] truncate">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover ${positionClass} ${className}`}
    />
  );
}
