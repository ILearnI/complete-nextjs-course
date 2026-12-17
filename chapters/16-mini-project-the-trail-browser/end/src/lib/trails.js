import { trails } from "@/data/trails";

// Group the trails by region
export function groupByRegion(list) {
  const groups = {};
  for (const trail of list) {
    // Start the list when the region is new
    groups[trail.region] ??= [];
    groups[trail.region].push(trail);
  }
  return Object.entries(groups);
}

// Find one trail from its slug
export function getTrail(slug) {
  return trails.find((trail) => trail.slug === slug);
}

// The slugs, for the pages built in advance
export function trailParams() {
  return trails.map((trail) => ({ slug: trail.slug }));
}

// The badge variant of each level
export const levelVariants = { Easy: "success", Moderate: "warning", Hard: "neutral" };
