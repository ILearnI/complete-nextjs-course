import "server-only";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";

// Create a user, or null when the email is taken
export async function createUser({ name, email, passwordHash }) {
  try {
    return db
      .insert(users)
      .values({ name, email, passwordHash })
      .returning({ id: users.id })
      .get();
  } catch (error) {
    if (error.code === "SQLITE_CONSTRAINT_UNIQUE") return null;
    throw error;
  }
}

// Only for the login: this one returns the hash
export async function findUserForLogin(email) {
  const row = db
    .select({ id: users.id, passwordHash: users.passwordHash })
    .from(users)
    .where(eq(users.email, email))
    .get();
  return row ?? null;
}

// A user by id, for the pages: no hash
export async function findUserById(id) {
  const row = db
    .select({ id: users.id, name: users.name, email: users.email })
    .from(users)
    .where(eq(users.id, id))
    .get();
  return row ?? null;
}
