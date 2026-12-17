import FavoriteButton from "./FavoriteButton";

const levelColors = {
  Easy: "bg-emerald-500",
  Moderate: "bg-amber-500",
  Hard: "bg-rose-500",
};

export default function TrailCard({ trail }) {
  return (
    <article data-level={trail.level} className="overflow-hidden rounded-2xl border">
      <div className={`${levelColors[trail.level]} h-24`} />
      <div className="p-4">
        <h2 className="text-lg font-semibold">{trail.name}</h2>
        <p className="text-sm text-zinc-600">
          {trail.km} km, {trail.region}
        </p>
        <p className="mt-2 text-sm font-medium">{trail.level}</p>
        <FavoriteButton name={trail.name} />
      </div>
    </article>
  );
}
