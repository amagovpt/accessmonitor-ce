const WEBSITE_PROTOCOLS = new Set(['http:', 'https:']);

// Only http/https pages. Without the `tabs` permission Chrome hides the url of
// internal pages (chrome://, etc.), so undefined also means "not a website".
export function isWebsiteUrl(url: string | undefined | null): boolean {
  if (!url) return false;
  try {
    const { protocol, hostname, pathname } = new URL(url);
    if (!WEBSITE_PROTOCOLS.has(protocol)) return false;
    // Chrome doesn't let extensions run scripts on the Web Store
    if (hostname === 'chromewebstore.google.com') return false;
    if (hostname === 'chrome.google.com' && pathname.startsWith('/webstore')) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}
