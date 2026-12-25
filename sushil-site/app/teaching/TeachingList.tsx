"use client";

import { useState } from "react";

export type Post = {
  id: string;
  title: string;
  type: string;
  course: string;
  subject: string;
  body: string;
  link: string;
  dueDate: string;
  date: string;
};

const field = "rounded-lg border border-slate-700 bg-slate-900 px-4 py-2";

export default function TeachingList({ posts }: { posts: Post[] }) {
  const [type, setType] = useState("");
  const [course, setCourse] = useState("");
  const [search, setSearch] = useState("");

  const options = (key: "type" | "course") =>
    [...new Set(posts.map((p) => p[key]).filter(Boolean))].sort();

  const shown = posts.filter(
    (p) =>
      (!type || p.type === type) &&
      (!course || p.course === course) &&
      `${p.title} ${p.subject} ${p.body}`
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <>
      <div className="mt-8 flex flex-wrap gap-3">
        <input aria-label="Search" placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)} className={field} />
        <select aria-label="Type" value={type} onChange={(e) => setType(e.target.value)} className={field}>
          <option value="">All types</option>
          {options("type").map((o) => <option key={o}>{o}</option>)}
        </select>
        <select aria-label="Class or course" value={course} onChange={(e) => setCourse(e.target.value)} className={field}>
          <option value="">All classes</option>
          {options("course").map((o) => <option key={o}>{o}</option>)}
        </select>
      </div>

      {shown.length === 0 && <p className="mt-10 text-slate-400">Nothing to show yet.</p>}

      <div className="mt-8 space-y-4">
        {shown.map((p) => (
          <article key={p.id} className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-sky-400">
              {[p.type, p.course, p.subject].filter(Boolean).join(" · ")}
            </p>
            <h2 className="mt-1 text-xl font-semibold">
              <a href={`/teaching/${p.id}`} className="hover:text-sky-400">{p.title}</a>
            </h2>
            <p className="text-sm text-slate-400">
              {p.date}
              {p.dueDate && ` · Due ${p.dueDate}`}
            </p>
            {p.body && <p className="select-none mt-3 line-clamp-3 whitespace-pre-wrap break-words text-slate-300">{p.body}</p>}
            {p.body && (
              <a href={`/teaching/${p.id}`} className="mt-2 mr-4 inline-block text-sky-400 hover:underline">Read full text</a>
            )}
            {p.link && (
              <a href={p.link} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block rounded-lg bg-sky-500 px-4 py-2 font-medium hover:bg-sky-400">
                Open file
              </a>
            )}
          </article>
        ))}
      </div>
    </>
  );
}
