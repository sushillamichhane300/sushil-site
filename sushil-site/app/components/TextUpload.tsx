"use client";

import { useState } from "react";

export default function TextUpload({ onText }: { onText: (text: string) => void }) {
  const [status, setStatus] = useState("");

  async function load(e: React.ChangeEvent<HTMLInputElement>) {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;
    try {
      const bytes = await file.arrayBuffer();
      const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
      if (text.includes("\0")) throw new Error();
      if (text.length > 100000) {
        setStatus("This text is too long (limit 100,000 characters).");
      } else {
        onText(text);
        setStatus("Text added to the box below. Check it, then save the post.");
      }
    } catch {
      setStatus("This is not a plain text file. For PDF or Word, copy the text and paste it below.");
    }
    input.value = "";
  }

  return (
    <label className="block rounded-lg border border-dashed border-slate-600 p-4 text-sm text-slate-300">
      Show a text or code file on the page (replaces the text in the box below)
      <input type="file" onChange={load} className="mt-2 block w-full" />
      <span className="mt-2 block">{status}</span>
    </label>
  );
}
