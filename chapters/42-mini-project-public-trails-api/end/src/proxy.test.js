// @vitest-environment node
import { NextRequest } from "next/server";
import { unstable_doesMiddlewareMatch } from "next/experimental/testing/server";
import { describe, expect, it } from "vitest";
import { config, proxy } from "./proxy";

const call = (path, init) => proxy(new NextRequest(`http://localhost${path}`, init));

describe("the matcher", () => {
  const runs = (url) => unstable_doesMiddlewareMatch({ config, url });

  it("runs on the versioned api only", () => {
    expect(runs("/api/v1/trails")).toBe(true);
    expect(runs("/api/webhooks/content")).toBe(false);
    expect(runs("/")).toBe(false);
  });
});

describe("the key rule", () => {
  it("answers 401 in the error shape, with no key", async () => {
    const response = await call("/api/v1/trails");
    expect(response.status).toBe(401);
    expect(response.headers.get("www-authenticate")).toBe("ApiKey");
    expect((await response.json()).error.code).toBe("invalid_key");
  });

  it("lets a call with a key go on, to the handler", async () => {
    const response = await call("/api/v1/trails", { headers: { "x-api-key": "any" } });
    expect(response.headers.get("x-middleware-next")).toBe("1");
  });

  it("leaves the description of the api public", async () => {
    const response = await call("/api/v1/openapi.json");
    expect(response.headers.get("x-middleware-next")).toBe("1");
  });

  it("lets a preflight go on, with no key", async () => {
    const response = await call("/api/v1/trails", { method: "OPTIONS" });
    expect(response.headers.get("x-middleware-next")).toBe("1");
  });
});
