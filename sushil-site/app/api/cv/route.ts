import { connection, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Cv from "@/models/Cv";

export async function GET() {
  await connection();
  await connectDB();
  const cv = await Cv.findOne();

  if (!cv) {
    return new NextResponse("CV not uploaded yet", { status: 404 });
  }

  return new NextResponse(new Uint8Array(cv.data), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'inline; filename="Sushil-Lamichhane-CV.pdf"',
      "Cache-Control": "no-store",
    },
  });
}

export async function POST(request: Request) {
  const formData = await request.formData();

  if (
    !process.env.ADMIN_PASSWORD ||
    formData.get("password") !== process.env.ADMIN_PASSWORD
  ) {
    return NextResponse.json({ error: "Wrong password" }, { status: 401 });
  }

  const file = formData.get("cv") as File | null;
  if (!file || file.type !== "application/pdf") {
    return NextResponse.json({ error: "Choose a PDF file" }, { status: 400 });
  }
  if (file.size > 4 * 1024 * 1024) {
    return NextResponse.json({ error: "PDF is over 4 MB" }, { status: 413 });
  }

  await connectDB();
  const data = Buffer.from(await file.arrayBuffer());
  await Cv.findOneAndUpdate({}, { data }, { upsert: true });

  return NextResponse.json({ success: true });
}
