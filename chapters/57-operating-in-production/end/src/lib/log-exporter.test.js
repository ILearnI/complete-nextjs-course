import { afterEach, describe, expect, it, vi } from "vitest";
import { LogExporter } from "./log-exporter";

const span = {
  name: "reviews.list",
  duration: [0, 2_600_000],
  parentSpanContext: { spanId: "bbbb" },
  spanContext: () => ({ traceId: "aaaa", spanId: "cccc" }),
};

describe("LogExporter", () => {
  afterEach(() => vi.restoreAllMocks());

  it("writes each span as a line of the log, then says it is done", () => {
    const write = vi.spyOn(console, "log").mockImplementation(() => {});
    const done = vi.fn();
    new LogExporter().export([span], done);
    const line = JSON.parse(write.mock.calls[0][0]);
    expect(line).toMatchObject({ message: "span", name: "reviews.list", ms: 3 });
    expect(done).toHaveBeenCalledWith({ code: 0 });
  });

  it("can shut down", async () => {
    await expect(new LogExporter().shutdown()).resolves.toBeUndefined();
  });
});
