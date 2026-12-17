import Link from "next/link";
import { first, withParams } from "@/lib/url";

const LEVELS = [
  ["", "All"],
  ["Easy", "Easy"],
  ["Moderate", "Moderate"],
  ["Hard", "Hard"],
];
const REGIONS = [
  ["", "All"],
  ["alps", "Alps"],
  ["coast", "Coast"],
  ["forest", "Forest"],
];
const SORTS = [
  ["name", "Name"],
  ["km", "Shortest"],
  ["-km", "Longest"],
];

// The look of every link
const BASE = "rounded-full border px-3 py-1 text-sm";

// A row of links for one parameter
function Group({ title, name, options, current }) {
  const selected = first(current[name]) ?? options[0][0];

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="w-16 text-sm text-muted">{title}</span>
      {options.map(([value, label]) => (
        <Link
          key={value}
          href={withParams(current, { [name]: value })}
          aria-current={selected === value ? "true" : undefined}
          className={selected === value ? `${BASE} bg-brand-700 text-white` : BASE}
        >
          {label}
        </Link>
      ))}
    </div>
  );
}

export default async function Filters({ searchParams }) {
  const current = await searchParams;

  return (
    <div className="mt-6 space-y-2">
      <Group title="Level" name="level" options={LEVELS} current={current} />
      <Group title="Region" name="region" options={REGIONS} current={current} />
      <Group title="Sort" name="sort" options={SORTS} current={current} />
    </div>
  );
}
