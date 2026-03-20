import { NextRequest, NextResponse } from "next/server";
import { sendContactEmail } from "@/lib/nodemailer";

async function verifyTurnstile(token: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // skip if not configured

  const res = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: token }),
    }
  );
  const data = await res.json();
  return data.success === true;
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const { name, email, message, phone, turnstileToken } = data;

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: "Wypełnij wszystkie wymagane pola." },
        { status: 400 }
      );
    }

    // Verify Turnstile token if configured
    if (process.env.TURNSTILE_SECRET_KEY) {
      if (!turnstileToken || !(await verifyTurnstile(turnstileToken))) {
        return NextResponse.json(
          { success: false, error: "Weryfikacja Turnstile nie powiodła się." },
          { status: 403 }
        );
      }
    }

    console.log("[KONTAKT]", { name, email, phone, message });

    try {
      await sendContactEmail({ name, email, phone, message });
    } catch (err) {
      console.error("[KONTAKT] Email error:", err);
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { success: false, error: "Błąd serwera." },
      { status: 500 }
    );
  }
}
