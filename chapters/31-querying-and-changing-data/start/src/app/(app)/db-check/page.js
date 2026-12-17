import { sql } from "drizzle-orm";
import { db } from "@/db";

export default function DbCheckPage() {
  const row = db.get(sql`select sqlite_version() as version`);

  return (
    <main className="mx-auto max-w-3xl p-4 md:p-8">
      <h1 className="text-3xl font-semibold">Database check</h1>
      <p className="mt-4">{`SQLite ${row.version}, through Drizzle.`}</p>
    </main>
  );
}
