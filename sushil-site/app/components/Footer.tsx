import { FaEnvelope, FaGithub, FaFacebook, FaInstagram, FaYoutube, FaLinkedin, FaTiktok, FaXTwitter } from "react-icons/fa6";

// Paste your links between the quotes
const links = [
  { label: "Email", href: "mailto:sushillamichhane300@gmail.com", Icon: FaEnvelope },
  { label: "GitHub", href: "https://github.com/sushillamichhane300", Icon: FaGithub },
  { label: "Facebook", href: "", Icon: FaFacebook },
  { label: "Instagram", href: "", Icon: FaInstagram },
  { label: "YouTube", href: "", Icon: FaYoutube },
  { label: "LinkedIn", href: "", Icon: FaLinkedin },
  { label: "TikTok", href: "", Icon: FaTiktok },
  { label: "X", href: "", Icon: FaXTwitter },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 px-6 py-8 text-center text-sm text-slate-400">
      <div className="flex flex-wrap justify-center gap-6">
        {links
          .filter((l) => l.href)
          .map(({ label, href, Icon }) => (
            <a key={label} href={href} aria-label={label} title={label} className="hover:text-sky-400">
              <Icon size={26} />
            </a>
          ))}
      </div>
      <p className="mt-3">Sushil Lamichhane · Pokhara, Nepal</p>
    </footer>
  );
}
