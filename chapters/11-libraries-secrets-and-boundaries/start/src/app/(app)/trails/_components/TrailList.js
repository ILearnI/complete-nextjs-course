import Link from "next/link";
import TrailThumb from "@/components/TrailThumb";
import FavoriteButton from "@/components/FavoriteButton";

export default function TrailList({ items }) {
  return (
    <ul className="mt-6 space-y-2">
      {items.map((trail) => (
        <li key={trail.slug} className="flex items-center gap-3">
          <TrailThumb trail={trail} size="size-12 text-xl" />
          <Link href={`/trails/${trail.slug}`} transitionTypes={["nav-forward"]} className="underline">
            {trail.name}
          </Link>
          <span className="text-sm text-zinc-500">
            {trail.km} km, {trail.level}
          </span>
          <Link href={`/trails/${trail.slug}/photo`} className="text-sm underline">
            Photo
          </Link>
          <FavoriteButton slug={trail.slug} name={trail.name} />
        </li>
      ))}
    </ul>
  );
}
