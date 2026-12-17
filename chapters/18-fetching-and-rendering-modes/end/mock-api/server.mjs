import { createServer } from "node:http";
import { trails } from "../src/data/trails.js";

const server = createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  // Optional delay, to feel a slow API
  const delay = Number(url.searchParams.get("delay") ?? 0);
  await new Promise((resolve) => setTimeout(resolve, delay));
  res.setHeader("Content-Type", "application/json");
  if (url.pathname === "/trails") return res.end(JSON.stringify(trails));
  const trail = trails.find((t) => `/trails/${t.slug}` === url.pathname);
  if (!trail) {
    res.statusCode = 404;
    return res.end(JSON.stringify({ error: "Not found" }));
  }
  res.end(JSON.stringify(trail));
});

server.listen(4002);
