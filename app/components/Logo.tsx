import { asset } from '../lib/site';

type LogoProps = {
  size?: number;
  className?: string;
  /** Kept for call-site compatibility; the app mark renders identically at every size. */
  detailed?: boolean;
  title?: string;
};

/**
 * Kaody app mark — the exact launcher artwork shipped in the APK
 * (`kaody_icon_foreground.png`), pixel-for-pixel, only trimmed of its
 * transparent margin. No redraw: same rust rounded square and cream "<K".
 */
export function Logo({ size = 36, className = '', title }: LogoProps) {
  return (
    <img
      src={asset('/images/kaody-icon.png')}
      width={size}
      height={size}
      alt={title ?? ''}
      aria-hidden={title ? undefined : true}
      draggable={false}
      decoding="async"
      className={className}
      style={{ width: size, height: size }}
    />
  );
}
