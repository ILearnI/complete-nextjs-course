"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { messageSchema } from "@/lib/message-schema";

const API = "http://localhost:4002";

export async function sendMessage(formData) {
  const parsed = messageSchema.safeParse({
    name: formData.get("name"),
    text: formData.get("text"),
    topic: formData.get("topic"),
    source: formData.get("source"),
    // An unchecked box sends nothing
    updates: formData.get("updates") === "on",
  });

  // Stop here when the input is not valid
  if (!parsed.success) {
    return { ok: false, errors: z.flattenError(parsed.error).fieldErrors };
  }

  await fetch(`${API}/messages`, { method: "POST", body: JSON.stringify(parsed.data) });
  // Refresh the data shown on the contact page
  revalidatePath("/contact");
}
