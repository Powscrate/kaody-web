import { useId } from 'react';

type LogoProps = {
  size?: number;
  className?: string;
  /** Slightly stronger highlights for large placements. */
  detailed?: boolean;
  title?: string;
};

/**
 * Kaody mark: an orange rounded square with a terminal prompt "<K".
 * Drawn as a component (not an image) so it stays razor sharp everywhere.
 */
export function Logo({ size = 36, className = '', detailed = false, title }: LogoProps) {
  // Unique gradient ids: the mark renders in the nav, hero, CTA and footer, and
  // duplicate ids break the gradient fill (and HTML validity).
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const bgId = `kaody-bg-${uid}`;
  const glossId = `kaody-gloss-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={title ? 'img' : 'presentation'}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <linearGradient id={bgId} x1="8" y1="4" x2="54" y2="62" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FF9A47" />
          <stop offset="0.5" stopColor="#FF7A1A" />
          <stop offset="1" stopColor="#E45A00" />
        </linearGradient>
        <linearGradient id={glossId} x1="32" y1="2" x2="32" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff" stopOpacity={detailed ? '0.3' : '0.22'} />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="64" height="64" rx="15" fill={`url(#${bgId})`} />
      <rect width="64" height="64" rx="15" fill={`url(#${glossId})`} />
      <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="14.4" stroke="#fff" strokeOpacity="0.2" strokeWidth="1.5" />

      {/* "<" chevron */}
      <path
        d="M20.6 22 11.8 31.6 20.6 41.2"
        stroke="#1A0B02"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* "K": stem, then arm + leg that start just right of it */}
      <path d="M28.6 20v23.4" stroke="#1A0B02" strokeWidth="4" strokeLinecap="round" />
      <path
        d="M45.4 21.6 33.8 31.7l12 10.2"
        stroke="#1A0B02"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
