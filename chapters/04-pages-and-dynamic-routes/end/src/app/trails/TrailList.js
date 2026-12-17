import Link from "next/link";

export default function TrailList({ items }) {
  return (
    <ul className="mt-6 space-y-2">
      {items.map((trail) => (
        <li key={trail.slug}>
          <Link href={`/trails/${trail.slug}`} className="underline">
            {trail.name}
          </Link>
          , {trail.km} km, {trail.level}
        </li>
      ))}
    </ul>
  );
}
