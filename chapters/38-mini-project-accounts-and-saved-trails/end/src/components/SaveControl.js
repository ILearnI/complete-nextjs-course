import Link from "next/link";
import SaveButton from "@/components/SaveButton";
import { isSaved } from "@/dal/saved";
import { getSession } from "@/lib/session";

// A button for a person, a link for a visitor
export default async function SaveControl({ slug }) {
  const session = await getSession();
  if (!session) {
    return (
      <Link href={`/login?next=/trails/${slug}`} className="underline">
        Log in to save this trail
      </Link>
    );
  }
  return <SaveButton slug={slug} saved={await isSaved(slug)} />;
}
