"use client";

import { useState } from "react";

export default function ContactNote() {
  const [note, setNote] = useState("");

  // React 19: a function as the action
  function hello(formData) {
    setNote(`Thanks, ${formData.get("name")}!`);
  }

  return (
    <form action={hello} id="note-form" className="mt-6 flex items-center gap-2">
      <input name="name" placeholder="Your name" className="rounded-lg border bg-surface px-3 py-2" />
      <button type="submit" className="rounded-lg border px-4 py-2">
        Say hello
      </button>
      {note && <span>{note}</span>}
    </form>
  );
}
