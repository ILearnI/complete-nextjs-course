"use server";

import { redirect } from "next/navigation";
import { findUserForLogin } from "@/dal/users";
import { verifyPassword } from "@/lib/password";
import { createSession, deleteSession } from "@/lib/session";
import { safeNext } from "@/lib/safe-next";

// A hash of nobody: same work, always false
const NOBODY = `${"00".repeat(16)}:${"00".repeat(64)}`;
const WRONG = "Wrong email or password";

export async function login(prevState, formData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const user = await findUserForLogin(email);
  const valid = await verifyPassword(password, user?.passwordHash ?? NOBODY);
  if (!user || !valid) return { error: WRONG, email };
  await createSession(user.id);
  redirect(safeNext(formData.get("next")));
}

export async function logout() {
  await deleteSession();
  redirect("/login");
}
