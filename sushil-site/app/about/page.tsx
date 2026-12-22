const sections = [
  {
    heading: "Education",
    items: [
      {
        title: "Master's in Computer Science (ongoing)",
        place: "Nepal College of Information Technology, Balkumari",
      },
      {
        title: "BSc CSIT (Computer Science and Information Technology)",
        place: "Mount Annapurna Campus, Pokhara",
      },
    ],
  },
  {
    heading: "Work Experience",
    items: [
      {
        title: "Part-time Computer Science Lecturer (since 2020)",
        place:
          "Teaching computer-related subjects at +2 and Bachelor level, currently in Kathmandu",
      },
      {
        title: "Backend and QA Intern",
        place:
          "Brand Builder. Completed as part of my Bachelor's degree, using the MERN stack",
      },
    ],
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-3xl">
        <a href="/" className="text-sky-400 hover:underline">
          ← Back home
        </a>
        <h1 className="mt-4 text-4xl font-bold">About me</h1>
        <p className="mt-4 text-lg text-slate-300">
          I am Sushil Lamichhane from Pokhara. I teach computer science, build
          web applications, and enjoy photography and videography.
        </p>

        <div className="mt-6"><a href="/api/cv" target="_blank" className="inline-block rounded-lg border border-slate-600 px-5 py-2 font-medium hover:bg-slate-800">
            View CV
          </a>
          </div>
        {sections.map((section) => (
          <section key={section.heading} className="mt-10">
            <h2 className="text-2xl font-semibold">{section.heading}</h2>
            <div className="mt-6 space-y-6 border-l border-slate-700 pl-6">
              {section.items.map((item) => (
                <div key={item.title}>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-slate-400">{item.place}</p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
