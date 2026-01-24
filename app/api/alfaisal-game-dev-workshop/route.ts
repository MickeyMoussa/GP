import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabaseServer";

const normalizeString = (value: unknown) =>
  typeof value === "string" ? value.trim() : "";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

const sanitizePhone = (value: unknown) => {
  const raw = normalizeString(value);
  if (!raw) return "";
  const latinDigits = raw.replace(/[٠-٩]/g, (digit) => ARABIC_DIGIT_MAP[digit] ?? digit);
  return latinDigits.replace(/\D/g, "");
};

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as Record<string, unknown>;

    const firstName = normalizeString(payload.first_name);
    const lastName = normalizeString(payload.last_name);
    const email = normalizeString(payload.email).toLowerCase();
    const mobile = sanitizePhone(payload.mobile);
    const workshopName = normalizeString(payload.workshop_name ?? payload.workshop);

    if (!firstName || !lastName || !email || !mobile || !workshopName) {
      return NextResponse.json(
        { ok: false, error: "Missing required fields." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Invalid email format." },
        { status: 400 }
      );
    }

    if (mobile.length < 7 || mobile.length > 15) {
      return NextResponse.json(
        { ok: false, error: "Invalid mobile number." },
        { status: 400 }
      );
    }

    const record = {
      first_name: firstName,
      last_name: lastName,
      email,
      mobile,
      workshop_name: workshopName,
    };

    const { error } = await supabaseServer
      .from("alfaisal_game_dev_workshop")
      .insert(record);

    if (error) {
      const code = (error as { code?: string }).code;
      if (code === "23505") {
        return NextResponse.json(
          { ok: false, error: "email_exists" },
          { status: 409 }
        );
      }

      console.error("Alfaisal game dev workshop insert error:", error);
      return NextResponse.json(
        { ok: false, error: "Unable to save registration." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("Alfaisal game dev workshop API error:", error);
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
