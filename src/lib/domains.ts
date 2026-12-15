/**
 * Dual-domain configuration helpers for customer site vs. admin portal:
 *   - Customer storefront: www.omayurvedaherbals.com
 *   - Admin portal:        admin.omayurvedaherbals.com
 *
 * Host routing remains Edge/Node-safe and falls back smoothly to `/admin` on
 * localhost during local development.
 */

const DEFAULT_SITE_URL = "https://www.omayurvedaherbals.com";
const DEFAULT_ADMIN_HOSTNAME = "admin.omayurvedaherbals.com";

export function parseUrlOrigin(raw?: string | null): string | null {
  if (!raw?.trim()) return null;
  try {
    return new URL(raw.trim()).origin;
  } catch {
    return null;
  }
}

export function normalizeHostname(hostHeader?: string | null): string | null {
  if (!hostHeader?.trim()) return null;
  const first = hostHeader.split(",")[0]?.trim().toLowerCase() ?? "";
  if (!first) return null;
  // Strip IPv6 brackets or port suffix.
  if (first.startsWith("[")) {
    const endBracket = first.indexOf("]");
    return endBracket > 0 ? first.slice(0, endBracket + 1) : first;
  }
  return first.split(":")[0] ?? null;
}

export function isLocalHostname(hostname: string | null): boolean {
  if (!hostname) return true;
  return (
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname === "::1" ||
    hostname === "[::1]" ||
    hostname.endsWith(".localhost")
  );
}

export function getPublicSiteOrigin(): string {
  return (
    parseUrlOrigin(process.env.NEXT_PUBLIC_SITE_URL) ?? DEFAULT_SITE_URL
  );
}

export function getConfiguredAdminOrigin(): string | null {
  const fromUrl = parseUrlOrigin(process.env.NEXT_PUBLIC_ADMIN_URL);
  if (fromUrl) return fromUrl;

  const host = process.env.ADMIN_HOSTNAME?.trim().toLowerCase();
  if (host) {
    return host.startsWith("http") ? parseUrlOrigin(host) : `https://${host}`;
  }

  return null;
}

export function getAdminHostname(): string {
  const configuredOrigin = getConfiguredAdminOrigin();
  if (configuredOrigin) {
    try {
      return new URL(configuredOrigin).hostname.toLowerCase();
    } catch {
      // fall through
    }
  }
  return DEFAULT_ADMIN_HOSTNAME;
}

export function isAdminHostRequest(hostHeader?: string | null): boolean {
  const hostname = normalizeHostname(hostHeader);
  if (!hostname) return false;
  const configuredAdminHost = getAdminHostname();
  return (
    hostname === configuredAdminHost ||
    hostname === "admin.localhost" ||
    hostname.startsWith("admin.")
  );
}

export function mapHostToSafeAdminRedirect(
  pathname: string,
  search: string,
  adminOrigin: string,
): string {
  const subPath = pathname.replace(/^\/admin(?=\/|$)/, "") || "/";
  const base = adminOrigin.replace(/\/$/, "");
  return `${base}${subPath}${search}`;
}
