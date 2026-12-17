"use client";

import { useState } from "react";

export default function FavoriteButton({ name }) {
  const [saved, setSaved] = useState(false);
  const base = "mt-3 rounded-full border px-3 py-1 text-sm";
  const on = "bg-emerald-600 text-white";

  async function toggle() {
    setSaved(!saved);
    if (saved) return;
    const confetti = (await import("canvas-confetti")).default;
    confetti({ particleCount: 60, spread: 70 });
  }

  return (
    <button
      onClick={toggle}
      aria-pressed={saved}
      className={saved ? `${base} ${on}` : base}
    >
      {saved ? "Saved" : "Save"} {name}
    </button>
  );
}
