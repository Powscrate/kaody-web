import { track } from '@vercel/analytics';

/**
 * Counts an APK download as a custom event in Vercel Web Analytics.
 *
 * The analytics script is injected by Vercel in production; anywhere else
 * this is a no-op. It never blocks or alters the download link itself, and
 * it measures clicks (not completed downloads).
 */
export function trackDownload(source: string) {
  try {
    track('apk_download', { source });
  } catch {
    /* analytics must never break the download */
  }
}
