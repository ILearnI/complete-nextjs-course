import { NextResponse } from "next/server";

// The versioned api needs a key: refuse early
export function proxy(request) {
  const hasKey = request.headers.get("x-api-key");
  // The description of the api is public
  const isDocs = request.nextUrl.pathname === "/api/v1/openapi.json";
  // A CORS preflight never carries a key
  if (hasKey || isDocs || request.method === "OPTIONS") {
    return NextResponse.next();
  }
  const error = { code: "invalid_key", message: "A valid API key is required" };
  const headers = { "WWW-Authenticate": "ApiKey" };
  return NextResponse.json({ error }, { status: 401, headers });
}

export const config = {
  matcher: ["/api/v1/:path*"],
};
