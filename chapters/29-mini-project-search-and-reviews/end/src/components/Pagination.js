import Link from "next/link";
import { withParams } from "@/lib/url";

// A link, or a dimmed word when there is no target
function Step({ href, label }) {
  if (!href) return <span className="text-muted">{label}</span>;
  return <Link href={href}>{label}</Link>;
}

export default function Pagination({ current, page, pages }) {
  if (pages <= 1) return null;
  const numbers = Array.from({ length: pages }, (_, index) => index + 1);

  // The first page has no page param
  const href = (n) => withParams(current, { page: n > 1 ? n : "" });

  return (
    <nav aria-label="Pages" className="mt-6 flex flex-wrap items-center gap-2 text-sm">
      <Step href={page > 1 ? href(page - 1) : null} label="Previous" />
      {numbers.map((n) => (
        <Link
          key={n}
          href={href(n)}
          aria-current={n === page ? "page" : undefined}
          className={n === page ? "font-semibold underline" : ""}
        >
          {n}
        </Link>
      ))}
      <Step href={page < pages ? href(page + 1) : null} label="Next" />
    </nav>
  );
}
