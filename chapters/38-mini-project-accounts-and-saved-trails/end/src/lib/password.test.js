import { describe, expect, it } from "vitest";
import { hashPassword, verifyPassword } from "./password";

describe("passwords", () => {
  it("stores a salt and a key, never the password", async () => {
    const stored = await hashPassword("Trail-Pass-42");
    const [salt, key] = stored.split(":");
    expect(salt).toMatch(/^[0-9a-f]{32}$/);
    expect(key).toMatch(/^[0-9a-f]{128}$/);
    expect(stored).not.toContain("Trail-Pass-42");
  });

  it("gives a different hash each time", async () => {
    const first = await hashPassword("Trail-Pass-42");
    const second = await hashPassword("Trail-Pass-42");
    expect(first).not.toBe(second);
  });

  it("accepts the right password, and refuses a wrong one", async () => {
    const stored = await hashPassword("Trail-Pass-42");
    expect(await verifyPassword("Trail-Pass-42", stored)).toBe(true);
    expect(await verifyPassword("trail-pass-42", stored)).toBe(false);
  });
});
