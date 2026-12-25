"use client";

import { useEffect, useState } from "react";
import Manage from "../components/Manage";
import AddProject from "../components/AddProject";
import TeachingAdmin from "../components/TeachingAdmin";
import AddVideo from "../components/AddVideo";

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
      
      <input name={name} type="file" accept={accept} multiple={multiple} required className={field} />
      <button type="submit" className="rounded-lg bg-sky-500 px-5 py-2 font-medium hover:bg-sky-400">
        Upload
      </button>
      {status && <p className="text-slate-300">{status}</p>}
    </form>
  );
}

const tasks = [
  { icon: "📚", title: "Teaching", view: <TeachingAdmin /> },
  { icon: "🎬", title: "Add video", view: <AddVideo /> },
  { icon: "📺", title: "Manage videos", view: <Manage title="Videos" url="/api/videos" /> },
  {
    icon: "🙂",
    title: "Profile photo",
    view: <UploadForm title="Profile photo" url="/api/profile" name="photo" accept="image/*" />,
  },
  {
    icon: "📷",
    title: "Upload photos",
    view: <UploadForm title="Upload photos" url="/api/upload" name="files" accept="image/*" multiple />,
  },
  {
    icon: "🖼️",
    title: "Manage photos",
    view: <Manage title="Uploaded photos" url="/api/photos" />,
  },
  {
    icon: "📄",
    title: "Upload CV",
    view: <UploadForm title="Upload or replace CV" url="/api/cv" name="cv" accept="application/pdf" />,
  },
  {
    icon: "➕",
    title: "Add project",
    view: <AddProject />,
  },
  {
    icon: "🗂️",
    title: "Manage projects",
    view: <Manage title="Projects" url="/api/projects" />,
  },
  {
    icon: "✉️",
    title: "Messages",
    view: <Manage title="Messages" url="/api/messages" />,
  },
];

function Dashboard() {
  const [active, setActive] = useState("");
  const task = tasks.find((t) => t.title === active);

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold">Admin dashboard</h1>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {tasks.map((t) => (
            <button
              key={t.title}
              onClick={() => setActive(t.title)}
              className={`rounded-xl border p-4 text-center hover:border-sky-400 ${
                active === t.title
                  ? "border-sky-500 bg-slate-800"
                  : "border-slate-800 bg-slate-900"
              }`}
            >
              <span className="block text-3xl">{t.icon}</span>
              <span className="mt-2 block text-sm font-medium">{t.title}</span>
            </button>
          ))}
        </div>

        {task ? (
          <div key={task.title}>{task.view}</div>
        ) : (
          <p className="mt-10 text-slate-400">Choose a task above.</p>
        )}
      </div>
    </main>
  );
}

export default function AdminPage() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/login")
      .then((r) => r.json())
      .then((d) => setLoggedIn(d.loggedIn));
  }, []);

  async function login(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))),
    });
    const data = await res.json().catch(() => ({}));
    setLoggedIn(res.ok);
    setError(res.ok ? "" : data.error || "Login failed");
  }

  async function logout() {
    await fetch("/api/login", { method: "DELETE" });
    setLoggedIn(false);
  }

  if (loggedIn) {
    return (
      <div className="bg-slate-950 text-white">
        <div className="mx-auto max-w-3xl px-6 pt-4 text-right">
          <a href="/api/backup" className="mr-4 text-sky-400 hover:underline">Download backup</a>
          <button onClick={logout} className="text-red-400 hover:underline">
            Log out
          </button>
        </div>
        <Dashboard />
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <form onSubmit={login} className="mx-auto max-w-sm space-y-4">
        <h1 className="text-3xl font-bold">Admin login</h1>
        <input name="password" type="password" placeholder="Admin password" required className={field} />
        <button type="submit" className="rounded-lg bg-sky-500 px-5 py-2 font-medium hover:bg-sky-400">
          Log in
        </button>
        {error && <p className="text-red-400">{error}</p>}
      </form>
    </main>
  );
}
