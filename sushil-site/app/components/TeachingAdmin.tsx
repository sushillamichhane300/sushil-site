"use client";

import { useEffect, useState } from "react";
import DriveUpload from "./DriveUpload";
import TextUpload from "./TextUpload";

const field = "w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2";

const defaultTypes = [
  "Study Material",
  "Teaching Note",
  "Homework",
  "Student Task / Practical",
  "Assignment / Project",
  "Exam Resource",
  "Educational Document",
];

const empty = {
  id: "",
  title: "",
  type: "",
  course: "",
  subject: "",
  body: "",
  link: "",
  dueDate: "",
  status: "draft",
};

export default function TeachingAdmin() {
  const [items, setItems] = useState<any[]>([]);
  const [form, setForm] = useState(empty);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function call(body?: object) {
    setBusy(true);
    const res = await fetch(
      "/api/teaching",
      body
        ? {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
          }
        : undefined
    );
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) {
      setMessage(data.error || "Something went wrong");
      return false;
    }
    setItems(data.items);
    return true;
  }

  useEffect(() => {
    call();
  }, []);

  const set = (key: keyof typeof empty) => ({
    value: form[key],
    onChange: (e: { target: { value: string } }) =>
      setForm({ ...form, [key]: e.target.value }),
  });

  const known = (key: string, extra: string[] = []) =>
    [...new Set([...extra, ...items.map((i) => i[key]).filter(Boolean)])];

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setMessage("Saving...");
    if (await call(form)) {
      setForm(empty);
      setMessage("Saved");
    }
  }

  function edit(item: any) {
    const next: any = { ...empty };
    for (const key of Object.keys(empty)) next[key] = item[key] || "";
    next.id = item._id;
    setForm(next);
    setMessage("Editing: " + item.title);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <section className="mt-10">
      <h2 className="text-2xl font-semibold">Teaching posts</h2>
      <form onSubmit={save} className="mt-4 space-y-3">
        <input placeholder="Title" required maxLength={150} className={field} {...set("title")} />
        <input placeholder="Type (choose or write a new one)" required maxLength={60} list="types" className={field} {...set("type")} />
        <input placeholder="Class or course (Class 11, BCA 3rd sem)" maxLength={60} list="courses" className={field} {...set("course")} />
        <input placeholder="Subject" maxLength={100} list="subjects" className={field} {...set("subject")} />
        <TextUpload onText={(body) => setForm((f) => ({ ...f, body }))} />
        <textarea placeholder="Text shown on the page (type or paste)" rows={10} maxLength={100000} className={field} {...set("body")} />
        <DriveUpload onDone={(link) => setForm((f) => ({ ...f, link }))} />
        <input placeholder="File link (https://...)" type="url" maxLength={1000} className={field} {...set("link")} />
        <label className="block text-sm text-slate-400">
          Due date (optional)
          <input type="date" className={field} {...set("dueDate")} />
        </label>
        <select aria-label="Status" className={field} {...set("status")}>
          <option value="draft">Draft (hidden)</option>
          <option value="published">Published (everyone can see)</option>
        </select>
        <datalist id="types">{known("type", defaultTypes).map((o) => <option key={o} value={o} />)}</datalist>
        <datalist id="courses">{known("course", ["Class 11", "Class 12", "BCA"]).map((o) => <option key={o} value={o} />)}</datalist>
        <datalist id="subjects">{known("subject").map((o) => <option key={o} value={o} />)}</datalist>
        <button disabled={busy} className="rounded-lg bg-sky-500 px-5 py-2 font-medium hover:bg-sky-400 disabled:opacity-50">
          {form.id ? "Save changes" : "Add post"}
        </button>
        {form.id && (
          <button type="button" onClick={() => { setForm(empty); setMessage(""); }} className="ml-4 text-slate-400 hover:underline">
            Cancel
          </button>
        )}
        <p className="text-slate-300">{message}</p>
      </form>

      {items.map((item) => (
        <div key={item._id} className="mt-4 rounded-lg border border-slate-800 p-4">
          <p className="font-semibold">{item.title}</p>
          <p className="text-sm text-slate-400">
            {item.type} · {item.status === "published" ? "Published" : "Draft"}
          </p>
          <button onClick={() => edit(item)} className="mt-2 mr-4 text-sm text-sky-400 hover:underline">
            Edit
          </button>
          <button
            onClick={() => confirm("Delete this post?") && call({ action: "delete", id: item._id })}
            className="text-sm text-red-400 hover:underline"
          >
            Delete
          </button>
        </div>
      ))}
    </section>
  );
}
