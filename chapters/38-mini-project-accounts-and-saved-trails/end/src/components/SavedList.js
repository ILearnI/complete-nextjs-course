import Link from "next/link";
import SaveButton from "@/components/SaveButton";
import { listSavedSlugs } from "@/dal/saved";
import { trails } from "@/data/trails";

export default async function SavedList() {
  const slugs = await listSavedSlugs();
  const items = slugs.map((slug) => trails.find((trail) => trail.slug === slug));
  if (items.length === 0) {
    return <p className="mt-4">You have not saved any trail yet.</p>;
  }

  return (
    <ul className="mt-6 space-y-3">
      {items.map((trail) => (
        <li key={trail.slug} className="flex items-center gap-4">
          <Link href={`/trails/${trail.slug}`} className="underline">
            {trail.name}
          </Link>
          <SaveButton slug={trail.slug} saved />
        </li>
      ))}
    </ul>
  );
}
