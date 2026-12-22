import { isAdmin } from "@/lib/auth";
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/mongodb";
import Message from "@/models/Message";

const Model = Message as mongoose.Model<any>;

export async function POST(request: Request) {
  const { password, deleteId } = await request.json();

  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Please log in" }, { status: 401 });
  }

  await connectDB();
  if (deleteId) await Model.findByIdAndDelete(deleteId);

  const items = await Model.find().sort({ createdAt: -1 }).limit(50).lean();
  return NextResponse.json({ items });
}
