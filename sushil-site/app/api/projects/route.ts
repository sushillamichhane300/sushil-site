import { connection, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Project from "@/models/Project";

const defaults = [
  {
    title: "Tourism Recommendation System",
    description:
      "A degree project that recommends tourist places in Nepal based on what each traveler prefers.",
  },
  {
    title: "Backend and QA Internship",
    description:
      "Built backend features with the MERN stack and tested them as a QA intern at Brand Builder.",
  },
];

async function list() {
  await connectDB();
  if ((await Project.countDocuments()) === 0) {
    await Project.bulkWrite(
      defaults.map((d) => ({
        updateOne: {
          filter: { title: d.title },
          update: { $setOnInsert: d },
          upsert: true,
        },
      }))
    );
  }
  const docs = await Project.find({ hidden: { $ne: true } })
    .sort({ createdAt: 1 })
    .lean();
  return docs.map((p: any) => ({
    _id: String(p._id),
    name: p.title,
    message: p.description,
  }));
}

export async function GET() {
  await connection();
  return NextResponse.json({ items: await list() });
}

export async function POST(request: Request) {
  const { password, deleteId, title, description } = await request.json();

  if (!process.env.ADMIN_PASSWORD || password !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: "Wrong password" }, { status: 401 });
  }

  await connectDB();
  if (deleteId) await Project.findByIdAndUpdate(deleteId, { hidden: true });
  if (title && description) await Project.create({ title, description });

  return NextResponse.json({ items: await list() });
}
