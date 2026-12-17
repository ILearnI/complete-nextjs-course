import { describe, expect, it } from "vitest";
import { safeNext } from "./safe-next";

describe("safeNext", () => {
  it("keeps a path of our own site", () => {
    expect(safeNext("/saved")).toBe("/saved");
    expect(safeNext("/trails/alpine-lake")).toBe("/trails/alpine-lake");
  });

  it("refuses the address of another site", () => {
    expect(safeNext("//evil.example")).toBe("/account");
    expect(safeNext("https://evil.example")).toBe("/account");
  });

  it("falls back to the account page", () => {
    expect(safeNext(undefined)).toBe("/account");
    expect(safeNext("")).toBe("/account");
  });
});
