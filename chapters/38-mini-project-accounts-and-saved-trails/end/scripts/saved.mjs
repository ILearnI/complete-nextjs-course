import Database from "better-sqlite3";

// Every saved trail, and who saved it
const db = new Database("data/trailhead.db", { readonly: true });
const rows = db.prepare("select user_id, slug from saved_trails").all();
for (const row of rows) console.log(`user ${row.user_id}: ${row.slug}`);
if (rows.length === 0) console.log("nothing saved");
