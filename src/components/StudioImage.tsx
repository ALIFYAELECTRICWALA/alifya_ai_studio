import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface StudioImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function StudioImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fetchPriority,
}: StudioImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-surface-container text-on-surface-variant p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="w-6 h-6 text-outline" aria-hidden="true" />
        <span className="text-xs font-medium text-on-surface-variant max-w-[22ch]">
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
      decoding="async"
      fetchPriority={fetchPriority}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
