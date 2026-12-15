import { useId } from 'react';

interface BrandMarkProps {
  lightSurface?: boolean;
  size?: 'md' | 'lg';
  className?: string;
}

export function BrandMark({
  lightSurface = false,
  size = 'md',
  className = '',
}: BrandMarkProps) {
  const gradId = useId();
  const isLarge = size === 'lg';
  const primaryText = lightSurface ? 'text-[#111318]' : 'text-white';
  const subText = lightSurface ? 'text-[#646873]' : 'text-white/65';

  return (
    <span className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        viewBox="0 0 48 48"
        className={`${isLarge ? 'h-11 w-11' : 'h-9 w-9'} shrink-0`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6251E8" />
            <stop offset="100%" stopColor="#9D8FFF" />
          </linearGradient>
        </defs>

        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="12"
          fill={lightSurface ? '#111318' : `url(#${gradId})`}
        />
        <path
          d="M13 32V16l11 11 11-11v16"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="17"
          y1="35.5"
          x2="31"
          y2="35.5"
          stroke="#FFFFFF"
          strokeOpacity="0.6"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      <span className="flex flex-col justify-center text-left">
        <span
          className={`font-display font-bold leading-none tracking-tight ${
            isLarge ? 'text-[19px]' : 'text-[16px]'
          } ${primaryText}`}
        >
          Mahazna
        </span>
        <span
          className={`mt-1 font-sans font-semibold uppercase leading-none tracking-[0.26em] ${
            isLarge ? 'text-[10px]' : 'text-[9px]'
          } ${subText}`}
        >
          International
        </span>
      </span>
    </span>
  );
}
