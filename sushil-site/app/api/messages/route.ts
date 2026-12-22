import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/mongodb";
import Message from "@/models/Message";

export async function POST(request: Request) {
  const { password } = await request.json();

  if (!process.env.ADMIN_PASSWORD || password !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: "Wrong password" }, { status: 401 });
  }

  await connectDB();
  const messages = await (Message as mongoose.Model<any>)
    .find()
    .sort({ createdAt: -1 })
    .limit(50)
    .lean();

  return NextResponse.json({ messages });
}
