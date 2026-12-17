// Calls per key. In memory: one server only
const calls = (globalThis.apiCalls ??= new Map());

// Allow `limit` calls in each `windowMs`
export function rateLimit(key, { limit, windowMs }) {
  const now = Date.now();
  const recent = (calls.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    const wait = Math.ceil((recent[0] + windowMs - now) / 1000);
    return { ok: false, retryAfter: wait, remaining: 0 };
  }
  calls.set(key, [...recent, now]);
  return { ok: true, retryAfter: 0, remaining: limit - recent.length - 1 };
}
