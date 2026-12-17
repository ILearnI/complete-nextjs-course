import { notFound } from "next/navigation";
import { trails } from "@/data/trails";

export default function PhotoContent({ slug }) {
  const trail = trails.find((t) => t.slug === slug);
  if (!trail) notFound();
  return (
    <div>
      <div className="size-64 rounded-2xl bg-emerald-500" />
      <h1 className="mt-4 text-2xl font-semibold">{trail.name}</h1>
    </div>
  );
}
