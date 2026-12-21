import { cacheLife } from "next/cache";

const KEY = process.env.GOOGLE_API_KEY || "";
export const PARENT_IDS = (
  process.env.DRIVE_FOLDER_IDS ||
  process.env.DRIVE_FOLDER_ID ||
  ""
)
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

type DriveFile = { id: string; name: string };

async function driveList(q: string, pageSize = 100): Promise<DriveFile[]> {
  const params = new URLSearchParams({
    q,
    fields: "files(id,name)",
    pageSize: String(pageSize),
    orderBy: "name",
    key: KEY,
  });
  const res = await fetch(`https://www.googleapis.com/drive/v3/files?${params}`);
  if (!res.ok) return [];
  const data = await res.json();
  return data.files || [];
}

export function thumb(id: string, width: number) {
  return `https://drive.google.com/thumbnail?id=${id}&sz=w${width}`;
}

const FOLDER = "mimeType = 'application/vnd.google-apps.folder'";
const IMAGE = "mimeType contains 'image/'";

export type Album = {
  id: string;
  name: string;
  count: number;
  cover: string | null;
};

export async function getAlbums(): Promise<Album[]> {
  "use cache";
  cacheLife("minutes");

  const albums: Album[] = [];

  for (const parent of PARENT_IDS) {
    const folders = await driveList(
      `'${parent}' in parents and ${FOLDER} and trashed = false`
    );
    for (const f of folders) {
      const images = await driveList(
        `'${f.id}' in parents and ${IMAGE} and trashed = false`,
        1000
      );
      albums.push({
        id: f.id,
        name: f.name,
        count: images.length,
        cover: images[0] ? thumb(images[0].id, 800) : null,
      });
    }

    const loose = await driveList(
      `'${parent}' in parents and ${IMAGE} and trashed = false`,
      1000
    );
    if (loose.length > 0) {
      albums.push({
        id: parent,
        name: "Other photos",
        count: loose.length,
        cover: thumb(loose[0].id, 800),
      });
    }
  }

  return albums;
}

export async function getAlbum(id: string) {
  "use cache";
  cacheLife("minutes");

  if (!/^[A-Za-z0-9_-]+$/.test(id)) return null;

  let name = "Other photos";

  if (!PARENT_IDS.includes(id)) {
    const params = new URLSearchParams({ fields: "name,parents", key: KEY });
    const res = await fetch(
      `https://www.googleapis.com/drive/v3/files/${id}?${params}`
    );
    if (!res.ok) return null;
    const info = await res.json();
    const allowed = (info.parents || []).some((p: string) =>
      PARENT_IDS.includes(p)
    );
    if (!allowed) return null;
    name = info.name;
  }

  const images = await driveList(
    `'${id}' in parents and ${IMAGE} and trashed = false`,
    1000
  );

  return {
    name,
    photos: images.map((i) => ({ id: i.id, url: thumb(i.id, 1600) })),
  };
}
