import { eq } from "drizzle-orm";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { savedTrails, users } from "@/db/schema";
import { createTestDb } from "@/test/db";

// The database, and who is signed in
const state = vi.hoisted(() => ({ db: null, userId: null }));
vi.mock("@/db", () => ({
  get db() {
    return state.db;
  },
}));
vi.mock("server-only", () => ({}));
vi.mock("@/dal/auth", () => ({
  verifySession: async () => ({ userId: state.userId }),
}));

import { isSaved, listSavedSlugs, setSaved } from "./saved";

let maya;
let tom;
beforeEach(() => {
  state.db = createTestDb().db;
  const add = (name) =>
    state.db
      .insert(users)
      .values({ name, email: `${name}@example.com`, passwordHash: "x:y" })
      .returning()
      .get();
  maya = add("maya");
  tom = add("tom");
  state.userId = maya.id;
});

const rows = () => state.db.select().from(savedTrails).all();

describe("setSaved", () => {
  it("saves a trail for the signed in user", async () => {
    expect(await setSaved("alpine-lake", true)).toBe(true);
    expect(rows()).toMatchObject([{ userId: maya.id, slug: "alpine-lake" }]);
  });

  it("is idempotent: twice is the same as once", async () => {
    await setSaved("alpine-lake", true);
    await setSaved("alpine-lake", true);
    expect(rows()).toHaveLength(1);
    await setSaved("alpine-lake", false);
    await setSaved("alpine-lake", false);
    expect(rows()).toHaveLength(0);
  });

  it("ignores a slug that is not a trail", async () => {
    expect(await setSaved("not-a-trail", true)).toBe(false);
    expect(rows()).toHaveLength(0);
  });

  it("never touches the rows of another user", async () => {
    state.userId = tom.id;
    await setSaved("alpine-lake", true);
    state.userId = maya.id;
    await setSaved("alpine-lake", false);
    const theirs = eq(savedTrails.userId, tom.id);
    const left = state.db.select().from(savedTrails).where(theirs).all();
    expect(left).toHaveLength(1);
  });
});

describe("listSavedSlugs and isSaved", () => {
  it("lists only my trails", async () => {
    await setSaved("alpine-lake", true);
    await setSaved("cedar-falls", true);
    state.userId = tom.id;
    await setSaved("granite-peak", true);
    expect((await listSavedSlugs()).sort()).toEqual(["granite-peak"]);
    state.userId = maya.id;
    expect((await listSavedSlugs()).sort()).toEqual(["alpine-lake", "cedar-falls"]);
  });

  it("knows what I saved", async () => {
    await setSaved("alpine-lake", true);
    expect(await isSaved("alpine-lake")).toBe(true);
    expect(await isSaved("cedar-falls")).toBe(false);
  });
});
