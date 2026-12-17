import { createServer } from "node:http";
import { trails } from "../src/data/trails.js";
import { reviews as seed } from "../src/data/reviews.js";

// Reviews, starting with the data file
const reviews = [...seed];

// How many times the trails route was called
let trailCalls = 0;

const server = createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  // Optional delay, to feel a slow API
  const delay = Number(url.searchParams.get("delay") ?? 0);
  await new Promise((resolve) => setTimeout(resolve, delay));
  res.setHeader("Content-Type", "application/json");
  if (url.pathname === "/stats") {
    return res.end(JSON.stringify({ trailCalls }));
  }
  if (url.pathname === "/trails") {
    trailCalls += 1;
    const q = (url.searchParams.get("q") ?? "").toLowerCase();
    const level = url.searchParams.get("level");
    const region = url.searchParams.get("region");
    const sort = url.searchParams.get("sort") ?? "name";
    const limit = Number(url.searchParams.get("limit") ?? 6);
    let items = trails.filter((t) => t.name.toLowerCase().includes(q));
    if (level) items = items.filter((t) => t.level === level);
    if (region) items = items.filter((t) => t.region === region);
    if (sort === "km") items.sort((a, b) => a.km - b.km);
    else if (sort === "-km") items.sort((a, b) => b.km - a.km);
    else items.sort((a, b) => a.name.localeCompare(b.name));
    const pages = Math.max(1, Math.ceil(items.length / limit));
    const page = Math.min(Math.max(Number(url.searchParams.get("page") ?? 1), 1), pages);
    const start = (page - 1) * limit;
    return res.end(JSON.stringify({ items: items.slice(start, start + limit), total: items.length, page, pages }));
  }
  const detail = trails.find((t) => `/trails/${t.slug}` === url.pathname);
  if (detail) return res.end(JSON.stringify(detail));
  if (url.pathname === "/reviews") {
    if (req.method === "POST") {
      let body = "";
      for await (const chunk of req) body += chunk;
      const review = JSON.parse(body);
      // The word boom makes the server fail
      if (review.text.includes("boom")) {
        res.statusCode = 500;
        return res.end(JSON.stringify({ error: "Could not save" }));
      }
      reviews.push(review);
      return res.end(JSON.stringify(review));
    }
    const trail = url.searchParams.get("trail");
    return res.end(JSON.stringify(reviews.filter((r) => r.trail === trail)));
  }
  res.statusCode = 404;
  res.end(JSON.stringify({ error: "Not found" }));
});

server.listen(4002, () => console.log("Mock API on http://localhost:4002"));
