import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
const PROTECTED = ["/dashboard"];
const AUTH_ONLY = ["/login", "/signup"];
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("access_token")?.value;
  if (PROTECTED.some(r => pathname.startsWith(r)) && !token) {
    const url = new URL("/login", request.url);
    url.searchParams.set("from", pathname);
    return NextResponse.redirect(url);
  }
  if (AUTH_ONLY.some(r => pathname.startsWith(r)) && token) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }
  return NextResponse.next();
}
export const config = { matcher: ["/((?!api|_next|favicon.ico|.*\.png$).*)"] };
