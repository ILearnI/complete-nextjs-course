"use client";

import { useEffect, useState } from "react";

// A banner that arrives late, above the content
export default function Promo() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setShown(true), 600);
    return () => clearTimeout(id);
  }, []);

  if (!shown) return null;
  return (
    <aside className="mb-6 rounded-lg bg-brand-100 px-6 py-48 text-black">
      Free guide: ten trails for the first snow.
    </aside>
  );
}
