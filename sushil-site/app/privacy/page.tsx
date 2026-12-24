import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Sushil Lamichhane",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-2xl space-y-4 text-slate-300">
        <h1 className="text-3xl font-bold text-white">Privacy policy</h1>
        <p>Visitors can read this website without creating an account.</p>
        <p>If you use the contact form, the details you enter are used only to read and reply to your message.</p>
        <p>Your browser may store your light or dark theme choice on your own device.</p>
        <p>The site owner connects their own Google Drive to upload teaching files. The site can access only the files it uploads. Visitors&apos; Google accounts are never accessed.</p>
        <p>Google user data is not sold or used for advertising.</p>
        <p>Hosting and storage services used by this site may process technical data needed to run it.</p>
        <p>Questions or deletion requests: sushillamichhane300@gmail.com</p>
      </div>
    </main>
  );
}
