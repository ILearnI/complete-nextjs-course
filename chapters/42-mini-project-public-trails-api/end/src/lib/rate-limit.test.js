import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { rateLimit } from "./rate-limit";

beforeEach(() => globalThis.apiCalls?.clear());
afterEach(() => vi.useRealTimers());

const options = { limit: 2, windowMs: 60_000 };

describe("rateLimit", () => {
  it("allows calls up to the limit, and counts what remains", () => {
    expect(rateLimit("a", options)).toMatchObject({ ok: true, remaining: 1 });
    expect(rateLimit("a", options)).toMatchObject({ ok: true, remaining: 0 });
  });

  it("refuses the next call, with a delay", () => {
    rateLimit("a", options);
    rateLimit("a", options);
    const third = rateLimit("a", options);
    expect(third.ok).toBe(false);
    expect(third.retryAfter).toBeGreaterThan(0);
  });

  it("counts each key on its own, and forgets after the window", () => {
    vi.useFakeTimers();
    rateLimit("a", options);
    rateLimit("a", options);
    expect(rateLimit("b", options).ok).toBe(true);
    vi.setSystemTime(Date.now() + 61_000);
    expect(rateLimit("a", options).ok).toBe(true);
  });
});
