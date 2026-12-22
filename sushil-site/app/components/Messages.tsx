"use client";

import { useState } from "react";

export default function Messages() {
  const [messages, setMessages] = useState<any[]>([]);
  const [status, setStatus] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const password = new FormData(e.currentTarget).get("password");
    setStatus("Loading...");

    const res = await fetch("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = await res.json().catch(() => ({}));

    setMessages(data.messages || []);
    setStatus(
      res.ok ? `${data.messages.length} message(s)` : data.error || "Failed"
    );
  }

  return (
    <section className="mt-10">
      <h2 className="text-2xl font-semibold">Messages</h2>
      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        <input
          name="password"
          type="password"
          placeholder="Admin password"
          required
          className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2"
        />
        <button
          type="submit"
          className="rounded-lg bg-sky-500 px-5 py-2 font-medium hover:bg-sky-400"
        >
          Show messages
        </button>
      </form>
      <p className="mt-4 text-slate-300">{status}</p>
      {messages.map((m) => (
        <div key={m._id} className="mt-4 rounded-lg border border-slate-800 p-4">
          <p className="font-semibold">{m.name}</p>
          <p className="text-sm text-slate-400">
            {m.email} · {new Date(m.createdAt).toLocaleString()}
          </p>
          <p className="mt-2 whitespace-pre-wrap">{m.message}</p>
        </div>
      ))}
    </section>
  );
}
