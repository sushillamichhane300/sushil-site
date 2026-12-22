import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { connectDB } from "@/lib/mongodb";
import Message from "@/models/Message";

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    await connectDB();
    await Message.create({ name, email, message });

    const user = process.env.GMAIL_USER;
    const pass = process.env.GMAIL_APP_PASSWORD;
    if (user && pass) {
      try {
        const mailer = nodemailer.createTransport({
          service: "gmail",
          auth: { user, pass },
        });
        await mailer.sendMail({
          from: user,
          to: user,
          replyTo: String(email),
          subject: `Website message from ${name}`,
          text: `${name} (${email}) wrote:\n\n${message}`,
        });
      } catch (error) {
        console.error("Email failed", error);
      }
    }

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
