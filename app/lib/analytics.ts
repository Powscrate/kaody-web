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

/**
 * Aggregated APK download count for the hero badge: tracked clicks in
 * Supabase (via the `apk_download_count` RPC, which exposes only the total)
 * plus the pre-tracking baseline from site.config.ts. Returns `null` when the
 * RPC is unavailable so the hero can omit the badge instead of showing zero.
 */
export async function fetchDownloadCount(): Promise<number | null> {
  const { url, publishableKey } = siteConfig.supabase;
  if (!url || !publishableKey || typeof fetch !== 'function') return null;
  try {
    const response = await fetch(`${url}/rest/v1/rpc/apk_download_count`, {
      method: 'POST',
      headers: {
        apikey: publishableKey,
        Authorization: `Bearer ${publishableKey}`,
        'Content-Type': 'application/json',
      },
      body: '{}',
    });
    if (!response.ok) return null;
    const tracked = Number(await response.json());
    if (!Number.isFinite(tracked) || tracked < 0) return null;
    return Math.floor(tracked) + siteConfig.downloadCountBase;
  } catch {
    return null;
  }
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
