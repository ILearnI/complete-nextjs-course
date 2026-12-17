"use client";

import { useActionState } from "react";
import { addReview } from "@/app/actions";

const initialState = { errors: {}, values: {} };

export default function ReviewForm({ slug }) {
  const [state, formAction, pending] = useActionState(addReview, initialState);

  return (
    <form action={formAction} id="review-form" className="mt-6 space-y-2">
      <input type="hidden" name="trail" value={slug} />
      <input
        name="name"
        defaultValue={state.values?.name}
        placeholder="Your name"
        className="block rounded-lg border bg-surface px-3 py-2"
      />
      {state.errors.name && <p className="text-sm text-red-600">{state.errors.name[0]}</p>}
      <input
        name="rating"
        type="number"
        defaultValue={state.values?.rating}
        placeholder="Rating, 1 to 5"
        className="block rounded-lg border bg-surface px-3 py-2"
      />
      {state.errors.rating && (
        <p className="text-sm text-red-600">{state.errors.rating[0]}</p>
      )}
      <textarea
        name="text"
        defaultValue={state.values?.text}
        placeholder="Your review"
        className="block w-full rounded-lg border bg-surface px-3 py-2"
      />
      {state.errors.text && <p className="text-sm text-red-600">{state.errors.text[0]}</p>}
      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-brand-500 px-4 py-2 text-white disabled:opacity-60"
      >
        {pending ? "Sending..." : "Add review"}
      </button>
      {state.ok && <p className="text-sm text-emerald-700">Thank you for your review.</p>}
      {state.failed && <p className="text-sm text-red-600">Could not save your review.</p>}
    </form>
  );
}
