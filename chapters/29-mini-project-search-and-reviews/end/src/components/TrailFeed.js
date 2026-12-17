"use client";

import { useState, useTransition } from "react";
import { loadTrails } from "@/app/actions";
import TrailCard from "@/components/TrailCard";

export default function TrailFeed({ first, pages }) {
  const [items, setItems] = useState(first);
  const [page, setPage] = useState(1);
  const [pending, startTransition] = useTransition();

  function loadMore() {
    startTransition(async () => {
      const next = await loadTrails(page + 1);
      setItems((list) => [...list, ...next.items]);
      setPage(page + 1);
    });
  }

  return (
    <div>
      <ul className="mt-6 space-y-3">
        {items.map((trail) => (
          <li key={trail.slug}>
            <TrailCard trail={trail} />
          </li>
        ))}
      </ul>
      {page < pages && (
        <button
          onClick={loadMore}
          disabled={pending}
          className="mt-6 rounded-lg border px-4 py-2"
        >
          {pending ? "Loading..." : "Load more"}
        </button>
      )}
    </div>
  );
}
