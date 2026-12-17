import TrailCard from "@/components/TrailCard";
import { trails } from "@/data/trails";

export const metadata = { title: "Trails" };

export default function TrailsPage() {
  return (
    <main className="mx-auto max-w-4xl p-4 md:p-8">
      <h1 className="text-3xl font-semibold">Trails</h1>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {trails.map((trail) => (
          <TrailCard key={trail.slug} trail={trail} />
        ))}
      </ul>
    </main>
  );
}
