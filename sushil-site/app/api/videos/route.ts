import { connection, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { isAdmin } from "@/lib/auth";
import Video from "@/models/Video";

async function list() {
  await connectDB();
  const docs = await Video.find().sort({ createdAt: -1 }).lean();
  return docs.map((v: any) => ({
    _id: String(v._id),
    name: v.title,
    message: `https://youtu.be/${v.youtubeId}`,
    youtubeId: v.youtubeId,
  }));
}

export async function GET() {
  await connection();
  return NextResponse.json({ items: await list() });
}

export async function POST(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Please log in" }, { status: 401 });
  }

  const { title, link, deleteId } = await request.json();
  await connectDB();

  if (deleteId) await Video.findByIdAndDelete(deleteId);

  if (title && link) {
    const id = String(link).match(
      /(?:v=|youtu\.be\/|shorts\/|embed\/|live\/)([A-Za-z0-9_-]{11})/
    )?.[1];
    if (!id) {
      return NextResponse.json({ error: "Invalid YouTube link" }, { status: 400 });
    }
    await Video.create({ title, youtubeId: id });
  }

  return NextResponse.json({ items: await list() });
}
