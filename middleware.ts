import { NextRequest, NextResponse } from "next/server";
import { verifyJwtForMiddleware } from "@/lib/auth";

const PUBLIC_PATHS = ["/", "/login", "/signup", "/setup"];
const AUTH_PAGES = ["/login", "/signup", "/setup"];
const ADMIN_ONLY_PAGES = ["/payroll", "/users", "/settings"];
const ADMIN_ONLY_API = ["/api/payroll", "/api/users", "/api/settings"];

export function middleware(request: NextRequest) {
  const token = request.cookies.get("attendance_session");
  const pathname = request.nextUrl.pathname;

  if (pathname.startsWith("/api/auth")) {
    return NextResponse.next();
  }

  const isPublic = PUBLIC_PATHS.some((p) =>
    p === "/" ? pathname === "/" : pathname === p || pathname.startsWith(p + "/")
  );
  const isAuthPage = AUTH_PAGES.some((p) => pathname === p || pathname.startsWith(p + "/"));
  const session = token ? verifyJwtForMiddleware(token.value) : null;

  // Not logged in and trying to access protected page
  if (!session && !isPublic) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Logged in and on auth pages (login/signup) → go to dashboard
  if (session && isAuthPage) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // Role-based restrictions for managers
  if (session && session.role === "manager") {
    const blockedPage = ADMIN_ONLY_PAGES.some((p) => pathname === p || pathname.startsWith(p + "/"));
    const blockedApi = ADMIN_ONLY_API.some((p) => pathname === p || pathname.startsWith(p + "/"));

    if (blockedPage) {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
    if (blockedApi) {
      return NextResponse.json({ error: "Admin access required" }, { status: 403 });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|manifest.json|sw\\.js|icons).*)"],
};
