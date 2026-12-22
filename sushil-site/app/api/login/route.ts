import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { createToken, isAdmin, same } from "@/lib/auth";
import LoginAttempt from "@/models/LoginAttempt";

export async function GET() {
  return NextResponse.json({ loggedIn: await isAdmin() });
}

export async function POST(request: Request) {
  const { password } = await request.json();
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0] || "local";

  await connectDB();
  const attempt = await LoginAttempt.findOneAndUpdate(
    { ip },
    { $inc: { count: 1 } },
    { upsert: true, returnDocument: "after" }
  );

  if (attempt.count > 5) {
    return NextResponse.json(
      { error: "Too many attempts. Try again in 15 minutes." },
      { status: 429 }
    );
  }

  const real = process.env.ADMIN_PASSWORD;
  if (!real || !same(String(password), real)) {
    return NextResponse.json({ error: "Wrong password" }, { status: 401 });
  }

  await LoginAttempt.deleteOne({ ip });
  const res = NextResponse.json({ success: true });
  res.cookies.set("admin", createToken(), {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    path: "/",
    maxAge: 8 * 60 * 60,
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ success: true });
  res.cookies.delete("admin");
  return res;
}
