"use client";

import { useState } from "react";

const field = "w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2";

export default function AddVideo() {
  const [status, setStatus] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("Saving...");
    const res = await fetch("/api/videos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok) form.reset();
    setStatus(res.ok ? "Video added!" : data.error || "Something went wrong");
  }

  return (
    <form onSubmit={handleSubmit} className="mt-10 space-y-4">
      <h2 className="text-2xl font-semibold">Add a video</h2>
      <input name="title" placeholder="Video title" required className={field} />
      <input name="link" placeholder="YouTube link" required className={field} />
      <button type="submit" className="rounded-lg bg-sky-500 px-5 py-2 font-medium hover:bg-sky-400">
        Add video
      </button>
      <p className="text-slate-300">{status}</p>
    </form>
  );
}
