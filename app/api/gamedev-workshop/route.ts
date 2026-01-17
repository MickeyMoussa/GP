import { NextResponse } from "next/server";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const VALID_TRACKS = new Set(["game_art_design", "gameplay_programming", "game_audio_integration"]);

const sanitize = (value?: string | null) =>
  typeof value === "string" ? value.trim() || null : null;

const ARABIC_DIGIT_MAP: Record<string, string> = {
  "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4",
  "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9",
};

const convertArabicDigits = (value: string) =>
  value.replace(/[٠-٩]/g, (digit) => ARABIC_DIGIT_MAP[digit] ?? digit);

const sanitizePhone = (value?: string | null) => {
  const sanitized = sanitize(value);
  if (!sanitized) return null;
  return convertArabicDigits(sanitized).replace(/\D/g, "");
};

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { name, email, phone_number, track, discord_username } = body;

    // Validate required fields
    if (!name || !email || !track || !phone_number) {
      return NextResponse.json(
        { ok: false, error: "Name, email, phone number, and track are required." },
        { status: 400 }
      );
    }

    // Validate track
    if (!VALID_TRACKS.has(track)) {
      return NextResponse.json(
        { ok: false, error: "Invalid track selected." },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Invalid email format." },
        { status: 400 }
      );
    }

    // Validate phone number (required and must be 10 digits)
    const sanitizedPhone = sanitizePhone(phone_number);
    if (!sanitizedPhone || !/^\d{10}$/.test(sanitizedPhone)) {
      return NextResponse.json(
        { ok: false, error: "Phone number must be exactly 10 digits." },
        { status: 400 }
      );
    }

    const submission = {
      name: sanitize(name),
      email: sanitize(email)?.toLowerCase(),
      phone_number: sanitizedPhone,
      track: sanitize(track),
      discord_username: sanitize(discord_username),
    };

    if (!supabaseUrl || !supabaseKey) {
      console.error("Missing Supabase credentials");
      return NextResponse.json(
        { ok: false, error: "Server configuration error." },
        { status: 500 }
      );
    }

    const response = await fetch(`${supabaseUrl}/rest/v1/gamedev_workshops`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${supabaseKey}`,
        apikey: supabaseKey,
        Prefer: "return=representation",
      },
      body: JSON.stringify(submission),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Supabase REST error:", errorText);
      
      // Check for unique constraint violation (duplicate email)
      if (errorText.includes("duplicate") || errorText.includes("unique") || response.status === 409) {
        return NextResponse.json(
          { ok: false, error: "email_exists" },
          { status: 409 }
        );
      }
      
      return NextResponse.json(
        { ok: false, error: errorText || "Failed to submit" },
        { status: response.status }
      );
    }

    const data = await response.json();

    return NextResponse.json({ ok: true, record: data?.[0] ?? null });
  } catch (err) {
    console.error("API /api/gamedev-workshop error:", err);
    return NextResponse.json(
      { ok: false, error: "Unexpected error" },
      { status: 500 }
    );
  }
}
