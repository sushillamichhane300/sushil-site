"use client";

export default function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }

  return (
    <button type="button" onClick={toggle} aria-label="Change light or dark mode" title="Light or dark mode" className="rounded-full border border-slate-700 px-2 py-1 text-base">
      <span className="[[data-theme=light]_&]:hidden">☀️</span>
      <span className="hidden [[data-theme=light]_&]:inline">🌙</span>
    </button>
  );
}
