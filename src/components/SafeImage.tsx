import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  label?: string;
  loading?: 'lazy' | 'eager';
}

export function SafeImage({
  src,
  alt,
  className = '',
  label,
  loading = 'eager',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-[#191C22] text-[#9CA3AF] ${className}`}
      >
        <ImageIcon className="h-7 w-7 text-[#E5383B]" aria-hidden="true" />
        <span className="px-4 text-center text-xs font-medium text-[#9CA3AF]">
          {label ?? alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#191C22] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover"
      />
    </div>
  );
}
