import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabaseServer";

const normalizeString = (value: unknown) =>
  typeof value === "string" ? value.trim() : "";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_WORKSHOPS = new Set([
  "التحكيم وإدارة النزاعات في الرياضات الالكترونية",
  "اساسيات التعليق في الرياضات الالكترونية",
  "الصحة النفسية في الرياضات الالكترونية",
]);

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
    const phone = sanitizePhone(payload.phone_number);
    const workshopPayload = payload.workshops ?? payload.workshop;
    const workshops = Array.isArray(workshopPayload)
      ? workshopPayload
          .map((entry) => normalizeString(entry))
          .filter(Boolean)
      : typeof workshopPayload === "string"
        ? [normalizeString(workshopPayload)].filter(Boolean)
        : [];

    if (!firstName || !lastName || !email || !phone || workshops.length === 0) {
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

    if (phone.length < 7 || phone.length > 15) {
      return NextResponse.json(
        { ok: false, error: "Invalid phone number." },
        { status: 400 }
      );
    }

    const uniqueWorkshops = Array.from(new Set(workshops));

    if (uniqueWorkshops.some((workshop) => workshop.length > 100)) {
      return NextResponse.json(
        { ok: false, error: "Invalid workshop selection." },
        { status: 400 }
      );
    }

    if (uniqueWorkshops.some((workshop) => !ALLOWED_WORKSHOPS.has(workshop))) {
      return NextResponse.json(
        { ok: false, error: "Invalid workshop selection." },
        { status: 400 }
      );
    }

    const records = uniqueWorkshops.map((workshop) => ({
      first_name: firstName,
      last_name: lastName,
      email,
      phone_number: phone,
      workshop,
    }));

    const { error } = await supabaseServer
      .from("workshop_registrations_egiv")
      .insert(records);

    if (error) {
      console.error("Workshop registration insert error:", error);
      return NextResponse.json(
        { ok: false, error: "Unable to save registration." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("Workshop registration API error:", error);
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
