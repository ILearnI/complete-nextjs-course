import TrailCard from "./TrailCard";

export default function CardGrid({ trails }) {
  return (
    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {trails.map((trail) => (
        <TrailCard key={trail.slug} trail={trail} />
      ))}
    </div>
  );
}
