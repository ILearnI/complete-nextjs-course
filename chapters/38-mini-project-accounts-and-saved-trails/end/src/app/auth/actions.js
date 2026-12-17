"use server";

import { redirect } from "next/navigation";
import { createUser, findUserForLogin } from "@/dal/users";
import { hashPassword, verifyPassword } from "@/lib/password";
import { rateLimit } from "@/lib/rate-limit";
import { safeNext } from "@/lib/safe-next";
import { createSession, deleteSession } from "@/lib/session";
import { validateSignUp } from "@/lib/validate";

export async function signUp(prevState, formData) {
  const values = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim().toLowerCase(),
    password: String(formData.get("password") ?? ""),
  };
  const errors = validateSignUp(values);
  if (Object.keys(errors).length > 0) return { errors, values };
  const passwordHash = await hashPassword(values.password);
  const user = await createUser({ ...values, passwordHash });
  if (!user) return { errors: { email: "That email is already registered" }, values };
  await createSession(user.id);
  redirect("/account");
}

// A hash of nobody: same work, always false
const NOBODY = `${"00".repeat(16)}:${"00".repeat(64)}`;

export async function login(prevState, formData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  // Five attempts a minute for each email
  const limit = rateLimit(`login:${email}`, { limit: 5, windowMs: 60_000 });
  if (!limit.ok) {
    return { error: `Too many attempts. Try again in ${limit.retryAfter} seconds`, email };
  }
  const user = await findUserForLogin(email);
  const valid = await verifyPassword(password, user?.passwordHash ?? NOBODY);
  if (!user || !valid) return { error: "Wrong email or password", email };
  await createSession(user.id);
  redirect(safeNext(formData.get("next")));
}

export async function logout() {
  await deleteSession();
  redirect("/login");
}
