/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  Kaody — single source of truth for the download.
 *  Update version, file, size and checksum here; the whole site follows.
 *
 *  To publish a release:
 *   1. Drop the APK in `public/downloads/` (served directly by this site).
 *   2. Bump `version`, `fileSize`, `releaseDate`.
 *   3. Paste the real `sha256` (output of `sha256sum kaody-1.0.0.apk`).
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const siteConfig = {
  name: 'Kaody',
  /** Used for absolute URLs in metadata, sitemap and JSON-LD. */
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || 'https://kaody.app').replace(/\/$/, ''),

  /** Public contact address for feedback and support (website only for now). */
  contactEmail: 'tantelygasikara@gmail.com',

  version: '1.0.0',
  releaseDate: '2026-12-08',

  /** Public path of the APK (relative to the site root, or a full URL). */
  downloadPath: '/downloads/kaody-1.0.0.apk',
  /** Shown next to the button, e.g. "~9 MB". */
  fileSize: '5.6 MB',
  /** Bytes — used by JSON-LD `fileSize`. */
  fileSizeBytes: 5_875_468,

  /**
   * SHA-256 of the published APK.
   * The zero string below is a PLACEHOLDER: the UI flags it as such so nobody
   * verifies against a fake hash. Replace it with the real digest to remove
   * the "placeholder" note automatically.
   */
  sha256: 'ae592f49a73948a9786c3c2d9dcc1e883be3774b68df0d97804b4e7fe0724131',

  minAndroid: '8.0',
  arch: 'arm64',
} as const;

const PLACEHOLDER_SHA = /^0+$/;

export const isPlaceholderChecksum = PLACEHOLDER_SHA.test(siteConfig.sha256);

/** APK file name, e.g. "kaody-1.0.0.apk". */
export const apkFileName = siteConfig.downloadPath.split('/').pop() || `kaody-${siteConfig.version}.apk`;

/**
 * Public path of the APK, including the deploy base path when the site is
 * hosted under a sub-path (GitHub Pages project sites).
 *
 * This must be a *runtime* lookup: on the client `process.env` is not rewritten
 * by Next, so inlining it at module scope would bake in `undefined`.
 */
export function getDownloadUrl(): string {
  if (siteConfig.downloadPath.startsWith('http')) return siteConfig.downloadPath;
  const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
  return `${base}${siteConfig.downloadPath}`;
}

/** Convenience alias for server components / metadata. */
export const downloadUrl = getDownloadUrl();

/**
 * Absolute URL (used by JSON-LD and structured data).
 * `siteUrl` already includes the deploy sub-path when hosted on GitHub Pages,
 * so only the base path still missing from `siteUrl` is added.
 */
export function getAbsoluteDownloadUrl(): string {
  const url = getDownloadUrl();
  if (url.startsWith('http')) return url;
  const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
  const prefix = base && !siteConfig.siteUrl.endsWith(base) ? base : '';
  return `${siteConfig.siteUrl}${prefix}${siteConfig.downloadPath}`;
}
