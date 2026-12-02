/**
 * Protege las páginas que requieren sesión. Solo revisa que exista la cookie de
 * sesión; la validez real la confirma la API en cada llamada (y el proxy borra las
 * cookies si la sesión ya no sirve).
 */
import { NextRequest, NextResponse } from "next/server";
import { PROTECTED_PREFIXES, REFRESH_COOKIE } from "@/lib/api/config";
import { safeNext } from "@/lib/navigation";

const AUTH_PAGES = ["/login", "/register"];

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const hasSession = Boolean(request.cookies.get(REFRESH_COOKIE)?.value);

  if (AUTH_PAGES.includes(pathname)) {
    if (!hasSession) return NextResponse.next();
    const next = safeNext(request.nextUrl.searchParams.get("next"));
    return NextResponse.redirect(new URL(next, request.url));
  }

  const isProtected = PROTECTED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
  if (isProtected && !hasSession) {
    const login = new URL("/login", request.url);
    login.searchParams.set("next", pathname + search);
    return NextResponse.redirect(login);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/account/:path*", "/book/:path*", "/login", "/register"],
};
