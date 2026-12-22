"use client";

import { useState } from "react";

export default function Manage({ title, url }: { title: string; url: string }) {
  const [password, setPassword] = useState("");
  const [items, setItems] = useState<any[]>([]);
  const [status, setStatus] = useState("");

  async function load(deleteId?: string) {
    setStatus("Loading...");
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password, deleteId }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) return setStatus(data.error || "Something went wrong");
    setItems(data.items);
    setStatus(`${data.items.length} item(s)`);
  }

  return (
    <section className="mt-10">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <input
        type="password"
        placeholder="Admin password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="mt-4 w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2"
      />
      <button
        onClick={() => load()}
        className="mt-4 rounded-lg bg-sky-500 px-5 py-2 font-medium hover:bg-sky-400"
      >
        Show
      </button>
      <p className="mt-4 text-slate-300">{status}</p>

      {items.map((item) => (
        <div key={item._id} className="mt-4 rounded-lg border border-slate-800 p-4">
          {item.url ? (
            <img src={item.url} alt="" className="w-40 rounded" />
          ) : (
            <>
              <p className="font-semibold">{item.name}</p>
              <p className="text-sm text-slate-400">{item.email}</p>
              <p className="mt-2 whitespace-pre-wrap">{item.message}</p>
            </>
          )}
          <button
            onClick={() => confirm("Delete this?") && load(item._id)}
            className="mt-3 text-sm text-red-400 hover:underline"
          >
            Delete
          </button>
        </div>
      ))}
    </section>
  );
}
