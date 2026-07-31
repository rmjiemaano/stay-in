import { NextResponse } from "next/server";

const WEB3FORMS_URL = "https://api.web3forms.com/submit";
const API_KEY = process.env.WEB3FORMS_API_KEY;

// Simple in-memory rate limit store (per IP)
const rateLimitMap = new Map<string, number>();
const RATE_LIMIT_WINDOW_MS = 60_000; // 60 seconds
const MAX_REQUESTS_PER_WINDOW = 3;

export async function POST(request: Request) {
  try {
    // --- Rate Limiting ---
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      "unknown";
    const now = Date.now();
    const windowStart = now - RATE_LIMIT_WINDOW_MS;

    // Clean up old entries
    for (const [key, timestamp] of rateLimitMap) {
      if (timestamp < windowStart) rateLimitMap.delete(key);
    }

    // Count requests in this window from this IP
    let count = 0;
    for (const [key, timestamp] of rateLimitMap) {
      if (key.startsWith(ip) && timestamp > windowStart) count++;
    }

    if (count >= MAX_REQUESTS_PER_WINDOW) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Too many messages. Please wait a minute before sending again.",
        },
        { status: 429 },
      );
    }

    rateLimitMap.set(`${ip}-${now}`, now);

    // --- Validate Input ---
    const body = await request.json();
    const { name, email, message } = body;

    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return NextResponse.json(
        { success: false, message: "Please enter your full name." },
        { status: 400 },
      );
    }

    if (
      !email ||
      typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    if (
      !message ||
      typeof message !== "string" ||
      message.trim().length < 10
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please write a message (at least 10 characters).",
        },
        { status: 400 },
      );
    }

    // --- Submit to Web3Forms ---
    // Use FormData for maximum compatibility with Web3Forms
    const formData = new FormData();
    formData.append("access_key", API_KEY ?? "");
    formData.append("name", name.trim());
    formData.append("email", email.trim());
    formData.append("message", message.trim());
    formData.append("subject", `New Stay-In Inquiry from ${name.trim()}`);

    const web3Response = await fetch(WEB3FORMS_URL, {
      method: "POST",
      body: formData,
    });

    // Read as text first to handle non-JSON responses gracefully
    const responseText = await web3Response.text();
    let web3Data: { success?: boolean; message?: string };

    try {
      web3Data = JSON.parse(responseText);
    } catch {
      // Web3Forms returned non-JSON (likely HTML error page)
      console.error(
        "Web3Forms returned non-JSON response:",
        responseText.slice(0, 500),
      );
      return NextResponse.json(
        {
          success: false,
          message:
            "Unable to send your message right now. Please try again or contact us directly by phone or email.",
        },
        { status: 502 },
      );
    }

    if (!web3Response.ok || !web3Data.success) {
      console.error("Web3Forms error:", web3Data);
      return NextResponse.json(
        {
          success: false,
          message:
            web3Data.message ||
            "Failed to send your message. Please try again or contact us directly.",
        },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
      message:
        "Thank you! Your message has been sent. We'll get back to you soon!",
    });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { success: false, message: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
