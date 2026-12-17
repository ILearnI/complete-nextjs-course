"use client";

import { useActionState } from "react";
import { login } from "@/app/auth/actions";

const FIELD = "block w-full rounded-lg border px-3 py-2";
const BUTTON = "rounded-lg bg-brand-700 px-4 py-2 text-white";

export default function LoginForm({ next }) {
  const [state, formAction, pending] = useActionState(login, {});

  return (
    <form action={formAction} id="login-form" className="mt-6 space-y-3">
      <input type="hidden" name="next" value={next ?? ""} />
      <input
        name="email"
        type="email"
        placeholder="Email"
        defaultValue={state.email}
        className={FIELD}
      />
      <input
        name="password"
        type="password"
        placeholder="Password"
        className={FIELD}
      />
      {state.error && <p role="alert" className="text-sm text-red-600">{state.error}</p>}
      <button type="submit" disabled={pending} className={BUTTON}>
        {pending ? "Logging in..." : "Log in"}
      </button>
    </form>
  );
}
