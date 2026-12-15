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
  const uid = useId();
  const frameGradId = `${uid}-frame`;
  const facetGradId = `${uid}-facet`;
  const ringGradId = `${uid}-ring`;

  const isLarge = size === 'lg';
  const primaryText = lightSurface ? 'text-[#111318]' : 'text-white';
  const subText = lightSurface ? 'text-[#6251E8]' : 'text-[#A89CFF]';

  return (
    <span className={`inline-flex items-center gap-3.5 whitespace-nowrap shrink-0 ${className}`}>
      {/* Architectural Trade Crest: Precision Octagon + Global Meridian + Faceted M Monogram */}
      <svg
        viewBox="0 0 56 56"
        className={`${isLarge ? 'h-12 w-12' : 'h-10 w-10'} shrink-0`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={frameGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={lightSurface ? '#151821' : '#181B28'} />
            <stop offset="100%" stopColor={lightSurface ? '#25293A' : '#0E1017'} />
          </linearGradient>
          <linearGradient id={ringGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9D8FFF" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#6251E8" />
          </linearGradient>
          <linearGradient id={facetGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#B8AEFF" />
            <stop offset="100%" stopColor="#6251E8" />
          </linearGradient>
        </defs>

        {/* Chamfered Octagonal Crest Shield */}
        <polygon
          points="16,3 40,3 53,16 53,40 40,53 16,53 3,40 3,16"
          fill={`url(#${frameGradId})`}
          stroke={`url(#${ringGradId})`}
          strokeWidth="1.5"
        />

        {/* Inner Fine Hairline Frame */}
        <polygon
          points="17.8,6.5 38.2,6.5 49.5,17.8 49.5,38.2 38.2,49.5 17.8,49.5 6.5,38.2 6.5,17.8"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity="0.1"
          strokeWidth="0.8"
        />

        {/* Global Trade Meridian Orbit */}
        <ellipse
          cx="28"
          cy="29.5"
          rx="16.5"
          ry="7.5"
          fill="none"
          stroke={`url(#${facetGradId})`}
          strokeOpacity="0.55"
          strokeWidth="1.25"
          transform="rotate(-14 28 29.5)"
        />

        {/* Secondary Facet Shadow Ribbon of the 'M' */}
        <polygon
          points="39.5,16.5 43,16.5 43,39.5 38.2,39.5 38.2,23.5 28,33.2 28,27.5"
          fill={`url(#${facetGradId})`}
        />

        {/* Primary Sharp Crisp Architectural 'M' */}
        <polygon
          points="13,39.5 13,16.5 17.5,16.5 28,27.2 38.5,16.5 43,16.5 38.5,21.4 28,32.2 17.8,21.8 17.8,39.5"
          fill="#FFFFFF"
        />

        {/* Precision Corridor Base Bar */}
        <rect
          x="13"
          y="42"
          width="30"
          height="1.8"
          rx="0.9"
          fill={`url(#${facetGradId})`}
        />
      </svg>

      {/* Executive Stacked Brand Wordmark */}
      <span className="flex flex-col justify-center text-left">
        <span
          className={`font-display font-bold uppercase leading-none tracking-[0.14em] ${
            isLarge ? 'text-[18px]' : 'text-[15.5px]'
          } ${primaryText}`}
        >
          Mahazna
        </span>
        <span
          className={`mt-1.5 font-sans font-semibold uppercase leading-none tracking-[0.31em] ${
            isLarge ? 'text-[9.5px]' : 'text-[8.5px]'
          } ${subText}`}
        >
          International
        </span>
      </span>
    </span>
  );
}
