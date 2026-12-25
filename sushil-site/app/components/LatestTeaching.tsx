import { connection } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Teaching from "@/models/Teaching";

export default async function LatestTeaching() {
  await connection();
  let posts: any[] = [];
  try {
    await connectDB();
    posts = await Teaching.find({ status: "published" })
      .sort({ publishedAt: -1 })
      .limit(3)
      .lean();
  } catch (error) {
    console.error(error);
  }
  if (posts.length === 0) return null;

  return (
    <section className="mx-auto w-full max-w-5xl px-6 py-16">
      <h2 className="text-3xl font-bold">Latest from my classes</h2>
      <ul className="mt-6 divide-y divide-slate-800 border-y border-slate-800">
        {posts.map((p) => (
          <li key={String(p._id)}>
            <a href={`/teaching/${p._id}`} className="block py-4 hover:text-sky-400">
              <span className="block text-lg font-semibold">{p.title}</span>
              <span className="block text-sm text-slate-400">
                {[p.type, p.course, p.subject].filter(Boolean).join(", ")}
              </span>
            </a>
          </li>
        ))}
      </ul>
      <a href="/teaching" className="mt-4 inline-block text-sky-400 hover:underline">
        See all teaching material
      </a>
    </section>
  );
}
