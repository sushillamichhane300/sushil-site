import { cacheLife } from "next/cache";
import cloudinary from "@/lib/cloudinary";

async function getPhotos() {
  "use cache";
  cacheLife("minutes");

  const result = await cloudinary.search
    .expression("tags:portfolio AND resource_type:image")
    .sort_by("created_at", "desc")
    .max_results(60)
    .execute();

  return result.resources.map((r: any) => ({
    id: r.public_id as string,
    url: r.secure_url as string,
  }));
}

export default async function GalleryPage() {
  const photos = await getPhotos();

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-6xl">
        <a href="/" className="text-sky-400 hover:underline">
          ← Back home
        </a>
        <h1 className="mt-4 text-4xl font-bold">Photo Gallery</h1>
        <p className="mt-2 text-slate-300">Moments from Pokhara and Nepal.</p>

        {photos.length === 0 ? (
          <p className="mt-10 text-slate-400">No photos yet.</p>
        ) : (
          <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
            {photos.map((p: { id: string; url: string }) => (
              <img
                key={p.id}
                src={p.url}
                alt="Photograph by Sushil Lamichhane"
                loading="lazy"
                className="mb-4 w-full rounded-lg"
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
