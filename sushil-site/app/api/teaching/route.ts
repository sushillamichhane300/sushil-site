import mongoose from "mongoose";
import { connection, NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Teaching from "@/models/Teaching";
import { share } from "@/lib/googleDrive";

const limits = {
  title: 150,
  type: 60,
  course: 60,
  subject: 100,
  body: 100000,
  link: 1000,
  dueDate: 10,
};

function fail(error: string, status: number) {
  return NextResponse.json({ error }, { status });
}

async function list() {
  const items = await Teaching.find().sort({ updatedAt: -1 }).lean();
  return NextResponse.json({ items });
}

export async function GET() {
  await connection();
  if (!(await isAdmin())) return fail("Please log in", 401);
  await connectDB();
  return list();
}

export async function POST(request: Request) {
  if (!(await isAdmin())) return fail("Please log in", 401);

  const input = await request.json().catch(() => null);
  if (!input) return fail("Invalid request", 400);
  await connectDB();

  const id = mongoose.isValidObjectId(input.id) ? input.id : null;

  if (input.action === "delete") {
    if (id) await Teaching.findByIdAndDelete(id);
    return list();
  }

  const data: Record<string, unknown> = {};
  for (const [key, max] of Object.entries(limits)) {
    const value = typeof input[key] === "string" ? input[key].trim() : "";
    if (value.length > max) return fail(`The ${key} is too long`, 400);
    data[key] = value;
  }
  if (!data.title || !data.type) return fail("Title and type are required", 400);
  if (data.link && !/^https?:\/\//i.test(String(data.link))) {
    return fail("The link must start with https://", 400);
  }
  data.status = input.status === "published" ? "published" : "draft";

  if (data.status === "published" && data.link) {
    try {
      await share(String(data.link));
    } catch (error) {
      console.error(error);
      return fail("Could not share the Drive file, so nothing was saved. Try again.", 502);
    }
  }

  const old = id ? await Teaching.findById(id) : null;
  if (data.status === "published" && !old?.publishedAt) {
    data.publishedAt = new Date();
  }

  if (old) await Teaching.findByIdAndUpdate(id, data);
  else await Teaching.create(data);

  return list();
}
