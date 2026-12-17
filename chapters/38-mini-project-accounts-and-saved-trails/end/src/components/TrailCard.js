import Link from "next/link";

export default function TrailCard({ trail }) {
  return (
    <li className="rounded-xl border p-4">
      <Link href={`/trails/${trail.slug}`} className="text-lg font-medium underline">
        {trail.name}
      </Link>
      <p className="mt-1 text-sm text-muted">
        {`${trail.region}, ${trail.km} km, ${trail.level}`}
      </p>
    </li>
  );
}
