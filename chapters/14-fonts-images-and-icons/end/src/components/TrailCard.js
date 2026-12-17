import Image from "next/image";
import Link from "next/link";
import TrailThumb from "@/components/TrailThumb";
import FavoriteButton from "@/components/FavoriteButton";

export default function TrailCard({ trail }) {
  return (
    <li className="flex flex-col gap-3 rounded-xl border p-4 bg-surface">
      {/* Fixed shape, relative for fill */}
      <div className="relative aspect-[16/10] overflow-hidden rounded-lg">
        <Image
          src={`/trails/${trail.slug}.jpg`}
          alt={trail.name}
          fill
          sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex items-center gap-3">
        <TrailThumb trail={trail} size="size-12 text-xl" />
        <div className="flex-1">
          <Link href={`/trails/${trail.slug}`} className="font-medium underline">
            {trail.name}
          </Link>
          <p className="text-sm text-muted">{`${trail.km} km, ${trail.level}`}</p>
        </div>
        <FavoriteButton slug={trail.slug} name={trail.name} />
      </div>
      <div className="mt-auto flex justify-between text-sm">
        <Link href={`/trails/${trail.slug}/photo`} className="underline">
          Photo
        </Link>
        <Link href={`/trails/${trail.slug}/reviews`} className="underline">
          Reviews
        </Link>
      </div>
    </li>
  );
}
