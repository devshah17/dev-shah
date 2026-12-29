const FALLBACK_SITE_URL = "https://dev-shah-lime.vercel.app";

/**
 * Resolves a validated canonical site URL from NEXT_PUBLIC_SITE_URL.
 * Falls back safely when unset or malformed so metadata/sitemap builds never crash.
 */
export function getPublicSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return FALLBACK_SITE_URL;

  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return FALLBACK_SITE_URL;
    }
    return parsed.origin;
  } catch {
    return FALLBACK_SITE_URL;
  }
}
