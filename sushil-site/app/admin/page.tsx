"use client";

import { useState } from "react";

export default function AdminPage() {
  const [status, setStatus] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    setStatus("Uploading...");
    const res = await fetch("/api/upload", { method: "POST", body: formData });
    const data = await res.json();

    if (res.ok) {
      setStatus(`Done! ${data.uploaded} photo(s) uploaded.`);
      form.reset();
    } else {
      setStatus(data.error || "Something went wrong.");
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-lg">
        <h1 className="text-3xl font-bold">Upload photos</h1>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <input
            name="password"
            type="password"
            placeholder="Admin password"
            required
            className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2"
          />
          <input
            name="files"
            type="file"
            accept="image/*"
            multiple
            required
            className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2"
          />
          <button
            type="submit"
            className="rounded-lg bg-sky-500 px-5 py-2 font-medium hover:bg-sky-400"
          >
            Upload
          </button>
          {status && <p className="text-slate-300">{status}</p>}
        </form>
      </div>
    </main>
  );
}
