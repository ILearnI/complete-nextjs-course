import { findClient } from "@/lib/api-keys";
import { corsHeaders } from "@/lib/cors";
import { rateLimit } from "@/lib/rate-limit";

// A success: json, version, CORS headers
export function apiJson(request, body, status = 200, extra = {}) {
  const headers = { ...corsHeaders(request), "X-API-Version": "1", ...extra };
  return Response.json(body, { status, headers });
}

// An error, always in the same shape
export function apiError(request, status, code, message, extra = {}) {
  return apiJson(request, { error: { code, message } }, status, extra);
}

// The answer to a CORS preflight
export function preflight(request) {
  return new Response(null, { status: 204, headers: corsHeaders(request) });
}

// The gate: the key, then the limit of its client
export function requireClient(request) {
  const client = findClient(request);
  if (!client) {
    const message = "A valid API key is required";
    return { response: apiError(request, 401, "invalid_key", message) };
  }
  const rate = rateLimit(`api:${client.name}`, { limit: client.limit, windowMs: 60_000 });
  const headers = {
    "X-RateLimit-Limit": String(client.limit),
    "X-RateLimit-Remaining": String(rate.remaining),
  };
  if (!rate.ok) {
    const message = `Too many requests. Try again in ${rate.retryAfter} seconds`;
    const extra = { ...headers, "Retry-After": String(rate.retryAfter) };
    return { response: apiError(request, 429, "rate_limited", message, extra) };
  }
  return { client: client.name, headers };
}
