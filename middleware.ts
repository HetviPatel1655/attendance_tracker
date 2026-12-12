import { NextRequest, NextResponse } from "next/server";
import { verifyJwtForMiddleware } from "@/lib/auth";

const PUBLIC_PATHS = ["/login", "/setup"];
const ADMIN_ONLY_PAGES = ["/payroll", "/users", "/settings"];
const ADMIN_ONLY_API = ["/api/payroll", "/api/users", "/api/settings"];

export function middleware(request: NextRequest) {
  const token = request.cookies.get("attendance_session");
  const pathname = request.nextUrl.pathname;

  if (pathname.startsWith("/api/auth")) {
    return NextResponse.next();
  }

  const isPublic = PUBLIC_PATHS.some((p) => pathname === p || pathname.startsWith(p + "/"));
  const session = token ? verifyJwtForMiddleware(token.value) : null;

  if (!session && !isPublic) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (session && isPublic) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  if (session && session.role === "manager") {
    const blockedPage = ADMIN_ONLY_PAGES.some((p) => pathname === p || pathname.startsWith(p + "/"));
    const blockedApi = ADMIN_ONLY_API.some((p) => pathname === p || pathname.startsWith(p + "/"));

    if (blockedPage) {
      return NextResponse.redirect(new URL("/", request.url));
    }
    if (blockedApi) {
      return NextResponse.json({ error: "Admin access required" }, { status: 403 });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|manifest.json|icons).*)"],
};
