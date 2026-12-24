import { track } from '@vercel/analytics';
import { siteConfig } from '../../site.config';

/**
 * Counts an APK download click in two places, without ever blocking the link:
 *
 *  1. Vercel Web Analytics custom event (`apk_download` + `source`) for the
 *     dashboard's charts.
 *  2. Supabase (`public.apk_downloads`): one row per click, owned by us. The
 *     publishable key can only INSERT thanks to RLS, so counts cannot be read
 *     or tampered with from the browser.
 *
 * Both are click counters, not proof that a download finished. Failures
 * (offline, blocked request, missing table) are ignored silently.
 */
export function trackDownload(source: string) {
  try {
    track('apk_download', { source });
  } catch {
    /* analytics must never break the download */
  }
  logClickInSupabase(source);
}

function logClickInSupabase(source: string) {
  const { url, publishableKey } = siteConfig.supabase;
  if (!url || !publishableKey || typeof fetch !== 'function') return;
  try {
    void fetch(`${url}/rest/v1/apk_downloads`, {
      method: 'POST',
      headers: {
        apikey: publishableKey,
        Authorization: `Bearer ${publishableKey}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        source: source.slice(0, 40),
        version: siteConfig.version,
      }),
      // Survive the navigation/download that the click triggers.
      keepalive: true,
    }).catch(() => {});
  } catch {
    /* analytics must never break the download */
  }
}
