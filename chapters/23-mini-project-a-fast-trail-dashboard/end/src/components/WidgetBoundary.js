"use client";

import { catchError } from "next/error";

function Fallback(props, { error, retry }) {
  return (
    <section className="rounded-xl border p-4">
      <h2 className="font-semibold">{props.title}</h2>
      <p className="mt-2 text-sm">Unavailable right now.</p>
      <button onClick={() => retry()} className="mt-2 text-sm underline">
        Try again
      </button>
    </section>
  );
}

export default catchError(Fallback);
