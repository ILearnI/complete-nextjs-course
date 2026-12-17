import { afterEach, describe, expect, it, vi } from "vitest";
import { readToken, signToken, WEEK } from "./session-token";

afterEach(() => vi.useRealTimers());

const inAWeek = () => new Date(Date.now() + WEEK);

describe("session tokens", () => {
  it("returns the user id of a valid token", async () => {
    const payload = await readToken(await signToken(7, inAWeek()));
    expect(payload.userId).toBe(7);
  });

  it("expires when its time is over", async () => {
    vi.useFakeTimers();
    const token = await signToken(7, inAWeek());
    vi.setSystemTime(Date.now() + WEEK + 60_000);
    expect(await readToken(token)).toBeNull();
  });

  it("refuses a tampered token, and garbage", async () => {
    const [header, , signature] = (await signToken(7, inAWeek())).split(".");
    const forged = Buffer.from(JSON.stringify({ userId: 1 })).toString("base64url");
    expect(await readToken(`${header}.${forged}.${signature}`)).toBeNull();
    expect(await readToken("not-a-token")).toBeNull();
  });
});
