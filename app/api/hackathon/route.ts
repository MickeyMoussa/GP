import { NextResponse } from "next/server";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const TRACK_IDS = new Set(["gamification", "marketing", "ai"]);
const IS_REGISTRATION_CLOSED = true;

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
  try {
    if (IS_REGISTRATION_CLOSED) {
      return NextResponse.json(
        { ok: false, error: "Registration is currently closed." },
        { status: 403 }
      );
    }

    const body = await req.json();

    const {
      track,
      team_name,
      has_team,
      reason,
      idea,
      idea_brief,
      why_you,
      skills,
      tools,
      experience,
      members,
    } = body;

    if (!TRACK_IDS.has(track)) {
      return NextResponse.json(
        { ok: false, error: "Invalid track selected." },
        { status: 400 }
      );
    }

    const normalizedMembers = [1, 2, 3, 4].map((slot) => {
      const member = Array.isArray(members)
        ? members.find((m: { index?: number }) => Number(m?.index) === slot)
        : null;

      return {
        fullName: sanitize(member?.fullName),
        studentId: sanitize(member?.studentId),
        nationalId: sanitizeDigits(member?.nationalId),
        personalEmail: sanitize(member?.personalEmail),
        kfupmEmail: sanitize(member?.kfupmEmail),
        mobile: sanitizeDigits(member?.mobile),
        school: sanitize(member?.school),
        standing: sanitize(member?.standing),
      };
    });

    const invalidNationalId = normalizedMembers.some(
      (m) => m.nationalId && !/^\d{10}$/.test(m.nationalId)
    );

    const invalidMobile = normalizedMembers.some(
      (m) => m.mobile && !/^\d{10}$/.test(m.mobile)
    );

    if (invalidNationalId || invalidMobile) {
      return NextResponse.json(
        {
          ok: false,
          error: "National ID and mobile numbers must be exactly 10 digits.",
        },
        { status: 400 }
      );
    }

    const hasBasicInfo = normalizedMembers.some(
      (m) => m.fullName || m.personalEmail || m.mobile
    );

    if (!hasBasicInfo) {
      return NextResponse.json(
        {
          ok: false,
          error: "At least one member must include a name, email, or phone.",
        },
        { status: 400 }
      );
    }

    const submission = {
      track,
      team_name: sanitize(team_name),
      has_team: typeof has_team === "boolean" ? has_team : true,
      reason: sanitize(reason),
      idea: sanitize(idea),
      "Brief explanation of your idea/project concept:": sanitize(idea_brief),
      why_you: sanitize(why_you),
      skills: sanitize(skills),
      tools: sanitize(tools),
      experience: sanitize(experience),
      accepted_terms: true,
      m1_full_name: normalizedMembers[0].fullName,
      m1_student_id: normalizedMembers[0].studentId,
      m1_national_id: normalizedMembers[0].nationalId,
      m1_personal_email: normalizedMembers[0].personalEmail,
      m1_kfupm_email: normalizedMembers[0].kfupmEmail,
      m1_mobile: normalizedMembers[0].mobile,
      m1_school: normalizedMembers[0].school,
      m1_standing: normalizedMembers[0].standing,
      m2_full_name: normalizedMembers[1].fullName,
      m2_student_id: normalizedMembers[1].studentId,
      m2_national_id: normalizedMembers[1].nationalId,
      m2_personal_email: normalizedMembers[1].personalEmail,
      m2_kfupm_email: normalizedMembers[1].kfupmEmail,
      m2_mobile: normalizedMembers[1].mobile,
      m2_school: normalizedMembers[1].school,
      m2_standing: normalizedMembers[1].standing,
      m3_full_name: normalizedMembers[2].fullName,
      m3_student_id: normalizedMembers[2].studentId,
      m3_national_id: normalizedMembers[2].nationalId,
      m3_personal_email: normalizedMembers[2].personalEmail,
      m3_kfupm_email: normalizedMembers[2].kfupmEmail,
      m3_mobile: normalizedMembers[2].mobile,
      m3_school: normalizedMembers[2].school,
      m3_standing: normalizedMembers[2].standing,
      m4_full_name: normalizedMembers[3].fullName,
      m4_student_id: normalizedMembers[3].studentId,
      m4_national_id: normalizedMembers[3].nationalId,
      m4_personal_email: normalizedMembers[3].personalEmail,
      m4_kfupm_email: normalizedMembers[3].kfupmEmail,
      m4_mobile: normalizedMembers[3].mobile,
      m4_school: normalizedMembers[3].school,
      m4_standing: normalizedMembers[3].standing,
    };

    if (!supabaseUrl || !supabaseKey) {
      console.error("Missing Supabase credentials");
      return NextResponse.json(
        { ok: false, error: "Server configuration error." },
        { status: 500 }
      );
    }

    const response = await fetch(`${supabaseUrl}/rest/v1/hackathon_submissions`, {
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
      return NextResponse.json(
        { ok: false, error: errorText || "Failed to submit" },
        { status: response.status }
      );
    }

    const data = await response.json();

    return NextResponse.json({ ok: true, record: data?.[0] ?? null });
  } catch (err) {
    console.error("API /api/hackathon error:", err);
    return NextResponse.json(
      { ok: false, error: "Unexpected error" },
      { status: 500 }
    );
  }
}
