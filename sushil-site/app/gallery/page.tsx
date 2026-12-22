import { getAlbums } from "@/lib/drive";

export default async function GalleryPage() {
  const albums = await getAlbums();

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-6xl">
        <a href="/" className="text-sky-400 hover:underline">
          ← Back home
        </a>
        <h1 className="mt-4 text-4xl font-bold">Gallery</h1>
        <p className="mt-2 text-slate-300">Albums from Pokhara and Nepal.</p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <a
            href="/gallery/uploads"
            className="group overflow-hidden rounded-xl border border-slate-800 bg-slate-900"
          >
            <div className="flex h-56 items-center justify-center bg-gradient-to-br from-sky-600 to-slate-800 text-5xl">
              📷
            </div>
            <div className="p-4">
              <h2 className="text-xl font-semibold">Uploaded photos</h2>
              <p className="text-sm text-slate-400">Latest uploads</p>
            </div>
          </a>

          <a
            href="/gallery/videos"
            className="group overflow-hidden rounded-xl border border-slate-800 bg-slate-900"
          >
            <div className="flex h-56 items-center justify-center bg-gradient-to-br from-rose-600 to-slate-800 text-5xl">
              🎬
            </div>
            <div className="p-4">
              <h2 className="text-xl font-semibold">Videos</h2>
              <p className="text-sm text-slate-400">My videography</p>
            </div>
          </a>

          {albums.map((a) => (
            <a
              key={a.id}
              href={`/gallery/${a.id}`}
              className="group overflow-hidden rounded-xl border border-slate-800 bg-slate-900"
            >
              {a.cover ? (
                <img
                  src={a.cover}
                  alt={a.name}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-56 w-full object-cover transition group-hover:scale-105"
                />
              ) : (
                <div className="h-56 bg-slate-800" />
              )}
              <div className="p-4">
                <h2 className="text-xl font-semibold">{a.name}</h2>
                <p className="text-sm text-slate-400">{a.count} photos</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}
