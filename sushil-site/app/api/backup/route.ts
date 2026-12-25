import { connection, NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Message from "@/models/Message";
import Project from "@/models/Project";
import Teaching from "@/models/Teaching";
import Video from "@/models/Video";

export async function GET() {
  await connection();
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Please log in" }, { status: 401 });
  }
  await connectDB();
  const data = {
    createdAt: new Date().toISOString(),
    teaching: await Teaching.find().lean(),
    projects: await Project.find().lean(),
    videos: await Video.find().lean(),
    messages: await Message.find().lean(),
  };
  const name = `site-backup-${data.createdAt.slice(0, 10)}.json`;
  return new NextResponse(JSON.stringify(data, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="${name}"`,
      "Cache-Control": "no-store",
    },
  });
}
