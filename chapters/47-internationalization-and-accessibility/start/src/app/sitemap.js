import { trails as published } from "@/data/trails";
import { listTrails } from "@/dal/trails";
import { siteUrl } from "@/lib/site";

// The trails that have a page
const withPage = new Set(published.map((trail) => trail.slug));

// The pages that search engines should know
export default async function sitemap() {
  const trails = await listTrails();
  const pages = ["", "/trails", "/about", "/contact"].map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: "monthly",
  }));
  const details = trails.filter((t) => withPage.has(t.slug)).map((trail) => ({
    url: `${siteUrl}/trails/${trail.slug}`,
    changeFrequency: "weekly",
    priority: 0.7,
  }));
  return [...pages, ...details];
}
