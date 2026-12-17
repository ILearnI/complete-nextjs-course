export function generateStaticParams() {
  return [{ slug: [] }, { slug: ["gear"] }, { slug: ["gear", "boots"] }, { slug: ["safety"] }];
}

export default async function GuidePage({ params }) {
  const { slug = [] } = await params;
  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="text-3xl font-semibold">Guide: {slug.length ? slug.join(" / ") : "all"}</h1>
    </main>
  );
}
