// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { hashKey } from "@/lib/api-keys";
import { createTestDb } from "@/test/db";
import { makeRequest, paramsOf } from "@/test/request";
import { shapeOf } from "@/test/shape";

// The real handlers, on a test database
const state = vi.hoisted(() => ({ db: null }));
vi.mock("@/db", () => ({
  get db() {
    return state.db;
  },
}));
vi.mock("server-only", () => ({}));

import {
  GET as getReviews,
  OPTIONS,
  POST as postReview,
} from "./trails/[slug]/reviews/route";
import { GET as getOne } from "./trails/[slug]/route";
import { GET as getList } from "./trails/route";

const MOBILE = "mobile-key";
const PARTNER = "partner-key";
const ORIGIN = "https://partner.example";

beforeEach(() => {
  state.db = createTestDb().db;
  globalThis.apiCalls?.clear();
  vi.stubEnv("API_KEYS", `mobile:${hashKey(MOBILE)}:60,partner:${hashKey(PARTNER)}:2`);
  vi.stubEnv("ALLOWED_ORIGINS", ORIGIN);
});
afterEach(() => vi.unstubAllEnvs());

// A request with a key, and more headers
const ask = (path, key = MOBILE, init = {}) => {
  const headers = { ...(key ? { "x-api-key": key } : {}), ...init.headers };
  return makeRequest(path, { ...init, headers });
};
const json = (response) => response.json();

// What a trail looks like, in types
const TRAIL = {
  km: "number",
  level: "string",
  name: "string",
  region: "string",
  slug: "string",
};

describe("the list", () => {
  it("has the shape that clients rely on", async () => {
    const response = await getList(ask("/api/v1/trails"));
    expect(response.status).toBe(200);
    expect(shapeOf(await json(response))).toEqual({
      data: [TRAIL],
      meta: { limit: "number", page: "number", pages: "number", total: "number" },
    });
  });

  it("filters, and pages", async () => {
    const response = await getList(ask("/api/v1/trails?region=coast&level=Easy&limit=2"));
    const { data, meta } = await json(response);
    expect(meta.total).toBe(5);
    expect(data).toHaveLength(2);
    expect(data.every((trail) => trail.region === "coast")).toBe(true);
  });

  it("answers 400 with a code for a wrong filter", async () => {
    const response = await getList(ask("/api/v1/trails?region=moon"));
    expect(response.status).toBe(400);
    expect((await json(response)).error.code).toBe("invalid_region");
  });
});

describe("the detail", () => {
  it("wraps one trail in data, and says 404 with a code", async () => {
    const params = paramsOf({ slug: "alpine-lake" });
    const found = await getOne(ask("/api/v1/trails/alpine-lake"), params);
    expect(shapeOf(await json(found))).toEqual({
      data: TRAIL,
    });
    const missing = await getOne(ask("/api/v1/trails/x"), paramsOf({ slug: "x" }));
    expect(missing.status).toBe(404);
    expect((await json(missing)).error.code).toBe("not_found");
  });
});

describe("the key, the limit, and the cache", () => {
  it("answers 401 with a code when the key is wrong", async () => {
    const response = await getList(ask("/api/v1/trails", "wrong"));
    expect(response.status).toBe(401);
    expect((await json(response)).error.code).toBe("invalid_key");
  });

  it("stops a client over its limit, with a delay", async () => {
    await getList(ask("/api/v1/trails", PARTNER));
    await getList(ask("/api/v1/trails", PARTNER));
    const third = await getList(ask("/api/v1/trails", PARTNER));
    expect(third.status).toBe(429);
    expect(third.headers.get("retry-after")).toMatch(/^\d+$/);
    expect(third.headers.get("x-ratelimit-remaining")).toBe("0");
    expect((await getList(ask("/api/v1/trails", MOBILE))).status).toBe(200);
  });

  it("is private, with an etag that gives a 304", async () => {
    const first = await getList(ask("/api/v1/trails"));
    expect(first.headers.get("cache-control")).toBe("private, max-age=60");
    const headers = { "if-none-match": first.headers.get("etag") };
    const again = await getList(ask("/api/v1/trails", MOBILE, { headers }));
    expect(again.status).toBe(304);
  });
});

describe("the reviews", () => {
  const params = paramsOf({ slug: "alpine-lake" });
  const path = "/api/v1/trails/alpine-lake/reviews";
  const post = (body, key = MOBILE) =>
    postReview(ask(path, key, { method: "POST", body }), params);
  const good = { rating: 5, text: "Wonderful views, bring water." };

  it("writes a review, and lists it with its client", async () => {
    const created = await post(good);
    expect(created.status).toBe(201);
    expect(shapeOf(await json(created))).toEqual({ data: { id: "number" } });
    const { data } = await json(await getReviews(ask(path), params));
    expect(data).toMatchObject([{ rating: 5, client: "mobile" }]);
  });

  it("answers 401 with no valid key, and 404 for an unknown trail", async () => {
    expect((await post(good, "wrong")).status).toBe(401);
    const init = { method: "POST", body: good };
    const request = ask("/api/v1/trails/x/reviews", MOBILE, init);
    const lost = await postReview(request, paramsOf({ slug: "x" }));
    expect(lost.status).toBe(404);
  });

  it("answers 400 for a broken body, and for invalid fields", async () => {
    expect((await json(await post("not json"))).error.code).toBe("invalid_json");
    const { error } = await json(await post({ rating: 9, text: "x" }));
    expect(error.code).toBe("invalid_body");
    expect(Object.keys(error.fields).sort()).toEqual(["rating", "text"]);
  });
});

describe("CORS", () => {
  const from = (origin) => ({ headers: { origin } });

  it("gives the permission to the allowed origin only", async () => {
    const allowed = await getList(ask("/api/v1/trails", MOBILE, from(ORIGIN)));
    expect(allowed.headers.get("access-control-allow-origin")).toBe(ORIGIN);
    const evil = from("https://evil.example");
    const stranger = await getList(ask("/api/v1/trails", MOBILE, evil));
    expect(stranger.headers.get("access-control-allow-origin")).toBeNull();
  });

  it("answers a preflight with 204, and the methods", async () => {
    const init = { method: "OPTIONS", ...from(ORIGIN) };
    const request = ask("/api/v1/trails/x/reviews", null, init);
    const response = OPTIONS(request);
    expect(response.status).toBe(204);
    const methods = response.headers.get("access-control-allow-methods");
    expect(methods).toBe("GET, POST, OPTIONS");
  });
});
