export default function TrailPhoto({ trail }) {
  return (
    <img
      src={`/trails/${trail.slug}.jpg`}
      alt={trail.name}
      className="size-72 rounded-2xl object-cover"
    />
  );
}
