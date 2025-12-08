import { updateSession } from "@/lib/supabase/middleware";
import { NextResponse, type NextRequest } from "next/server";

const publicPaths = ["/", "/login", "/signup", "/forgot-password", "/auth/callback", "/api/webhooks"];
const authPaths = ["/login", "/signup", "/forgot-password"];

export async function middleware(request: NextRequest) {
  const response = await updateSession(request);
  const { pathname } = request.nextUrl;

  // Check if the path is public
  const isPublicPath = publicPaths.some(
    (path) => pathname === path || pathname.startsWith("/api/webhooks")
  );

  // Check if the path is an auth page (login/signup)
  const isAuthPath = authPaths.some((path) => pathname === path);

  // Get user from cookies
  const supabaseResponse = response;
  const sessionCookie = request.cookies.get("sb-access-token")?.value ||
    request.cookies.getAll().find(c => c.name.includes("-auth-token"))?.value;

  const hasSession = !!sessionCookie;

  // Redirect authenticated users away from auth pages
  if (isAuthPath && hasSession) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // Redirect unauthenticated users to login for protected routes
  if (!isPublicPath && !hasSession && pathname.startsWith("/dashboard")) {
    const redirectUrl = new URL("/login", request.url);
    redirectUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(redirectUrl);
  }

  return supabaseResponse;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
