import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { connectDB } from "@/lib/mongodb";
import Message from "@/models/Message";
import ContactAttempt from "@/models/ContactAttempt";

function fail(error: string, status: number) {
  return NextResponse.json({ error }, { status });
}

function clean(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);

    // Hidden field: people never see it, so only bots fill it
    if (body?.website) {
      return NextResponse.json({ success: true }, { status: 201 });
    }

    const name = clean(body?.name);
    const email = clean(body?.email);
    const message = clean(body?.message);

    if (!name || !email || !message) return fail("All fields are required.", 400);
    if (name.length > 100 || email.length > 200 || message.length > 3000) {
      return fail("Your message is too long.", 400);
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return fail("Please enter a valid email.", 400);
    }

    await connectDB();

    const ip = request.headers.get("x-forwarded-for")?.split(",")[0] || "local";
    const attempt = await ContactAttempt.findOneAndUpdate(
      { ip },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" }
    );
    if (attempt.count > 3) {
      return fail("Too many messages. Please try again in an hour.", 429);
    }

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
          replyTo: email,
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
    return fail("Something went wrong. Please try again.", 500);
  }
}
