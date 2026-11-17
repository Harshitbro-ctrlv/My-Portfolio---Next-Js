import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { contactSchema, escapeHtml, isRateLimited, sanitizeHeader } from "@/lib/contact";
import { profile } from "@/lib/profile";

export const dynamic = "force-dynamic";

const MAX_PAYLOAD_BYTES = 32 * 1024; // 32 KB

export async function POST(request: NextRequest) {
  // 1. Validate Content-Type
  const contentType = request.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json({ message: "Unsupported Media Type. JSON expected." }, { status: 415 });
  }

  // 2. Validate payload size
  const contentLength = request.headers.get("content-length");
  if (contentLength && parseInt(contentLength, 10) > MAX_PAYLOAD_BYTES) {
    return NextResponse.json({ message: "Payload too large. Please shorten your message." }, { status: 413 });
  }

  // 3. Extract client IP and evaluate rate limit
  const forwardedFor = request.headers.get("x-forwarded-for");
  const realIp = request.headers.get("x-real-ip");
  const cfIp = request.headers.get("cf-connecting-ip");
  const ip = (forwardedFor ? forwardedFor.split(",")[0]?.trim() : null) || realIp || cfIp || "unknown";

  const { limited, retryAfterSeconds } = isRateLimited(ip);
  if (limited) {
    return NextResponse.json(
      { message: `Too many submissions. Please wait ${retryAfterSeconds}s before trying again.` },
      {
        status: 429,
        headers: {
          "Retry-After": retryAfterSeconds.toString()
        }
      }
    );
  }

  // 4. Parse request body
  const rawBody = await request.text().catch(() => null);
  if (!rawBody || rawBody.length > MAX_PAYLOAD_BYTES) {
    return NextResponse.json({ message: "Invalid or oversized request body." }, { status: 400 });
  }

  let json: unknown;
  try {
    json = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ message: "Malformed JSON payload." }, { status: 400 });
  }

  // 5. Validate schema
  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ message: parsed.error.issues[0]?.message ?? "Invalid message data." }, { status: 400 });
  }

  // 6. Honeypot check (quietly accept spam without sending email)
  if (parsed.data.website) {
    return NextResponse.json({ message: "Thanks. Your message has been sent." });
  }

  // 7. Sanitize inputs to prevent header injection
  const name = sanitizeHeader(parsed.data.name);
  const email = sanitizeHeader(parsed.data.email);
  const rawSubject = parsed.data.subject || parsed.data.company || "Portfolio inquiry";
  const subject = sanitizeHeader(rawSubject);
  const message = parsed.data.message.trim();

  // 8. Verify SMTP configuration
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (!smtpUser || !smtpPass) {
    return NextResponse.json(
      { message: `Email delivery is temporarily unavailable. Please email ${profile.email} directly.` },
      { status: 503 }
    );
  }

  const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
  const smtpPort = Number(process.env.SMTP_PORT || 465);
  const isSecure = smtpPort === 465;
  const fromEmail = sanitizeHeader(process.env.CONTACT_FROM_EMAIL || smtpUser);

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: isSecure,
    auth: {
      user: smtpUser,
      pass: smtpPass
    },
    // Reasonable connection timeout
    connectionTimeout: 10000,
    greetingTimeout: 5000
  });

  const mailSubject = `[Portfolio Contact] ${subject} — from ${name}`;
  const textBody = [
    `Sender: ${name} <${email}>`,
    `Subject: ${subject}`,
    `Date: ${new Date().toUTCString()}`,
    `Client IP: ${ip}`,
    "",
    "--- Message Content ---",
    message
  ].join("\n");

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #1a1a1a; background: #ffffff; border-radius: 8px; border: 1px solid #eaeaea;">
      <h2 style="font-size: 20px; font-weight: 600; margin-top: 0; color: #111111; border-bottom: 1px solid #f0f0f0; padding-bottom: 12px;">New Contact Message from Portfolio</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
        <tr>
          <td style="padding: 8px 0; color: #666666; width: 100px;">From:</td>
          <td style="padding: 8px 0; font-weight: 500; color: #111111;">${escapeHtml(name)} &lt;<a href="mailto:${escapeHtml(email)}" style="color: #b23a17; text-decoration: none;">${escapeHtml(email)}</a>&gt;</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #666666;">Subject:</td>
          <td style="padding: 8px 0; font-weight: 500; color: #111111;">${escapeHtml(subject)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #666666;">Sent at:</td>
          <td style="padding: 8px 0; color: #666666;">${new Date().toUTCString()}</td>
        </tr>
      </table>
      <div style="background: #fbfaf7; border-radius: 6px; padding: 18px; border: 1px solid #ebe9e1; margin-top: 12px;">
        <h4 style="margin: 0 0 10px 0; font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase; color: #8d8a82;">Message</h4>
        <p style="margin: 0; font-size: 15px; line-height: 1.6; white-space: pre-wrap; color: #14130f;">${escapeHtml(message)}</p>
      </div>
      <p style="margin-top: 24px; font-size: 12px; color: #888888; border-top: 1px solid #f0f0f0; padding-top: 12px;">
        You can reply directly to this email to respond to ${escapeHtml(name)}.
      </p>
    </div>
  `;

  try {
    await transporter.sendMail({
      to: profile.email,
      from: `"${name} via Portfolio" <${fromEmail}>`,
      replyTo: email,
      subject: mailSubject,
      text: textBody,
      html: htmlBody
    });
  } catch (error) {
    console.error("Contact email delivery error:", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json(
      { message: `Message could not be delivered right now. Please email ${profile.email} directly.` },
      { status: 502 }
    );
  }

  return NextResponse.json({ message: "Thanks! Your message has been sent successfully." });
}
