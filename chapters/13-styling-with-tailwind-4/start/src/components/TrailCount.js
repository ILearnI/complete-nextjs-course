import { trails } from "@/data/trails";

export default function TrailCount() {
  return <span className="text-sm text-zinc-500">{`${trails.length} trails`}</span>;
}
