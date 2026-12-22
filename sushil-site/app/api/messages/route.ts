import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/mongodb";
import Message from "@/models/Message";

const Model = Message as mongoose.Model<any>;

export async function POST(request: Request) {
  const { password, deleteId } = await request.json();

  if (!process.env.ADMIN_PASSWORD || password !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: "Wrong password" }, { status: 401 });
  }

  await connectDB();
  if (deleteId) await Model.findByIdAndDelete(deleteId);

  const items = await Model.find().sort({ createdAt: -1 }).limit(50).lean();
  return NextResponse.json({ items });
}
