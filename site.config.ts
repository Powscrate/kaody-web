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

/** SHA-256 of the published APK — single source for the UI, security page and VirusTotal link. */
const APK_SHA256 = 'e33958969ec4e3e655180f4d20a928964e037eead1d2ef65584c9188443f30ab';

/** Release signing certificate SHA-256 (CN=Kaody, O=Powscrate, RSA 4096). */
const SIGNER_CERT_SHA256 = 'e52f26d47d23de17e92476aa1dab394a36bce812686b2a368923458ccd1a9820';

export const siteConfig = {
  name: 'Kaody',
  /** Used for absolute URLs in metadata, sitemap and JSON-LD. */
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || 'https://kaody.app').replace(/\/$/, ''),

  /** Public contact address for feedback and support (website only for now). */
  contactEmail: 'tantelygasikara@gmail.com',

  /**
   * Optional ways to support development. Shown on the site and mirrored in
   * the app's Support screen. Never required to use Kaody.
   */
  support: {
    mvola: {
      holder: 'Veronique',
      number: '+261 34 37 750 58',
    },
    bank: {
      holder: 'MAMPIONOTIAKO TANTELY ETIENNE',
      bank: 'BRED Madagasikara BP',
      branch: 'Toamasina — Avenue de l’Indépendance',
      iban: 'MG46 0000 8004 9005 0030 2537 629',
      account: '00008 00490 05003025376 29',
      bic: 'BFAVMGMGXXX',
      currency: 'MGA (ariary)',
    },
  },

  version: '1.0.0',
  releaseDate: '2026-12-08',

  /** Public path of the APK (relative to the site root, or a full URL). */
  downloadPath: '/downloads/kaody-1.0.0.apk',
  /** Shown next to the button, e.g. "~9 MB". */
  fileSize: '5.6 MB',
  /** Bytes — used by JSON-LD `fileSize`. */
  fileSizeBytes: 5_884_564,

  /**
   * SHA-256 of the published APK.
   * The zero string below is a PLACEHOLDER: the UI flags it as such so nobody
   * verifies against a fake hash. Replace it with the real digest to remove
   * the "placeholder" note automatically.
   */
  sha256: APK_SHA256,
  /** SHA-256 fingerprint of the APK signing certificate. */
  signerCertSha256: SIGNER_CERT_SHA256,
  /** Public VirusTotal report for the published APK. */
  virusTotalUrl: `https://www.virustotal.com/gui/file/${APK_SHA256}`,

  minAndroid: '8.0',
  arch: 'arm64',

  /**
   * Supabase project that stores one row per APK download click.
   * Both values are public by design (the key is a publishable client key):
   * RLS on `public.apk_downloads` allows INSERT only, so visitors can record
   * a click but can never read, change or delete rows. Setup SQL lives in
   * `supabase/apk_downloads.sql`.
   */
  supabase: {
    url: (process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://zznotveykpwgxxcswbfh.supabase.co').replace(/\/$/, ''),
    publishableKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_mPfC1wD3ss0GvzGFDUFWDw_GwjHHCeH',
  },

  /**
   * Downloads that happened before Supabase click tracking went live.
   * Estimated from Vercel Analytics (40 visitors / 61 page views) — added to
   * the real tracked clicks shown in the hero. Set to 0 to show raw counts.
   */
  downloadCountBase: 15,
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

/** Public path of the sidecar checksum file (`<apk>.sha256`), for `sha256sum -c`. */
export function getChecksumFileUrl(): string {
  return `${getDownloadUrl()}.sha256`;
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
