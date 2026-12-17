import { sendMessage } from "@/app/actions";

export default function MessageForm() {
  return (
    <form action={sendMessage} id="message-form" className="mt-6 space-y-2">
      <input name="name" placeholder="Your name" className="block rounded-lg border bg-surface px-3 py-2" />
      <textarea name="text" placeholder="Your message" className="block w-full rounded-lg border bg-surface px-3 py-2" />
      <select name="topic" className="block rounded-lg border bg-surface px-3 py-2">
        <option value="trails">Trails</option>
        <option value="weather">Weather</option>
        <option value="other">Other</option>
      </select>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="updates" /> Send me news
      </label>
      <input type="hidden" name="source" value="contact-page" />
      <button type="submit" className="rounded-lg bg-brand-500 px-4 py-2 text-white">
        Send
      </button>
    </form>
  );
}
