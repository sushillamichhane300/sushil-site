import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { API, google, token } from "@/lib/googleDrive";

const FOLDER = "Site Uploads";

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
    const file = await google(`${API}/${id}?fields=webViewLink`, auth);
    return NextResponse.json({ link: file.webViewLink });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
