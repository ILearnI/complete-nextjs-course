"use client";

import { useRef, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function SearchBar() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [text, setText] = useState(params.get("q") ?? "");
  const [pending, startTransition] = useTransition();
  const timer = useRef(null);

  // Write the text in the address
  function update(value) {
    const next = new URLSearchParams(params);
    if (value) next.set("q", value);
    else next.delete("q");
    const query = next.toString();
    const target = query ? `${pathname}?${query}` : pathname;
    startTransition(() => router.replace(target));
  }

  function onChange(event) {
    setText(event.target.value);
    // Wait for a pause in the typing
    clearTimeout(timer.current);
    const value = event.target.value;
    timer.current = setTimeout(() => update(value), 300);
  }

  function onSubmit(event) {
    event.preventDefault();
    clearTimeout(timer.current);
    update(text);
  }

  return (
    <form
      action="/trails"
      role="search"
      onSubmit={onSubmit}
      className="mt-6 flex items-center gap-2"
    >
      <input
        name="q"
        value={text}
        onChange={onChange}
        placeholder="Search trails"
        className="rounded-lg border bg-surface px-3 py-2"
      />
      <button type="submit" className="rounded-lg border px-4 py-2">
        Search
      </button>
      {pending && <span className="text-sm text-muted">Searching...</span>}
    </form>
  );
}
