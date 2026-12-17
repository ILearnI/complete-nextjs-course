"use client";

import { useActionState } from "react";
import { signUp } from "@/app/auth/actions";

const FIELD = "block w-full rounded-lg border px-3 py-2";
const BUTTON = "rounded-lg bg-brand-700 px-4 py-2 text-white";

export default function SignUpForm() {
  const [state, formAction, pending] = useActionState(signUp, {});
  const errors = state.errors ?? {};

  return (
    <form action={formAction} id="signup-form" className="mt-6 space-y-3">
      <input
        name="name"
        placeholder="Name"
        defaultValue={state.values?.name}
        className={FIELD}
      />
      {errors.name && <p className="text-sm text-red-600">{errors.name}</p>}
      <input
        name="email"
        type="email"
        placeholder="Email"
        defaultValue={state.values?.email}
        className={FIELD}
      />
      {errors.email && <p className="text-sm text-red-600">{errors.email}</p>}
      <input
        name="password"
        type="password"
        placeholder="Password"
        className={FIELD}
      />
      {errors.password && <p className="text-sm text-red-600">{errors.password}</p>}
      <button type="submit" disabled={pending} className={BUTTON}>
        {pending ? "Creating..." : "Sign up"}
      </button>
    </form>
  );
}
