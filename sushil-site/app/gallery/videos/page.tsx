"use client";

import { useEffect, useState } from "react";

export default function VideosPage() {
  const [videos, setVideos] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/videos")
      .then((r) => r.json())
      .then((d) => setVideos(d.items || []))
      .catch(() => {});
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-5xl">
        <a href="/gallery" className="text-sky-400 hover:underline">
          ← All albums
        </a>
        <h1 className="mt-4 text-4xl font-bold">Videos</h1>
        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          {videos.map((v) => (
            <div key={v._id}>
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}`}
                title={v.name}
                allowFullScreen
                className="aspect-video w-full rounded-lg"
              />
              <h2 className="mt-2 font-semibold">{v.name}</h2>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
