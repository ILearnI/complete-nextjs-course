import { cacheLife, cacheTag } from "next/cache";
import { fetchCount, fetchTrails } from "@/lib/api";

// The numbers of the overview
export async function getOverview() {
  "use cache";
  cacheLife("hours");
  cacheTag("trails");
  const trails = await fetchTrails();
  // Count the real calls to the API
  const { count } = await fetchCount("overview");
  const km = trails.reduce((sum, trail) => sum + trail.km, 0);
  const easy = trails.filter((trail) => trail.level === "Easy").length;
  return { total: trails.length, km, easy, loads: count };
}
