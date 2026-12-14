import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

import { getSupabasePublicConfig } from "@/lib/supabase/config";
import type { Database } from "@/types/database";

const LOGIN_PATH = "/admin/login";

/**
 * Server-side gate for every admin URL. Next.js 16 calls this convention
 * "Proxy"; it fulfils the same role as middleware and runs before render.
 *
 * 1. Refreshes the Supabase auth cookie.
 * 2. Requires an authenticated user.
 * 3. Requires `profiles.role = 'admin'` in the database.
 *
 * Protected layouts repeat the authorization check, so hiding an admin link
 * is never the only defence.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!pathname.startsWith("/admin")) {
    return NextResponse.next();
  }

  const config = getSupabasePublicConfig();

  if (!config) {
    if (pathname === LOGIN_PATH) {
      return NextResponse.next();
    }

    return redirectToLogin(request, "not-configured");
  }

  let response = NextResponse.next({ request });

  const supabase = createServerClient<Database>(config.url, config.anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => {
          request.cookies.set(name, value);
        });
        response = NextResponse.next({ request });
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

  if (pathname === LOGIN_PATH) {
    if (!authError && user) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .maybeSingle();

      if (profile?.role === "admin") {
        return redirectWithCookies(
          new URL("/admin", request.url),
          response,
        );
      }
    }

    return response;
  }

  if (authError || !user) {
    return redirectWithCookies(
      createLoginUrl(request, "session-expired"),
      response,
    );
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();

  if (profileError || profile?.role !== "admin") {
    return redirectWithCookies(
      createLoginUrl(request, "forbidden"),
      response,
    );
  }

  return response;
}

function createLoginUrl(request: NextRequest, error: string) {
  const url = request.nextUrl.clone();
  url.pathname = LOGIN_PATH;
  url.search = "";
  url.searchParams.set("error", error);
  return url;
}

function redirectToLogin(request: NextRequest, error: string) {
  return NextResponse.redirect(createLoginUrl(request, error));
}

function redirectWithCookies(url: URL, source: NextResponse) {
  const redirectResponse = NextResponse.redirect(url);
  source.cookies.getAll().forEach((cookie) => {
    redirectResponse.cookies.set(cookie);
  });
  return redirectResponse;
}

export const config = {
  matcher: ["/admin/:path*"],
};
