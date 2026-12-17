// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createTestDb } from "@/test/db";
import { makeRequest } from "@/test/request";
import { signBody } from "@/lib/webhook";

const state = vi.hoisted(() => ({ db: null }));
vi.mock("@/db", () => ({
  get db() {
    return state.db;
  },
}));
vi.mock("server-only", () => ({}));

import { createReview, listReviews } from "@/dal/reviews";
import { POST } from "./route";

const SECRET = "test-webhook-secret";

// A delivery, signed like the service signs it
function deliver(event, { secret = SECRET, id } = {}) {
  const body = JSON.stringify(event);
  const headers = { "x-signature": signBody(secret, body) };
  if (id) headers["x-delivery-id"] = id;
  return POST(makeRequest("/api/webhooks/content", { method: "POST", body, headers }));
}

let reviewId;
beforeEach(async () => {
  state.db = createTestDb().db;
  vi.stubEnv("WEBHOOK_SECRET", SECRET);
  const review = {
    slug: "alpine-lake",
    rating: 5,
    text: "Good trail, go early.",
    client: "mobile",
  };
  ({ id: reviewId } = await createReview(review));
});
afterEach(() => vi.unstubAllEnvs());

describe("a flagged review", () => {
  it("is removed by a good delivery", async () => {
    const response = await deliver({ type: "review.flagged", reviewId }, { id: "d1" });
    expect(await response.json()).toEqual({ received: true, removed: true });
    expect(await listReviews("alpine-lake")).toHaveLength(0);
  });

  it("is kept when the signature is wrong", async () => {
    const event = { type: "review.flagged", reviewId };
    const response = await deliver(event, { secret: "other" });
    expect(response.status).toBe(401);
    expect(await listReviews("alpine-lake")).toHaveLength(1);
  });

  it("answers duplicate for a replayed delivery id", async () => {
    await deliver({ type: "review.flagged", reviewId }, { id: "d1" });
    const again = await deliver({ type: "review.flagged", reviewId }, { id: "d1" });
    expect(await again.json()).toEqual({ duplicate: true });
  });
});

describe("other deliveries", () => {
  it("ignores an unknown event, with a 200", async () => {
    const response = await deliver({ type: "trail.created" });
    expect(response.status).toBe(200);
    expect((await response.json()).ignored).toBe("trail.created");
  });

  it("answers 401 for everybody when no secret is set", async () => {
    vi.stubEnv("WEBHOOK_SECRET", "");
    const response = await deliver({ type: "review.flagged", reviewId }, { secret: "" });
    expect(response.status).toBe(401);
  });
});
