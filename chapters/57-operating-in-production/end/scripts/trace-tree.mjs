// Prints the spans of one request as a tree
import { readFileSync } from "node:fs";

const [file, name] = process.argv.slice(2);
const lines = readFileSync(file, "utf8").split("\n");
const spans = lines
  .filter((line) => line.startsWith("{"))
  .map((line) => JSON.parse(line))
  .filter((event) => event.message === "span");

// The newest request whose root span has this name
const root = spans.findLast((span) => !span.parentId && span.name.includes(name));
const trace = spans.filter((span) => span.traceId === root.traceId);

function print(span, depth) {
  console.log(`${"  ".repeat(depth)}${span.name} (${span.ms} ms)`);
  for (const child of trace.filter((item) => item.parentId === span.spanId)) {
    print(child, depth + 1);
  }
}
print(root, 0);
