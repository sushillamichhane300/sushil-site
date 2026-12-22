import ContactForm from "./components/ContactForm";

export default function Home() {
  return (
    <main className="bg-slate-950 text-white">
      {/* Hero */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <p className="text-sm uppercase tracking-widest text-sky-400">
          Pokhara, Nepal
        </p>
        <h1 className="mt-3 text-4xl font-bold sm:text-6xl">
          Sushil Lamichhane
        </h1>
        <p className="mt-4 max-w-xl text-lg text-slate-300">
          Computer science teacher, MERN developer, and photographer.
        </p>
        <div className="mt-8 flex gap-4">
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
        <section id="projects" className="mx-auto max-w-5xl px-6 py-24">
          <h2 className="text-3xl font-bold">Projects</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
              <h3 className="text-xl font-semibold">
                Tourism Recommendation System
              </h3>
              <p className="mt-2 text-slate-300">
                A degree project that recommends tourist places in Nepal based on
                what each traveler prefers.
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
              <h3 className="text-xl font-semibold">Backend and QA Internship</h3>
              <p className="mt-2 text-slate-300">
                Built backend features with the MERN stack and tested them as a QA
                intern at Brand Builder.
              </p>
            </div>
          </div>
        </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-5xl px-6 py-24">
  <h2 className="text-3xl font-bold">Contact</h2>
  <p className="mt-4 text-slate-300">Email: sushillamichhane300@gmail.com</p>
  <ContactForm />
</section>
    </main>
  );
}