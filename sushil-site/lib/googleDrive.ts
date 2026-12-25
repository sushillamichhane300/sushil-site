export const API = "https://www.googleapis.com/drive/v3/files";

export async function token() {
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

export async function google(url: string, auth: string, body?: object) {
  const res = await fetch(url, {
    method: body ? "POST" : "GET",
    headers: { Authorization: auth, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();
  if (!res.ok) {
    const error = new Error(data.error?.message || "Google Drive error");
    throw Object.assign(error, { status: res.status });
  }
  return data;
}

// Makes an uploaded file open to anyone with its link.
// Links to files this site did not upload are left unchanged.
export async function share(link: string) {
  const id = link.match(
    /^https:\/\/(?:drive|docs)\.google\.com\/.*?(?:\/d\/|[?&]id=)([\w-]+)/
  )?.[1];
  if (!id) return;
  const auth = "Bearer " + (await token());
  try {
    await google(`${API}/${id}/permissions`, auth, { role: "reader", type: "anyone" });
  } catch (error: any) {
    if (error.status !== 404) throw error;
  }
}
