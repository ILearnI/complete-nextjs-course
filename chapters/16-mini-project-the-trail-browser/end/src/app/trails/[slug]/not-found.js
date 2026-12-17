import { Button } from "@/components/ui";

export default function TrailNotFound() {
  return (
    <main className="mx-auto max-w-5xl space-y-4 p-4 md:p-8">
      <h1 className="text-3xl font-semibold">Trail not found</h1>
      <p className="text-muted">That trail is not on our map.</p>
      <Button href="/trails">See all trails</Button>
    </main>
  );
}
