import { removeReview } from "@/dal/reviews";
import { recordDelivery } from "@/dal/webhooks";
import { verifySignature } from "@/lib/webhook";

export async function POST(request) {
  // The raw text: the signature covers it
  const body = await request.text();
  const signature = request.headers.get("x-signature");
  if (!verifySignature(process.env.WEBHOOK_SECRET, body, signature)) {
    return Response.json({ error: "Bad signature" }, { status: 401 });
  }

  let event;
  try {
    event = JSON.parse(body);
  } catch {
    return Response.json({ error: "The body must be JSON" }, { status: 400 });
  }

  // A delivery can arrive twice: once only
  const id = request.headers.get("x-delivery-id");
  if (id && !(await recordDelivery(id, String(event.type)))) {
    return Response.json({ duplicate: true });
  }

  if (event.type === "review.flagged") {
    const removed = await removeReview(Number(event.reviewId));
    return Response.json({ received: true, removed });
  }
  // Unknown events: answer 200, no retry
  return Response.json({ received: true, ignored: event.type });
}
