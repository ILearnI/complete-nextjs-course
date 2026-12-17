import { sql } from "drizzle-orm";
import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

// A timestamp column: seconds, filled by SQLite
const createdAt = integer("created_at", { mode: "timestamp" })
  .notNull()
  .default(sql`(unixepoch())`);

// A review, written through the API by a client
export const reviews = sqliteTable(
  "reviews",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    slug: text("slug").notNull(),
    rating: integer("rating").notNull(),
    text: text("text").notNull(),
    client: text("client").notNull(),
    createdAt,
  },
  (table) => [index("reviews_slug_idx").on(table.slug)],
);

// The deliveries of webhooks that we already handled
export const webhookEvents = sqliteTable("webhook_events", {
  deliveryId: text("delivery_id").primaryKey(),
  type: text("type").notNull(),
  createdAt,
});
