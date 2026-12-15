import type { NextRequest } from "next/server";

import { getConfiguredAdminOrigin, getPublicSiteOrigin } from "@/lib/domains";

type RateBucket = {
  count: number;
  resetAt: number;
};

export type RateLimitOptions = {
  maxRequests: number;
  windowMs: number;
};

export type RateLimitResult = {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
};

/**
 * In-memory sliding/fixed-window rate limiter keyed by client IP/email.
 * Bounded size prevents unbounded heap growth in long-lived Node processes.
 */
export function createRateLimiter(maxBuckets = 5000) {
  const buckets = new Map<string, RateBucket>();

  function pruneExpired(now: number) {
    for (const [key, bucket] of buckets.entries()) {
      if (bucket.resetAt <= now) {
        buckets.delete(key);
      }
    }
  }

  return function checkLimit(
    key: string,
    { maxRequests, windowMs }: RateLimitOptions,
    now = Date.now(),
  ): RateLimitResult {
    if (buckets.size >= maxBuckets) {
      pruneExpired(now);
    }

    const existing = buckets.get(key);
    if (!existing || existing.resetAt <= now) {
      buckets.set(key, { count: 1, resetAt: now + windowMs });
      return {
        allowed: true,
        remaining: Math.max(0, maxRequests - 1),
        retryAfterSeconds: Math.ceil(windowMs / 1000),
      };
    }

    if (existing.count >= maxRequests) {
      return {
        allowed: false,
        remaining: 0,
        retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
      };
    }

    existing.count += 1;
    return {
      allowed: true,
      remaining: Math.max(0, maxRequests - existing.count),
      retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  };
}

export const rateLimit = createRateLimiter();

export function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  return realIp || "unknown";
}

/**
 * Verifies same-origin for mutating API routes to defend against CSRF.
 */
export function isTrustedOrigin(request: NextRequest): boolean {
  const originHeader = request.headers.get("origin");
  if (!originHeader) {
    // Same-origin non-browser or strict privacy header; verify sec-fetch-site if present.
    const fetchSite = request.headers.get("sec-fetch-site");
    return !fetchSite || fetchSite === "same-origin" || fetchSite === "none";
  }

  let originUrl: URL;
  try {
    originUrl = new URL(originHeader);
  } catch {
    return false;
  }

  const allowedOrigins = new Set<string>([request.nextUrl.origin]);
  allowedOrigins.add(getPublicSiteOrigin());
  const adminOrigin = getConfiguredAdminOrigin();
  if (adminOrigin) {
    allowedOrigins.add(adminOrigin);
  }

  if (allowedOrigins.has(originUrl.origin)) {
    return true;
  }

  // Also match forwarded host (behind reverse proxies / reverse tunnels).
  const forwardedHost = request.headers
    .get("x-forwarded-host")
    ?.split(",")[0]
    ?.trim()
    .toLowerCase();
  const host = (forwardedHost ?? request.headers.get("host") ?? "").toLowerCase();
  return Boolean(host && originUrl.host.toLowerCase() === host);
}

/**
 * Neutralizes spreadsheet formula injection in CSV downloads and escapes quotes.
 */
export function sanitizeCsvCell(value: unknown): string {
  const raw = value === null || value === undefined ? "" : String(value);
  const normalized = raw.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  const firstChar = normalized.trimStart().charAt(0);
  const safe =
    firstChar === "=" ||
    firstChar === "+" ||
    firstChar === "-" ||
    firstChar === "@" ||
    normalized.startsWith("\t")
      ? `'${normalized}`
      : normalized;

  return `"${safe.replace(/"/g, '""')}"`;
}

export function escapeLikePattern(term: string): string {
  return term.replace(/[\\%_]/g, "\\$&");
}

export function normalizeSafeNextPath(
  candidate: string | null | undefined,
  fallback = "/admin",
): string {
  if (!candidate) return fallback;
  const trimmed = candidate.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//")) {
    return fallback;
  }
  return trimmed;
}
