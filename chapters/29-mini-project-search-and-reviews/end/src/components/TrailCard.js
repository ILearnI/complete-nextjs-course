import Link from "next/link";

export default function TrailCard({ trail }) {
  return (
    <article className="rounded-xl border p-4">
      <h2 className="font-semibold">
        <Link href={`/trails/${trail.slug}`}>{trail.name}</Link>
      </h2>
      <p className="text-sm text-muted">
        {`${trail.km} km, ${trail.region}, ${trail.level}`}
      </p>
    </article>
  );
}
