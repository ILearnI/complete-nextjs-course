"use server";

import { revalidatePath, updateTag } from "next/cache";
import { mkdir, writeFile } from "node:fs/promises";
import { EXTENSIONS, checkPhoto } from "@/lib/upload";
import { redirect } from "next/navigation";
import { z } from "zod";
import { messageSchema } from "@/lib/message-schema";

const API = "http://localhost:4002";

export async function sendMessage(prevState, formData) {
  const input = {
    name: formData.get("name"),
    text: formData.get("text"),
    topic: formData.get("topic"),
    source: formData.get("source"),
    // An unchecked box sends nothing
    updates: formData.get("updates") === "on",
  };
  const parsed = messageSchema.safeParse(input);

  // Stop here when the input is not valid
  if (!parsed.success) {
    return {
      errors: z.flattenError(parsed.error).fieldErrors,
      // Give back what the visitor typed
      values: { name: input.name, text: input.text },
    };
  }

  await fetch(`${API}/messages?delay=1500`, { method: "POST", body: JSON.stringify(parsed.data) });
  // Refresh the data shown on the contact page
  revalidatePath("/contact");
  return { errors: {}, values: {}, sent: true };
}

export async function likeTrail(slug) {
  const response = await fetch(`${API}/likes?slug=${slug}&delay=1500`, { method: "POST" });
  if (!response.ok) return { ok: false };
  updateTag("likes");
  return { ok: true };
}

export async function suggestTrail(formData) {
  const name = String(formData.get("name") ?? "").trim();
  const photo = formData.get("photo");
  const problem = checkPhoto(photo);
  if (problem) redirect(`/suggest?error=${problem}`);
  const response = await fetch(`${API}/suggestions`, {
    method: "POST",
    body: JSON.stringify({ name }),
  });
  const suggestion = await response.json();
  // Our own file name: never trust the visitor's
  const file = `${suggestion.id}.${EXTENSIONS[photo.type]}`;
  await mkdir("uploads", { recursive: true });
  await writeFile(`uploads/${file}`, Buffer.from(await photo.arrayBuffer()));
  redirect(`/suggestions/${suggestion.id}`);
}

export async function greet(prevState, formData) {
  return `Thanks, ${formData.get("name")}!`;
}
