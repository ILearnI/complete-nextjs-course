export default function PanelSkeleton({ title }) {
  return (
    <section className="rounded-xl border p-4" aria-busy="true">
      <h2 className="font-semibold">{title}</h2>
      <div aria-hidden="true" className="mt-3 space-y-2 animate-pulse">
        <div className="h-4 w-2/3 rounded bg-muted/30" />
        <div className="h-4 w-1/2 rounded bg-muted/30" />
        <div className="h-4 w-3/4 rounded bg-muted/30" />
      </div>
    </section>
  );
}
