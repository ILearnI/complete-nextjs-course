import Link from "next/link";
import { trails } from "@/data/trails";

export default function TrailsPage() {
  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="text-3xl font-semibold">All trails</h1>
      <ul className="mt-4 space-y-2">
        {trails.map((trail) => (
          <li key={trail.slug}>
            <Link href={`/trails/${trail.slug}`} className="underline">
              {trail.name}
            </Link>
            <Link href={`/trails/${trail.slug}/photo`} className="ml-3 text-sm underline">
              photo
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
