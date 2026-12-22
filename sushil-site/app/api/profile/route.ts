import { connection, NextResponse } from "next/server";
import cloudinary from "@/lib/cloudinary";

export async function GET() {
  await connection();
  try {
    const photo = await cloudinary.api.resource("profile");
    return NextResponse.json({ url: photo.secure_url });
  } catch {
    return NextResponse.json({ url: null });
  }
}

export async function POST(request: Request) {
  const formData = await request.formData();

  if (
    !process.env.ADMIN_PASSWORD ||
    formData.get("password") !== process.env.ADMIN_PASSWORD
  ) {
    return NextResponse.json({ error: "Wrong password" }, { status: 401 });
  }

  const file = formData.get("photo") as File | null;
  if (!file || !file.type.startsWith("image/")) {
    return NextResponse.json({ error: "Choose an image" }, { status: 400 });
  }
  if (file.size > 4 * 1024 * 1024) {
    return NextResponse.json({ error: "Image is over 4 MB" }, { status: 413 });
  }

  const data = Buffer.from(await file.arrayBuffer()).toString("base64");
  await cloudinary.uploader.upload(`data:${file.type};base64,${data}`, {
    public_id: "profile",
    overwrite: true,
    invalidate: true,
  });

  return NextResponse.json({ success: true });
}
