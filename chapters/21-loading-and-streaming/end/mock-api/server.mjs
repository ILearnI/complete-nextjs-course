import { createServer } from "node:http";
import { trails } from "../src/data/trails.js";

// The weather of each region
const summaries = { alps: "Snow showers", coast: "Sea fog", forest: "Light rain" };

// Requests received, by key
const hits = {};

const server = createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  // Optional delay, to feel a slow API
  const delay = Number(url.searchParams.get("delay") ?? 0);
  await new Promise((resolve) => setTimeout(resolve, delay));
  res.setHeader("Content-Type", "application/json");
  // Let any page read this API
  // (a real API lists its sites)
  res.setHeader("Access-Control-Allow-Origin", "*");
  if (url.searchParams.get("fail")) {
    res.statusCode = 500;
    return res.end(JSON.stringify({ error: "Server error" }));
  }
  if (url.pathname === "/count") {
    const key = url.searchParams.get("key") ?? "default";
    hits[key] = (hits[key] ?? 0) + 1;
    return res.end(JSON.stringify({ key, count: hits[key] }));
  }
  if (url.pathname === "/weather") {
    const region = url.searchParams.get("region") ?? "alps";
    if (region === "broken") {
      res.statusCode = 500;
      return res.end(JSON.stringify({ error: "Weather service down" }));
    }
    return res.end(JSON.stringify({ region, summary: summaries[region] ?? "Clear skies", temp: 12 }));
  }
  if (url.pathname === "/trails") return res.end(JSON.stringify(trails));
  const trail = trails.find((t) => `/trails/${t.slug}` === url.pathname);
  if (!trail) {
    res.statusCode = 404;
    return res.end(JSON.stringify({ error: "Not found" }));
  }
  res.end(JSON.stringify(trail));
});

server.listen(4002);
