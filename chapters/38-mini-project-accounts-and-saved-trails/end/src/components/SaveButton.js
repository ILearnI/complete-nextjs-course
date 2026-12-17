"use client";

import { useOptimistic, useTransition } from "react";
import { saveTrail } from "@/app/trails/actions";

export default function SaveButton({ slug, saved }) {
  const [optimistic, setOptimistic] = useOptimistic(saved);
  const [, startTransition] = useTransition();

  function toggle() {
    startTransition(async () => {
      // Show the new state, before the answer
      setOptimistic(!optimistic);
      await saveTrail(slug, !optimistic);
    });
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={optimistic}
      className="rounded-lg border px-3 py-1 text-sm"
    >
      {optimistic ? "Saved" : "Save"}
    </button>
  );
}
