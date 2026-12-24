"use client";

import { useEffect } from "react";

const query = "(prefers-color-scheme: light)";
const systemTheme = () => (matchMedia(query).matches ? "light" : "dark");

export default function ThemeToggle() {
  useEffect(() => {
    const media = matchMedia(query);
    function follow() {
      try {
        if (localStorage.getItem("theme")) return;
      } catch {}
      document.documentElement.dataset.theme = systemTheme();
    }
    media.addEventListener("change", follow);
    return () => media.removeEventListener("change", follow);
  }, []);

  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      if (next === systemTheme()) localStorage.removeItem("theme");
      else localStorage.setItem("theme", next);
    } catch {}
  }

  return (
    <button type="button" onClick={toggle} aria-label="Change light or dark mode" title="Light or dark mode" className="rounded-full border border-slate-700 px-2 py-1 text-base">
      <span className="[[data-theme=light]_&]:hidden">☀️</span>
      <span className="hidden [[data-theme=light]_&]:inline">🌙</span>
    </button>
  );
}
