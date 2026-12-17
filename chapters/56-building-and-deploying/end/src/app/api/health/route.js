import { sql } from "drizzle-orm";
import { connection } from "next/server";
import { db } from "@/db";

// For monitors and containers: can we serve?
export async function GET() {
  // Checked at each call, never at build time
  await connection();
  try {
    db.get(sql`select 1`);
    return Response.json({ status: "ok" });
  } catch {
    return Response.json({ status: "down" }, { status: 503 });
  }
}
