import { NextResponse } from "next/server";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const isRegistrationClosed = true;

const sanitize = (value?: string | null) =>
  typeof value === "string" ? value.trim() || null : null;

const ARABIC_DIGIT_MAP: Record<string, string> = {
  "٠": "0",
  "١": "1",
  "٢": "2",
  "٣": "3",
  "٤": "4",
  "٥": "5",
  "٦": "6",
  "٧": "7",
  "٨": "8",
  "٩": "9",
};

const convertArabicDigits = (value: string) =>
  value.replace(/[٠-٩]/g, (digit) => ARABIC_DIGIT_MAP[digit] ?? digit);

const sanitizeDigits = (value?: string | null) => {
  const sanitized = sanitize(value);
  if (!sanitized) return null;
  return convertArabicDigits(sanitized);
};

export async function POST(req: Request) {
  if (isRegistrationClosed) {
    return NextResponse.json(
      { ok: false, error: "Registration is closed." },
      { status: 403 }
    );
  }

  try {
    const body = await req.json();

    const {
      full_name,
      email,
      phone_number,
      age,
      national_id,
      kfupm_id,
      is_uni_student,
      university_name,
      has_team,
      team_name,
      specialization,
    } = body;

    // Validate required fields
    if (!full_name || !email) {
      return NextResponse.json(
        { ok: false, error: "Full name and email are required." },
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

    // Sanitize phone number and national ID
    const sanitizedPhone = sanitizeDigits(phone_number);
    const sanitizedNationalId = sanitizeDigits(national_id);

    // Validate phone number format (10 digits)
    if (sanitizedPhone && !/^\d{10}$/.test(sanitizedPhone)) {
      return NextResponse.json(
        { ok: false, error: "Phone number must be exactly 10 digits." },
        { status: 400 }
      );
    }

    // Validate national ID format (10 digits)
    if (sanitizedNationalId && !/^\d{10}$/.test(sanitizedNationalId)) {
      return NextResponse.json(
        { ok: false, error: "National ID must be exactly 10 digits." },
        { status: 400 }
      );
    }

    // Validate age
    const parsedAge = typeof age === "number" ? age : null;
    if (parsedAge !== null && (parsedAge < 0 || parsedAge > 120)) {
      return NextResponse.json(
        { ok: false, error: "Invalid age value." },
        { status: 400 }
      );
    }

    // Validate university constraint
    if (is_uni_student && !university_name) {
      return NextResponse.json(
        { ok: false, error: "University name is required for university students." },
        { status: 400 }
      );
    }

    // Validate team constraint
    if (has_team && !team_name) {
      return NextResponse.json(
        { ok: false, error: "Team name is required when you have a team." },
        { status: 400 }
      );
    }

    const submission = {
      full_name: sanitize(full_name),
      email: sanitize(email)?.toLowerCase(),
      phone_number: sanitizedPhone,
      age: parsedAge,
      national_id: sanitizedNationalId,
      kfupm_id: sanitize(kfupm_id),
      is_uni_student: typeof is_uni_student === "boolean" ? is_uni_student : false,
      university_name: is_uni_student ? sanitize(university_name) : null,
      has_team: typeof has_team === "boolean" ? has_team : false,
      team_name: has_team ? sanitize(team_name) : null,
      specialization: sanitize(specialization),
    };

    if (!supabaseUrl || !supabaseKey) {
      console.error("Missing Supabase credentials");
      return NextResponse.json(
        { ok: false, error: "Server configuration error." },
        { status: 500 }
      );
    }

    const response = await fetch(`${supabaseUrl}/rest/v1/ggj_participants`, {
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
      
      // Check for duplicate email error
      if (errorText.includes("duplicate") || errorText.includes("unique")) {
        return NextResponse.json(
          { ok: false, error: "This email is already registered." },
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
    console.error("API /api/ggj error:", err);
    return NextResponse.json(
      { ok: false, error: "Unexpected error" },
      { status: 500 }
    );
  }
}
