import { NextResponse } from "next/server";
import { inquirySchema } from "@/lib/inquiry-schema";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = inquirySchema.safeParse(body);

    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message ?? "Invalid inquiry data.";
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const data = parsed.data;
    const resendApiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.INQUIRY_TO_EMAIL || "hello@boldengineering.example";

    if (resendApiKey) {
      const emailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Bold Engineering RFQ <onboarding@resend.dev>",
          to: [toEmail],
          reply_to: data.email,
          subject: `[${data.intent}] ${data.company || data.name}`,
          text: [
            `Intent: ${data.intent}`,
            `Name: ${data.name}`,
            `Email: ${data.email}`,
            `Company: ${data.company || "N/A"}`,
            `Volume / Scope: ${data.volume || "N/A"}`,
            "",
            "Technical Summary:",
            data.message,
          ].join("\n"),
        }),
      });

      if (!emailRes.ok) {
        return NextResponse.json(
          { error: "Failed to deliver email notification." },
          { status: 502 }
        );
      }
    } else {
      console.log("Inquiry received (RESEND_API_KEY not configured):", data);
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Malformed request payload." },
      { status: 400 }
    );
  }
}
