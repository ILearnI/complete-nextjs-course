import { createHash } from "node:crypto";
import { corsHeaders } from "@/lib/cors";

// JSON with an ETag: 304 if already held
export function cachedJson(request, body, extra = {}) {
  const text = JSON.stringify(body);
  const etag = `"${createHash("sha1").update(text).digest("base64url")}"`;
  const headers = {
    ...corsHeaders(request),
    "X-API-Version": "1",
    ETag: etag,
    // Per client: a shared cache must not keep it
    "Cache-Control": "private, max-age=60",
    ...extra,
  };
  if (request.headers.get("if-none-match") === etag) {
    return new Response(null, { status: 304, headers });
  }
  headers["Content-Type"] = "application/json";
  return new Response(text, { headers });
}
