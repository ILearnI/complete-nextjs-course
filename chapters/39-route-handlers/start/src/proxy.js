import { NextResponse } from "next/server";
import { buildCsp, makeNonce } from "@/lib/csp";
import { cookieOptions, isOld, readToken, signToken, WEEK } from "@/lib/session-token";

// The pages that need a session
const PROTECTED = ["/account", "/admin"];
// The pages with a strict policy
const STRICT = ["/account", "/admin"];

export async function proxy(request) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("session")?.value;
  const payload = token ? await readToken(token) : null;

  const needsSession = PROTECTED.some((path) => pathname.startsWith(path));
  if (!payload && needsSession) {
    const login = new URL("/login", request.url);
    login.searchParams.set("next", pathname);
    return NextResponse.redirect(login);
  }
  if (payload && pathname === "/login") {
    return NextResponse.redirect(new URL("/account", request.url));
  }

  const strict = STRICT.some((path) => pathname.startsWith(path));
  const csp = strict ? buildCsp(makeNonce()) : null;
  const requestHeaders = new Headers(request.headers);
  if (csp) requestHeaders.set("Content-Security-Policy", csp);
  const response = NextResponse.next({ request: { headers: requestHeaders } });
  if (csp) response.headers.set("Content-Security-Policy", csp);
  if (payload && isOld(payload)) {
    const expires = new Date(Date.now() + WEEK);
    const renewed = await signToken(payload.userId, { expires });
    response.cookies.set("session", renewed, cookieOptions(expires));
  }
  return response;
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
