import { NextResponse } from "next/server";
import cloudinary from "@/lib/cloudinary";

function uploadToCloudinary(buffer: Buffer) {
  return new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(
        { folder: "portfolio", tags: ["portfolio"], resource_type: "image" },
        (error, result) => (error ? reject(error) : resolve(result))
      )
      .end(buffer);
  });
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const password = formData.get("password");

    if (
      !process.env.ADMIN_PASSWORD ||
      password !== process.env.ADMIN_PASSWORD
    ) {
      return NextResponse.json({ error: "Wrong password" }, { status: 401 });
    }

    const files = formData.getAll("files") as File[];
    if (files.length === 0) {
      return NextResponse.json({ error: "No files selected" }, { status: 400 });
    }

    let uploaded = 0;
    for (const file of files) {
      if (!file.type.startsWith("image/")) continue;
      if (file.size > 4 * 1024 * 1024) {
        return NextResponse.json(
          { error: `${file.name} is larger than 4 MB` },
          { status: 413 }
        );
      }
      const buffer = Buffer.from(await file.arrayBuffer());
      await uploadToCloudinary(buffer);
      uploaded++;
    }

    return NextResponse.json({ success: true, uploaded });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
