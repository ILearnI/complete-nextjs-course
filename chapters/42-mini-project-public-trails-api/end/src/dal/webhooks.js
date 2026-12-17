import "server-only";
import { db } from "@/db";
import { webhookEvents } from "@/db/schema";

// Remember a delivery: false for a replay
export async function recordDelivery(deliveryId, type) {
  const result = db
    .insert(webhookEvents)
    .values({ deliveryId, type })
    .onConflictDoNothing()
    .run();
  return result.changes === 1;
}
