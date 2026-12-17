"use client";

import { useState } from "react";

const levels = ["All", "Easy", "Moderate", "Hard"];

export default function LevelFilter({ children }) {
  const [level, setLevel] = useState("All");
  const base = "rounded-full border px-3 py-1 text-sm";
  const on = "bg-zinc-900 text-white";
  return (
    <div className="filterable" data-filter={level}>
      <div className="mt-4 flex gap-2">
        {levels.map((name) => (
          <button
            key={name}
            onClick={() => setLevel(name)}
            aria-pressed={level === name}
            className={level === name ? `${base} ${on}` : base}
          >
            {name}
          </button>
        ))}
      </div>
      {children}
    </div>
  );
}
