import { NextResponse } from "next/server";

interface EnquiryPayload {
  name?: string;
  phone?: string;
  email?: string;
  enquiryType?: string;
  message?: string;
  product?: string;
  source?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const cleanEnv = (value?: string) =>
  (value || "").trim().replace(/^["']|["']$/g, "").trim();

export async function POST(request: Request) {
  try {
    const webhookUrl = cleanEnv(process.env.GOOGLE_SHEET_WEBHOOK_URL);
    const webhookSecret = cleanEnv(process.env.GOOGLE_SHEET_SECRET);

    if (!webhookUrl) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Online enquiry service is not configured yet. Please call or WhatsApp our store directly.",
        },
        { status: 503 }
      );
    }

    const body = (await request.json()) as EnquiryPayload;
    const name = (body.name || "").trim();
    const phone = (body.phone || "").trim();
    const email = (body.email || "").trim();
    const enquiryType = (body.enquiryType || "General Product Enquiry").trim();
    const message = (body.message || "").trim();
    const product = (body.product || "").trim();
    const source = (body.source || "Contact Page").trim();

    // Enforce mandatory fields: Name, Phone, Email
    if (!name) {
      return NextResponse.json(
        { ok: false, error: "Please enter your full name." },
        { status: 400 }
      );
    }

    const phoneDigits = phone.replace(/\D/g, "");
    if (!phone || phoneDigits.length < 7) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid phone or mobile number." },
        { status: 400 }
      );
    }

    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (source === "Contact Page" && !message) {
      return NextResponse.json(
        { ok: false, error: "Please include your message or product list." },
        { status: 400 }
      );
    }

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      redirect: "follow",
      body: JSON.stringify({
        secret: webhookSecret,
        name,
        phone,
        email,
        enquiryType,
        message,
        product,
        source,
      }),
    });

    const rawText = await response.text();
    let result: { ok?: boolean; error?: string } | null = null;

    try {
      result = JSON.parse(rawText);
    } catch {
      result = null;
    }

    if (!response.ok || (result && result.ok === false)) {
      console.error("Google Sheets webhook error:", response.status, rawText.slice(0, 300));
      const errorCode =
        result?.error === "Unauthorized"
          ? "SECRET_MISMATCH"
          : !response.ok
          ? `HTTP_${response.status}`
          : "SHEET_ERROR";
      return NextResponse.json(
        {
          ok: false,
          error: `Could not submit your enquiry right now (${errorCode}). Please try again or reach us via phone or WhatsApp.`,
        },
        { status: 502 }
      );
    }

    if (!result) {
      console.error("Unexpected non-JSON response from Google Sheets webhook:", rawText.slice(0, 300));
      return NextResponse.json(
        {
          ok: false,
          error:
            "Enquiry service returned an unexpected response. Please call or WhatsApp our store directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Enquiry API error:", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Something went wrong while sending your enquiry. Please try again or contact us directly.",
      },
      { status: 500 }
    );
  }
}
