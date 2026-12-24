import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Teaching from "@/models/Teaching";
import TeachingList from "./TeachingList";

export const metadata: Metadata = {
  title: "Teaching | Sushil Lamichhane",
  description: "Computer science notes, homework and exam resources.",
};

async function Posts() {
  await connection();
  await connectDB();
  const docs = await Teaching.find({ status: "published" })
    .sort({ publishedAt: -1 })
    .lean();

  const posts = docs.map((d: any) => ({
    id: String(d._id),
    title: d.title,
    type: d.type,
    course: d.course || "",
    subject: d.subject || "",
    body: d.body || "",
    link: d.link || "",
    dueDate: d.dueDate || "",
    date: d.publishedAt
      ? d.publishedAt.toLocaleDateString("en-GB", {
          day: "numeric",
          month: "short",
          year: "numeric",
          timeZone: "Asia/Kathmandu",
        })
      : "",
  }));

  return <TeachingList posts={posts} />;
}

export default function TeachingPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold">Teaching and Education</h1>
        <p className="mt-2 text-slate-300">
          Notes, homework, assignments and exam resources.
        </p>
        <Suspense fallback={<p className="mt-10 text-slate-400">Loading...</p>}>
          <Posts />
        </Suspense>
      </div>
    </main>
  );
}
