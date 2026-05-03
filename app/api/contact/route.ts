import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, phone, message, subject } = body;

    console.log("New Contact Form Submission:", {
      name,
      email,
      phone,
      message,
      subject: subject || "No Subject",
    });

    await new Promise((resolve) => setTimeout(resolve, 1000));

    return NextResponse.json({ message: "Email sent successfully" }, { status: 200 });
  } catch (error) {
    console.error("Contact API Error:", error);
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }
}
