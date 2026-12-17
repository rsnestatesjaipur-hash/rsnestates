
import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);

  const code = requestUrl.searchParams.get("code");
  const authError = requestUrl.searchParams.get("error");

  const requestedNext = requestUrl.searchParams.get("next");

  // Allow only known internal destinations.
  const nextPath =
    requestedNext === "/portal/dashboard" ||
    requestedNext === "/portal/reset-password"
      ? requestedNext
      : "/portal/dashboard";

  if (authError || !code) {
    const loginUrl = new URL("/portal/login", request.url);
    loginUrl.searchParams.set("error", "google_sign_in_failed");

    return NextResponse.redirect(loginUrl);
  }

  const response = NextResponse.redirect(
    new URL(nextPath, request.url)
  );

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookies) {
          cookies.forEach(({ name, value, options }) => {
            response.cookies.set(name, value, options);
          });
        },
      },
    }
  );

  const { error } = await supabase.auth.exchangeCodeForSession(code);

  if (error) {
    const loginUrl = new URL("/portal/login", request.url);
    loginUrl.searchParams.set("error", "google_sign_in_failed");

    return NextResponse.redirect(loginUrl);
  }

  return response;
}
