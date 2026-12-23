"use client";

import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    setStatus("Sending...");
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      setStatus("Thank you! Your message was sent.");
      form.reset();
    } else {
      const result = await res.json().catch(() => ({}));
      setStatus(result.error || "Sorry, something went wrong. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 max-w-lg space-y-4">
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <input
        name="name"
        maxLength={100}
        placeholder="Your name"
        required
        className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2"
      />
      <input
        name="email"
        type="email"
        maxLength={200}
        placeholder="Your email"
        required
        className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2"
      />
      <textarea
        name="message"
        maxLength={3000}
        placeholder="Your message"
        rows={4}
        required
        className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2"
      />
      <button
        type="submit"
        className="rounded-lg bg-sky-500 px-5 py-2 font-medium hover:bg-sky-400"
      >
        Send message
      </button>
      {status && <p className="text-slate-300">{status}</p>}
    </form>
  );
}