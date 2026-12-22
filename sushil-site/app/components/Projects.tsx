"use client";

import { useEffect, useState } from "react";

export default function Projects() {
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/projects")
      .then((r) => r.json())
      .then((d) => setItems(d.items || []))
      .catch(() => {});
  }, []);

  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-24">
      <h2 className="text-3xl font-bold">Projects</h2>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {items.map((p) => (
          <div key={p._id} className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <h3 className="text-xl font-semibold">{p.name}</h3>
            <p className="mt-2 break-words text-slate-300">{p.message}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
