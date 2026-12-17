import { NextResponse } from "next/server";
import { readToken } from "@/lib/session-token";

// The pages that need a session
const PROTECTED = ["/account", "/saved"];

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
  if (payload && ["/login", "/signup"].includes(pathname)) {
    return NextResponse.redirect(new URL("/account", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
