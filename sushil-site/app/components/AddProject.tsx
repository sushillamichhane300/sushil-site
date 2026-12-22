"use client";

import { useState } from "react";

const field = "w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2";

export default function AddProject() {
  const [status, setStatus] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("Saving...");
    const res = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    });
    if (res.ok) {
      form.reset();
      setStatus("Project added!");
    } else {
      setStatus(res.status === 401 ? "Wrong password" : "Something went wrong");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-10 space-y-4">
      <h2 className="text-2xl font-semibold">Add a project</h2>
      <input name="password" type="password" placeholder="Admin password" required className={field} />
      <input name="title" placeholder="Project title" required className={field} />
      <textarea name="description" placeholder="Short description" rows={3} required className={field} />
      <button type="submit" className="rounded-lg bg-sky-500 px-5 py-2 font-medium hover:bg-sky-400">
        Add project
      </button>
      <p className="text-slate-300">{status}</p>
    </form>
  );
}
