import { NextResponse } from "next/server";
import cloudinary from "@/lib/cloudinary";

export async function POST(request: Request) {
  const { password, deleteId } = await request.json();

  if (!process.env.ADMIN_PASSWORD || password !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: "Wrong password" }, { status: 401 });
  }

  if (deleteId) {
    await cloudinary.uploader.destroy(deleteId, { invalidate: true });
  }

  const result = await cloudinary.search
    .expression("tags:portfolio AND resource_type:image")
    .sort_by("created_at", "desc")
    .max_results(60)
    .execute();

  const items = result.resources
    .filter((r: any) => r.public_id !== deleteId)
    .map((r: any) => ({ _id: r.public_id, url: r.secure_url }));

  return NextResponse.json({ items });
}
