import Image from "next/image";
import { Button, Card } from "@/components/ui";
import TrailCard from "@/components/TrailCard";
import { trails } from "@/data/trails";

export default function Home() {
  // The first three trails are the featured ones
  const featured = trails.slice(0, 3);

  return (
    <main className="mx-auto max-w-5xl space-y-12 p-4 md:p-8">
      <section className="relative h-80 overflow-hidden rounded-2xl">
        <Image
          src="/trails/ridge-line.jpg"
          alt="A ridge at sunrise"
          fill
          preload
          sizes="(min-width: 1024px) 1024px, 100vw"
          className="object-cover"
        />
        {/* A dark layer keeps the text readable */}
        <div className="absolute inset-0 flex flex-col justify-end bg-black/40 p-6 text-white">
          <h1 className="text-4xl font-semibold">Find your next trail</h1>
          <p className="mt-2">Short walks, long climbs, and everything between.</p>
          <div className="mt-4">
            <Button href="/trails">Browse the trails</Button>
          </div>
        </div>
      </section>
      <section>
        <h2 className="mb-4 text-2xl font-semibold">Featured trails</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {featured.map((trail) => (
            <TrailCard key={trail.slug} trail={trail} />
          ))}
        </div>
      </section>
      <Card title="Ready to go?">
        <p className="text-muted">See every trail, and pick one for the weekend.</p>
        <Button href="/trails" variant="outline" className="mt-3">
          See all trails
        </Button>
      </Card>
    </main>
  );
}
