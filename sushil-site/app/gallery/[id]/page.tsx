import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getAlbum } from "@/lib/drive";

export default function AlbumPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={<main className="min-h-screen bg-slate-950 p-16 text-white">Loading...</main>}
    >
      <AlbumContent params={params} />
    </Suspense>
  );
}

async function AlbumContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const album = await getAlbum(id);
  if (!album) notFound();

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-6xl">
        <a href="/gallery" className="text-sky-400 hover:underline">
          ← All albums
        </a>
        <h1 className="mt-4 text-4xl font-bold">{album.name}</h1>
        <p className="mt-2 text-slate-400">{album.photos.length} photos</p>

        <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {album.photos.map((p: { id: string; url: string }) => (
            <img
              key={p.id}
              src={p.url}
              alt={album.name}
              referrerPolicy="no-referrer"
              loading="lazy"
              className="mb-4 w-full rounded-lg"
            />
          ))}
        </div>
      </div>
    </main>
  );
}
