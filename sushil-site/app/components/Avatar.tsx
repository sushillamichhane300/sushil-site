"use client";

import { useEffect, useState } from "react";

export default function Avatar() {
  const [url, setUrl] = useState("");

  useEffect(() => {
    fetch("/api/profile")
      .then((r) => r.json())
      .then((d) => setUrl(d.url || ""))
      .catch(() => {});
  }, []);

  if (!url) return null;

  return (
    <img
      src={url}
      alt="Sushil Lamichhane"
      className="mb-6 h-40 w-40 rounded-full border-4 border-sky-500 object-cover"
    />
  );
}
