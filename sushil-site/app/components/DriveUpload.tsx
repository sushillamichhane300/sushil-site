"use client";

import { useState } from "react";

export default function DriveUpload({ onDone }: { onDone: (link: string) => void }) {
  const [status, setStatus] = useState("");

  async function api(body: object) {
    const res = await fetch("/api/drive", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "Upload failed");
    return data;
  }

  async function upload(e: React.ChangeEvent<HTMLInputElement>) {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;
    setStatus("Uploading... please wait");
    try {
      const type = file.type || "application/octet-stream";
      const { uploadUrl } = await api({ action: "start", name: file.name, type });
      const res = await fetch(uploadUrl, { method: "PUT", headers: { "Content-Type": type }, body: file });
      if (!res.ok) throw new Error("Upload to Drive failed");
      const { id } = await res.json();
      const { link } = await api({ action: "finish", id });
      onDone(link);
      setStatus("Uploaded. The link is filled in below.");
    } catch (error: any) {
      setStatus(error.message);
    }
    input.value = "";
  }

  return (
    <label className="block rounded-lg border border-dashed border-slate-600 p-4 text-sm text-slate-300">
      Upload a file to Drive (private until you publish the post)
      <input type="file" onChange={upload} className="mt-2 block w-full" />
      <span className="mt-2 block">{status}</span>
    </label>
  );
}
