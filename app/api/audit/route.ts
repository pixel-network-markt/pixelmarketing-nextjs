import { NextRequest, NextResponse } from "next/server";
import { sendAuditEmail } from "@/lib/nodemailer";

export async function POST(request: NextRequest) {
  try {
    const { domain } = await request.json();

    if (!domain) {
      return NextResponse.json(
        { ok: false, error: "Wpisz adres strony." },
        { status: 400 }
      );
    }

    console.log("[AUDIT]", { domain });

    try {
      await sendAuditEmail(domain);
    } catch (err) {
      console.error("[AUDIT] Email error:", err);
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Błąd serwera." },
      { status: 500 }
    );
  }
}
