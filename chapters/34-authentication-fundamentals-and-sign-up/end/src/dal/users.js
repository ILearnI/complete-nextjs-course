import "server-only";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";

// A user by email, without the password hash
export async function findUserByEmail(email) {
  const row = db
    .select({ id: users.id, name: users.name, email: users.email })
    .from(users)
    .where(eq(users.email, email))
    .get();
  return row ?? null;
}

// Create a user: the caller hashed the password
export async function createUser({ name, email, passwordHash }) {
  return db
    .insert(users)
    .values({ name, email, passwordHash })
    .returning({ id: users.id })
    .get();
}
