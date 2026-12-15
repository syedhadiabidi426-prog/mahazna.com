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
  const strokeColor = lightSurface ? '#0A0B0D' : '#FFFFFF';
  const primaryText = lightSurface ? 'text-[#0A0B0D]' : 'text-white';
  const subText = lightSurface ? 'text-[#6B7280]' : 'text-[#9CA3AF]';

  return (
    <span className={`inline-flex items-center gap-3.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        viewBox="0 0 48 48"
        className={`${isLarge ? 'h-12 w-12' : 'h-10 w-10'} shrink-0`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={lightSurface ? '#0A0B0D' : '#FFFFFF'} stopOpacity="0.35" />
            <stop offset="50%" stopColor="#E5383B" stopOpacity="0.65" />
            <stop offset="100%" stopColor={lightSurface ? '#0A0B0D' : '#FFFFFF'} stopOpacity="0.18" />
          </linearGradient>
        </defs>

        {/* Architectural chamfered crest */}
        <polygon
          points="10,2 38,2 46,10 46,38 38,46 10,46 2,38 2,10"
          fill={lightSurface ? '#F8F9FA' : '#121418'}
          stroke={`url(#${gradId})`}
          strokeWidth="1.5"
        />

        {/* Dual-corridor sculpted M monogram */}
        <path
          d="M12.5 33V15.5L24 27L35.5 15.5V33"
          fill="none"
          stroke={strokeColor}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Precision inner chevron & crimson meridian line */}
        <path
          d="M18 19L24 25L30 19"
          fill="none"
          stroke="#E5383B"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="15"
          y1="36.5"
          x2="33"
          y2="36.5"
          stroke="#E5383B"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>

      <span className="flex flex-col justify-center text-left">
        <span
          className={`font-display font-extrabold uppercase leading-none tracking-[0.14em] ${
            isLarge ? 'text-[20px]' : 'text-[17px]'
          } ${primaryText}`}
        >
          Mahazna
        </span>
        <span
          className={`mt-1.5 font-sans font-semibold uppercase leading-none tracking-[0.34em] ${
            isLarge ? 'text-[10.5px]' : 'text-[9.5px]'
          } ${subText}`}
        >
          International
        </span>
      </span>
    </span>
  );
}
