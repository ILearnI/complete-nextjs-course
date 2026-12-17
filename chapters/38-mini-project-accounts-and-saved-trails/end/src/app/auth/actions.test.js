import { beforeEach, describe, expect, it, vi } from "vitest";
import { users } from "@/db/schema";
import { hashPassword } from "@/lib/password";
import { createTestDb } from "@/test/db";
import { formData } from "@/test/form";

// The database, and the session module
const state = vi.hoisted(() => ({ db: null }));
vi.mock("@/db", () => ({
  get db() {
    return state.db;
  },
}));
vi.mock("server-only", () => ({}));
vi.mock("@/lib/session", () => ({
  createSession: vi.fn(),
  deleteSession: vi.fn(),
}));
vi.mock("next/navigation", () => ({
  redirect: (url) => {
    throw new Error(`redirect ${url}`);
  },
}));

import { createSession } from "@/lib/session";
import { login, signUp } from "./actions";

beforeEach(() => {
  state.db = createTestDb().db;
  vi.mocked(createSession).mockClear();
  // A new count of attempts, for each test
  globalThis.rateLimitAttempts?.clear();
});

const allUsers = () => state.db.select().from(users).all();
const valid = { name: "Maya", email: "Maya@Example.com", password: "Trail-Pass-42" };

describe("signUp", () => {
  it("creates the user, with a hash, a session, and a redirect", async () => {
    await expect(signUp({}, formData(valid))).rejects.toThrow("redirect /account");
    const [user] = allUsers();
    expect(user.email).toBe("maya@example.com");
    expect(user.passwordHash).not.toContain("Trail-Pass-42");
    expect(createSession).toHaveBeenCalledWith(user.id);
  });

  it("refuses an email that is taken", async () => {
    await expect(signUp({}, formData(valid))).rejects.toThrow("redirect");
    const result = await signUp({}, formData({ ...valid, name: "Other" }));
    expect(result.errors.email).toMatch(/already registered/);
    expect(allUsers()).toHaveLength(1);
  });

  it("answers with the errors, and keeps the values", async () => {
    const input = formData({ name: "M", email: "nope", password: "short" });
    const result = await signUp({}, input);
    expect(Object.keys(result.errors).sort()).toEqual(["email", "name", "password"]);
    expect(allUsers()).toHaveLength(0);
    expect(createSession).not.toHaveBeenCalled();
  });
});

describe("login", () => {
  beforeEach(async () => {
    const passwordHash = await hashPassword("Trail-Pass-42");
    const row = { name: "Maya", email: "maya@example.com", passwordHash };
    state.db.insert(users).values(row).run();
  });

  const attempt = (fields) => login({}, formData(fields));
  const right = { email: "maya@example.com", password: "Trail-Pass-42" };

  it("signs in, and goes to the page that was asked for", async () => {
    await expect(attempt({ ...right, next: "/saved" })).rejects.toThrow("redirect /saved");
    expect(createSession).toHaveBeenCalledTimes(1);
  });

  it("does not follow the address of another site", async () => {
    const evil = attempt({ ...right, next: "//evil.example" });
    await expect(evil).rejects.toThrow("redirect /account");
  });

  it("gives one message for a wrong password and an unknown email", async () => {
    const wrong = await attempt({ ...right, password: "nope" });
    const unknown = await attempt({ email: "nobody@example.com", password: "nope" });
    expect(wrong.error).toBe("Wrong email or password");
    expect(unknown.error).toBe(wrong.error);
    expect(createSession).not.toHaveBeenCalled();
  });

  it("stops after five attempts, even for the right password", async () => {
    for (let i = 0; i < 5; i += 1) await attempt({ ...right, password: "nope" });
    const sixth = await attempt(right);
    expect(sixth.error).toMatch(/Too many attempts/);
    expect(createSession).not.toHaveBeenCalled();
  });
});
