"use client";

import { useState } from "react";

export default function FavoriteButton({ name }) {
  const [saved, setSaved] = useState(false);

  return (
    <button
      onClick={() => setSaved(!saved)}
      aria-pressed={saved}
      aria-label={`Save ${name}`}
      className="text-xl"
    >
      {saved ? "★" : "☆"}
    </button>
  );
}
