import Database from "better-sqlite3";

// Every user, and the start of the password hash
const db = new Database("data/trailhead.db", { readonly: true });
const users = db.prepare("select email, password_hash from users").all();
for (const user of users) {
  console.log(`${user.email}: ${user.password_hash.slice(0, 12)}...`);
}
if (users.length === 0) console.log("no users");
