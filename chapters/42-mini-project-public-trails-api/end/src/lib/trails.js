import { trails } from "@/data/trails";

export const REGIONS = ["alps", "coast", "forest"];
export const LEVELS = ["Easy", "Moderate", "Hard"];

// The trails, filtered by region and level
export function filterTrails({ region, level } = {}) {
  return trails
    .filter((trail) => !region || trail.region === region)
    .filter((trail) => !level || trail.level === level);
}

// One trail by its slug, or undefined
export function findTrail(slug) {
  return trails.find((trail) => trail.slug === slug);
}
