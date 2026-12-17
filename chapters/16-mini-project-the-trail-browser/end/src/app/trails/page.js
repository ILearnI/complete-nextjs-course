import { Button, PageHeader } from "@/components/ui";
import TrailCard from "@/components/TrailCard";
import { trails } from "@/data/trails";
import { groupByRegion } from "@/lib/trails";

export const metadata = { title: "All trails" };

export default function TrailsPage() {
  const groups = groupByRegion(trails);

  return (
    <main className="mx-auto max-w-5xl space-y-10 p-4 md:p-8">
      <PageHeader title="All trails" description={`${trails.length} trails to explore`}>
        <Button href="/" variant="outline" size="sm">
          Home
        </Button>
      </PageHeader>
      {groups.length === 0 && <p className="text-muted">No trails yet.</p>}
      {groups.map(([region, items]) => (
        <section key={region}>
          <h2 className="mb-4 text-xl font-semibold">{region}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((trail) => (
              <TrailCard key={trail.slug} trail={trail} />
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
