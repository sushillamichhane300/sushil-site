import Avatar from "./components/Avatar";
import Projects from "./components/Projects";
import ContactForm from "./components/ContactForm";
import LatestTeaching from "./components/LatestTeaching";
import { Suspense } from "react";

export default function Home() {
  return (
    <main className="bg-slate-950 text-white">
      {/* Hero */}
      <section className="min-h-[75vh] flex flex-col items-center justify-center bg-gradient-to-b from-slate-900 to-slate-950 px-6 py-16 text-center">
        <Avatar />
        <p className="text-sm uppercase tracking-widest text-sky-400">
          Pokhara, Nepal
        </p>
        <h1 className="mt-3 text-4xl font-bold sm:text-6xl">
          Sushil Lamichhane
        </h1>
        <p className="mt-4 max-w-xl text-lg text-slate-300">
          Computer science lecturer, MERN developer, and photographer.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href="#projects"
            className="rounded-lg bg-sky-500 px-5 py-2 font-medium hover:bg-sky-400"
          >
            View Projects
          </a>
          <a
            href="/about"
            className="rounded-lg border border-slate-600 px-5 py-2 font-medium hover:bg-slate-800"
          >
            About
          </a>
          <a href="/api/cv" target="_blank" className="inline-block rounded-lg border border-slate-600 px-5 py-2 font-medium hover:bg-slate-800">
            View CV
          </a>
          <a
            href="#contact"
            className="rounded-lg border border-slate-600 px-5 py-2 font-medium hover:bg-slate-800"
          >
            Contact
          </a>
          <a
            href="/gallery"
            className="rounded-lg border border-slate-600 px-5 py-2 font-medium hover:bg-slate-800"
          >
            Gallery
          </a>
         
        </div>
      </section>

      {/* Projects */}
      {/* Projects */}
        <Suspense fallback={null}><LatestTeaching /></Suspense>
      <Projects />

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-5xl px-6 py-24">
  <h2 className="text-3xl font-bold">Contact</h2>
  <p className="mt-4 text-slate-300">Email: sushillamichhane300@gmail.com</p>
  <ContactForm />
</section>
    </main>
  );
}