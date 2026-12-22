"use client";
import AddProject from "../components/AddProject";
import Manage from "../components/Manage";

import { useState } from "react";

const field =
  "w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2";

function UploadForm({
  title,
  url,
  name,
  accept,
  multiple,
}: {
  title: string;
  url: string;
  name: string;
  accept: string;
  multiple?: boolean;
}) {
  const [status, setStatus] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("Uploading...");
    try {
      const res = await fetch(url, { method: "POST", body: new FormData(form) });
      const data = await res.json();
      if (res.ok) {
        setStatus("Done!");
        form.reset();
      } else {
        setStatus(data.error || "Something went wrong.");
      }
    } catch {
      setStatus("Upload failed.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-10 space-y-4">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <input name="password" type="password" placeholder="Admin password" required className={field} />
      <input name={name} type="file" accept={accept} multiple={multiple} required className={field} />
      <button type="submit" className="rounded-lg bg-sky-500 px-5 py-2 font-medium hover:bg-sky-400">
        Upload
      </button>
      {status && <p className="text-slate-300">{status}</p>}
    </form>
  );
}

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-lg">
        <h1 className="text-3xl font-bold">Admin</h1>
        <UploadForm title="Upload photos" url="/api/upload" name="files" accept="image/*" multiple />
        <UploadForm title="Profile photo" url="/api/profile" name="photo" accept="image/*" />
        <UploadForm title="Upload or replace CV" url="/api/cv" name="cv" accept="application/pdf" />
        <Manage title="Messages" url="/api/messages" />
        <Manage title="Uploaded photos" url="/api/photos" />
        <AddProject />
        <Manage title="Projects" url="/api/projects" />
      </div>
    </main>
  );
}
