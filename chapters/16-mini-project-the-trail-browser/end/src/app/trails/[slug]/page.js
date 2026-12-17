import Image from "next/image";
import { notFound } from "next/navigation";
import { Badge, Button, Card } from "@/components/ui";
import { getTrail, levelVariants, trailParams } from "@/lib/trails";

// Build one page for each trail
export function generateStaticParams() {
  return trailParams();
}

// The title of the tab comes from the trail
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const trail = getTrail(slug);
  return { title: trail ? trail.name : "Trail not found" };
}

export default async function TrailPage({ params }) {
  const { slug } = await params;
  const trail = getTrail(slug);

  // Unknown slug: show the not found page
  if (!trail) notFound();

  return (
    <main className="mx-auto max-w-5xl space-y-8 p-4 md:p-8">
      <Button href="/trails" variant="ghost" size="sm">
        Back to the trails
      </Button>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
          <Image
            src={`/trails/${trail.slug}.jpg`}
            alt={trail.name}
            fill
            preload
            sizes="(min-width: 768px) 512px, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <Badge variant={levelVariants[trail.level]}>{trail.level}</Badge>
          <h1 className="mt-2 text-3xl font-semibold">{trail.name}</h1>
          <p className="mt-2 text-muted">{trail.summary}</p>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <Card title="Distance">{trail.km} km</Card>
        <Card title="Time">{trail.hours} h</Card>
        <Card title="Region">{trail.region}</Card>
      </div>
    </main>
  );
}
