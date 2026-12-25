import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";

const API = "https://www.googleapis.com/drive/v3/files";
const FOLDER = "Site Uploads";

async function token() {
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    body: new URLSearchParams({
      client_id: process.env.GOOGLE_CLIENT_ID || "",
      client_secret: process.env.GOOGLE_CLIENT_SECRET || "",
      refresh_token: process.env.GOOGLE_REFRESH_TOKEN || "",
      grant_type: "refresh_token",
    }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error("Google sign-in failed: " + data.error);
  return data.access_token as string;
}

async function google(url: string, auth: string, body?: object) {
  const res = await fetch(url, {
    method: body ? "POST" : "GET",
    headers: { Authorization: auth, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error?.message || "Google Drive error");
  return data;
}

async function folderId(auth: string) {
  const q = `name='${FOLDER}' and mimeType='application/vnd.google-apps.folder' and trashed=false`;
  const found = await google(`${API}?q=${encodeURIComponent(q)}`, auth);
  if (found.files.length) return found.files[0].id;
  const made = await google(API, auth, {
    name: FOLDER,
    mimeType: "application/vnd.google-apps.folder",
  });
  return made.id;
}

export async function POST(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Please log in" }, { status: 401 });
  }
  try {
    const input = await request.json();
    const auth = "Bearer " + (await token());

    if (input.action === "start") {
      const res = await fetch(
        "https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable",
        {
          method: "POST",
          headers: {
            Authorization: auth,
            "Content-Type": "application/json",
            "X-Upload-Content-Type": input.type,
            Origin: request.headers.get("origin") || "",
          },
          body: JSON.stringify({ name: input.name, parents: [await folderId(auth)] }),
        }
      );
      const uploadUrl = res.headers.get("location");
      if (!res.ok || !uploadUrl) throw new Error("Could not start the upload");
      return NextResponse.json({ uploadUrl });
    }

    const id = encodeURIComponent(input.id);
    await google(`${API}/${id}/permissions`, auth, { role: "reader", type: "anyone" });
    const file = await google(`${API}/${id}?fields=webViewLink`, auth);
    return NextResponse.json({ link: file.webViewLink });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
