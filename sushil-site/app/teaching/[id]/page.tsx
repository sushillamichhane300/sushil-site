import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/mongodb";
import Teaching from "@/models/Teaching";

async function Post({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) notFound();
  await connectDB();
  const p: any = await Teaching.findOne({ _id: id, status: "published" }).lean();
  if (!p) notFound();

  return (
    <article className="mt-6">
      <p className="text-sm text-sky-400">
        {[p.type, p.course, p.subject].filter(Boolean).join(" · ")}
      </p>
      <h1 className="mt-1 text-3xl font-bold">{p.title}</h1>
      {p.dueDate && <p className="mt-1 text-slate-400">Due {p.dueDate}</p>}
      {p.body && (
        <div className="select-none mt-6 whitespace-pre-wrap break-words leading-relaxed text-slate-300">
          {p.body}
        </div>
      )}
      {p.link && (
        <a href={p.link} target="_blank" rel="noopener noreferrer" className="mt-8 inline-block rounded-lg bg-sky-500 px-4 py-2 font-medium hover:bg-sky-400">
          Open file
        </a>
      )}
    </article>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  await connection();
  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) return {};
  await connectDB();
  const p: any = await Teaching.findOne({ _id: id, status: "published" }).lean();
  if (!p) return {};
  const about = [p.type, p.course, p.subject].filter(Boolean).join(", ");
  return {
    title: `${p.title} | Sushil Lamichhane`,
    description: (p.body || about).replace(/\s+/g, " ").trim().slice(0, 155),
    alternates: {
      canonical: `https://www.sushillamichhane03.com.np/teaching/${id}`,
    },
  };
}

export default function PostPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-3xl">
        <a href="/teaching" className="text-sky-400 hover:underline">← All teaching material</a>
        <Suspense fallback={<p className="mt-10 text-slate-400">Loading...</p>}>
          <Post params={params} />
        </Suspense>
      </div>
    </main>
  );
}
