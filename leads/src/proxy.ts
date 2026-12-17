import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, authSecret, verifySession } from "@/lib/session";

/** Everything except the login page needs the session cookie. */
export async function proxy(request: NextRequest) {
  const secret = authSecret();
  const ok = secret && (await verifySession(request.cookies.get(SESSION_COOKIE)?.value, secret));
  if (ok) return NextResponse.next();
  const url = new URL("/login", request.url);
  const next = request.nextUrl.pathname + request.nextUrl.search;
  if (next !== "/") url.searchParams.set("next", next);
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!login|_next/static|_next/image|favicon.ico|icon.svg|robots.txt).*)"],
};
