import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

import {
  getConfiguredAdminOrigin,
  isAdminHostRequest,
  isLocalHostname,
  mapHostToSafeAdminRedirect,
  normalizeHostname,
} from "@/lib/domains";
import { getSupabasePublicConfig } from "@/lib/supabase/config";
import type { Database } from "@/types/database";

const ADMIN_LOGIN_PATH = "/admin/login";
const PUBLIC_ADMIN_PATHS = new Set([
  "/admin/login",
  "/admin/forgot-password",
  "/admin/reset-password",
]);
const PUBLIC_ADMIN_API_PATHS = new Set([
  "/api/admin/auth/login",
  "/api/admin/auth/forgot-password",
]);

function getPublicFacingLoginPath(isAdminHost: boolean): string {
  return isAdminHost ? "/login" : ADMIN_LOGIN_PATH;
}

function getPublicFacingDashboardPath(isAdminHost: boolean): string {
  return isAdminHost ? "/" : "/admin";
}

function buildLoginRedirectUrl(
  request: NextRequest,
  isAdminHost: boolean,
  error?: string,
) {
  const url = request.nextUrl.clone();
  url.pathname = getPublicFacingLoginPath(isAdminHost);
  url.search = "";
  if (error) {
    url.searchParams.set("error", error);
  }
  return url;
}

function withNoIndex(response: NextResponse): NextResponse {
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

function redirectWithCookies(url: URL, source: NextResponse): NextResponse {
  const redirectResponse = NextResponse.redirect(url);
  source.cookies.getAll().forEach((cookie) => {
    redirectResponse.cookies.set(cookie);
  });
  return withNoIndex(redirectResponse);
}

/**
 * Dual-domain & server-side security proxy for OM AYURVEDA HERBALS.
 *
 * - Supports `admin.omayurvedaherbals.xyz` as a dedicated Admin Portal host
 *   while keeping `/admin` directly usable on `localhost`.
 * - Enforces authenticated Supabase user + `profiles.role = 'admin'` before
 *   any protected admin page or API route executes.
 */
export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const hostHeader =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  const requestHostname = normalizeHostname(hostHeader);
  const adminHost = isAdminHostRequest(hostHeader);
  const configuredAdminOrigin = getConfiguredAdminOrigin();

  // Redirect `/admin/*` on the public production host to the dedicated admin
  // subdomain when configured, leaving localhost development untouched.
  if (
    !adminHost &&
    configuredAdminOrigin &&
    !isLocalHostname(requestHostname) &&
    pathname.startsWith("/admin")
  ) {
    return NextResponse.redirect(
      mapHostToSafeAdminRedirect(pathname, search, configuredAdminOrigin),
      308,
    );
  }

  const isAuthCallback = pathname.startsWith("/auth/callback");
  const isAdminApi = pathname.startsWith("/api/admin");

  let effectivePath = pathname;
  let requiresRewrite = false;

  if (adminHost && !isAuthCallback && !isAdminApi) {
    if (!pathname.startsWith("/admin")) {
      effectivePath = pathname === "/" ? "/admin" : `/admin${pathname}`;
      requiresRewrite = true;
    }
  }

  const isAdminRoute = effectivePath.startsWith("/admin");

  if (!isAdminRoute && !isAdminApi) {
    return NextResponse.next();
  }

  if (isAuthCallback) {
    return withNoIndex(NextResponse.next());
  }

  if (isAdminApi && PUBLIC_ADMIN_API_PATHS.has(pathname)) {
    return withNoIndex(NextResponse.next());
  }

  const config = getSupabasePublicConfig();

  if (!config) {
    if (isAdminApi) {
      return withNoIndex(
        NextResponse.json(
          { error: "Supabase authentication is not configured." },
          { status: 503 },
        ),
      );
    }

    if (PUBLIC_ADMIN_PATHS.has(effectivePath)) {
      if (!requiresRewrite) {
        return withNoIndex(NextResponse.next());
      }
      const targetUrl = request.nextUrl.clone();
      targetUrl.pathname = effectivePath;
      return withNoIndex(NextResponse.rewrite(targetUrl));
    }

    return withNoIndex(
      NextResponse.redirect(
        buildLoginRedirectUrl(request, adminHost, "not-configured"),
      ),
    );
  }

  const rewriteUrl = requiresRewrite
    ? (() => {
        const cloned = request.nextUrl.clone();
        cloned.pathname = effectivePath;
        return cloned;
      })()
    : null;

  let response = rewriteUrl
    ? NextResponse.rewrite(rewriteUrl, { request })
    : NextResponse.next({ request });

  const supabase = createServerClient<Database>(config.url, config.anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => {
          request.cookies.set(name, value);
        });
        response = rewriteUrl
          ? NextResponse.rewrite(rewriteUrl, { request })
          : NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => {
          response.cookies.set(name, value, options);
        });
      },
    },
  });

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (effectivePath === ADMIN_LOGIN_PATH) {
    if (!authError && user) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .maybeSingle();

      if (profile?.role === "admin") {
        return redirectWithCookies(
          new URL(getPublicFacingDashboardPath(adminHost), request.url),
          response,
        );
      }
    }

    return withNoIndex(response);
  }

  if (
    effectivePath === "/admin/forgot-password" ||
    effectivePath === "/admin/reset-password"
  ) {
    return withNoIndex(response);
  }

  if (authError || !user) {
    if (isAdminApi) {
      return withNoIndex(
        NextResponse.json(
          { error: "Authentication required." },
          { status: 401 },
        ),
      );
    }

    return redirectWithCookies(
      buildLoginRedirectUrl(request, adminHost, "session-expired"),
      response,
    );
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();

  if (profileError || profile?.role !== "admin") {
    if (isAdminApi) {
      return withNoIndex(
        NextResponse.json(
          { error: "Administrator privileges required." },
          { status: 403 },
        ),
      );
    }

    return redirectWithCookies(
      buildLoginRedirectUrl(request, adminHost, "forbidden"),
      response,
    );
  }

  return withNoIndex(response);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon\\.ico|icon\\.png|apple-icon\\.png|icon-48x48\\.png|icon-96x96\\.png|icon-192x192\\.png|apple-touch-icon\\.png|images/|robots\\.txt|sitemap\\.xml).*)",
  ],
};
