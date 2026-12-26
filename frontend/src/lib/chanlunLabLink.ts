/** Only accept a configured private HTTPS lab origin and a six-digit stock code. */
export function chanlunLabLink(configuredUrl: string | undefined, symbol: string, ownerMode: boolean): string | null {
  if (!ownerMode || !configuredUrl?.trim() || !/^\d{6}$/.test(symbol)) return null;
  try {
    const base = new URL(configuredUrl.trim());
    if (base.protocol !== 'https:' || !base.hostname.endsWith('.chatgpt.site') || base.username || base.password || base.port || base.pathname !== '/' || base.search || base.hash) return null;
    base.searchParams.set('symbol', symbol);
    return base.toString();
  } catch {
    return null;
  }
}
