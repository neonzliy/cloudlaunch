import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { name, firstName, lastName, company, phone, stage, email, message, note } =
    body;

  const fullName =
    typeof name === "string" && name.trim()
      ? name.trim()
      : [firstName, lastName].filter(Boolean).join(" ").trim();

  if (!fullName || !email) {
    return NextResponse.json(
      { error: "Name and email are required" },
      { status: 400 }
    );
  }

  const inquiryNote = note || message || "";

  console.log("Contact form submission:", {
    name: fullName,
    company,
    phone,
    stage,
    email,
    note: inquiryNote,
  });

  if (process.env.RESEND_API_KEY) {
    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from: "base261 <noreply@base261.com>",
          to: ["team@base261.com"],
          subject: `New inquiry from ${fullName}${company ? ` (${company})` : ""}`,
          text: [
            `Name: ${fullName}`,
            company ? `Company: ${company}` : null,
            stage ? `Stage / Monthly Spend: ${stage}` : null,
            phone ? `Phone: ${phone}` : null,
            `Email: ${email}`,
            inquiryNote ? `\nNote:\n${inquiryNote}` : null,
          ]
            .filter(Boolean)
            .join("\n"),
        }),
      });
    } catch {
      console.error("Failed to send notification email");
    }
  }

  return NextResponse.json({ success: true });
}
