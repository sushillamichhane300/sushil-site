const videos: { id: string; title: string }[] = [
  // { id: "YOUTUBE_VIDEO_ID", title: "Trip to Mustang" },
];

export default function VideosPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-5xl">
        <a href="/gallery" className="text-sky-400 hover:underline">
          ← All albums
        </a>
        <h1 className="mt-4 text-4xl font-bold">Videos</h1>

        {videos.length === 0 ? (
          <p className="mt-10 text-slate-400">Videos coming soon.</p>
        ) : (
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            {videos.map((v) => (
              <div key={v.id}>
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${v.id}`}
                  title={v.title}
                  allowFullScreen
                  className="aspect-video w-full rounded-lg"
                />
                <h2 className="mt-2 font-semibold">{v.title}</h2>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
