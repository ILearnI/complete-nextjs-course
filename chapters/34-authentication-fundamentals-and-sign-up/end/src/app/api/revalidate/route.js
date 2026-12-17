import { revalidateTag } from "next/cache";

export async function POST(request) {
  const tag = new URL(request.url).searchParams.get("tag");
  if (!tag) return Response.json({ error: "Missing tag" }, { status: 400 });
  // Protect this route in a real project
  revalidateTag(tag, "max");
  return Response.json({ revalidated: tag });
}
