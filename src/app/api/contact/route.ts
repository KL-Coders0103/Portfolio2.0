import { NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";

export const runtime = "nodejs";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(80),
  email: z.string().trim().email("Please enter a valid email address"),
  subject: z.string().trim().min(3, "Subject must be at least 3 characters").max(120),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(2000),
  website: z.string().max(0).optional(), // honeypot
});

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;

function escapeHtml(input: string) {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(request: Request) {
  try {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const now = Date.now();
    const record = rateLimitMap.get(ip);

    if (record && now < record.resetAt) {
      if (record.count >= MAX_REQUESTS) {
        return NextResponse.json(
          { error: "Too many requests. Please try again in a few minutes." },
          { status: 429 }
        );
      }
      record.count += 1;
    } else {
      rateLimitMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    }

    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid input." },
        { status: 400 }
      );
    }

    if (parsed.data.website) {
      // Honeypot triggered — pretend success so bots don't retry
      return NextResponse.json({ ok: true, message: "Message sent successfully." }, { status: 200 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.RESEND_FROM;
    const to = process.env.CONTACT_TO;

    if (!apiKey || !from || !to) {
      console.error("Contact API missing env vars: RESEND_API_KEY, RESEND_FROM, CONTACT_TO");
      return NextResponse.json(
        { error: "Contact is not configured yet. Please email directly." },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);
    const { name, email, subject, message } = parsed.data;

    const { data, error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      text: `From: ${name} <${email}>\n\n${message}`,
      html: `
        <div style="font-family:system-ui,-apple-system,sans-serif;max-width:600px;margin:0 auto;padding:24px;background:#F5EFE3;color:#12302A;border-radius:12px;border:1px solid #E3D9C6">
          <h2 style="margin:0 0 16px;color:#0E4A3F;font-size:18px">New portfolio contact</h2>
          <p style="margin:0 0 6px"><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p style="margin:0 0 6px"><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}" style="color:#0E4A3F">${escapeHtml(email)}</a></p>
          <p style="margin:0 0 16px"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <hr style="border:none;border-top:1px solid #E3D9C6;margin:16px 0" />
          <p style="white-space:pre-wrap;line-height:1.65;margin:0">${escapeHtml(message)}</p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Could not send your message. Please try again or email directly." },
        { status: 502 }
      );
    }

    console.info("Contact email sent:", data?.id);
    return NextResponse.json({ ok: true, message: "Message sent successfully." }, { status: 200 });
  } catch (err) {
    console.error("Contact route error:", err);
    return NextResponse.json({ error: "Failed to process your message." }, { status: 500 });
  }
}