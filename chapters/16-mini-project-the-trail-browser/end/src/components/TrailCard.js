import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui";
import { levelVariants } from "@/lib/trails";

// Show the keyboard focus clearly
const focus = "focus-visible:ring-2 focus-visible:ring-brand-500";

export default function TrailCard({ trail }) {
  return (
    <Link
      href={`/trails/${trail.slug}`}
      className={`block overflow-hidden rounded-xl border bg-surface ${focus}`}
    >
      {/* A fixed shape: no layout shift */}
      <div className="relative aspect-[16/10]">
        <Image
          src={`/trails/${trail.slug}.jpg`}
          alt={trail.name}
          fill
          sizes="(min-width: 768px) 320px, 100vw"
          className="object-cover"
        />
      </div>
      <div className="p-4">
        <Badge variant={levelVariants[trail.level]}>{trail.level}</Badge>
        <h3 className="mt-2 font-semibold">{trail.name}</h3>
        <p className="text-sm text-muted">
          {trail.km} km, {trail.hours} h
        </p>
      </div>
    </Link>
  );
}
