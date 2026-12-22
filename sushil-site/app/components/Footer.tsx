const links = [
  { label: "Email", href: "mailto:sushillamichhane300@gmail.com" },
  { label: "GitHub", href: "https://github.com/sushillamichhane300" },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 px-6 py-8 text-center text-sm text-slate-400">
      <div className="flex justify-center gap-6">
        {links.map((l) => (
          <a key={l.label} href={l.href} className="hover:text-sky-400">
            {l.label}
          </a>
        ))}
      </div>
      <p className="mt-3">Sushil Lamichhane · Pokhara, Nepal</p>
    </footer>
  );
}
