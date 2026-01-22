import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabaseServer";
import type { EventRegistrationData } from "@/components/repository/EventRegistrationDbRepository";

const normalizeString = (value: unknown) =>
  typeof value === "string" ? value.trim() : "";

const normalizeDayCode = (value: string) => {
  const trimmed = value.trim();
  if (trimmed.startsWith("jun_")) {
    return `jan_${trimmed.slice(4)}`;
  }
  return trimmed;
};

const resolveBaseUrl = (request: Request) => {
  const origin = request.headers.get("origin");
  if (origin) return origin;
  return new URL(request.url).origin;
};

const coerceDays = (value: unknown): string[] => {
  if (Array.isArray(value)) {
    return value
      .filter((day) => typeof day === "string")
      .map((day) => normalizeDayCode(day))
      .filter(Boolean);
  }
  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value) as unknown;
      if (Array.isArray(parsed)) {
        return parsed
          .filter((day) => typeof day === "string")
          .map((day) => normalizeDayCode(day))
          .filter(Boolean);
      }
    } catch {
      return [];
    }
  }
  return [];
};

const syncDayCapacity = async () => {
  const { data: dayRows, error: dayError } = await supabaseServer
    .from("day_capacity")
    .select("day_code");

  if (dayError) {
    return { error: dayError };
  }

  const { data: visitors, error: visitorsError } = await supabaseServer
    .from("visitors")
    .select("attending_days");

  if (visitorsError) {
    return { error: visitorsError };
  }

  const daySet = new Set(dayRows?.map((row) => row.day_code) ?? []);
  const counts: Record<string, number> = {};
  daySet.forEach((code) => {
    counts[code] = 0;
  });

  (visitors ?? []).forEach((visitor) => {
    const days = coerceDays(visitor.attending_days);
    days.forEach((day) => {
      if (daySet.has(day)) {
        counts[day] += 1;
      }
    });
  });

  for (const dayCode of daySet) {
    const booked = counts[dayCode] ?? 0;
    const { error: updateError } = await supabaseServer
      .from("day_capacity")
      .update({ booked })
      .eq("day_code", dayCode);

    if (updateError) {
      return { error: updateError };
    }
  }

  return { error: null };
};

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as EventRegistrationData;
    const email = normalizeString(payload.email).toLowerCase();
    const heardFrom = normalizeString(payload.heardFrom);
    const dates = Array.isArray(payload.dates)
      ? payload.dates
          .filter((day): day is string => typeof day === "string" && day.trim() !== "")
          .map((day) => normalizeDayCode(day))
      : [];

    if (!email || dates.length === 0 || !heardFrom) {
      return NextResponse.json(
        { error: "Missing required fields." },
        { status: 400 }
      );
    }

    const insertPayload: Record<string, unknown> = {
      email,
      heard_from: heardFrom,
      attending_days: dates,
      registration_source: "event_registration",
    };

    if (payload.firstName) insertPayload.first_name = payload.firstName;
    if (payload.lastName) insertPayload.last_name = payload.lastName;
    if (payload.gender) insertPayload.gender = payload.gender;
    if (payload.age) insertPayload.age = payload.age;
    if (payload.study) insertPayload.study = payload.study;
    if (payload.attendedFirst !== undefined) {
      insertPayload.first_gamingPlus = payload.attendedFirst;
    }

    const { data: existingRecord, error: selectError } = await supabaseServer
      .from("visitors")
      .select("visitor_id")
      .eq("email", email)
      .maybeSingle();

    if (selectError) {
      console.error("Supabase select error:", selectError);
      return NextResponse.json(
        { error: "Failed to submit event registration." },
        { status: 400 }
      );
    }

    const { error } = existingRecord
      ? await supabaseServer
          .from("visitors")
          .update(insertPayload)
          .eq("email", email)
      : await supabaseServer
          .from("visitors")
          .insert(insertPayload);

    if (error) {
      console.error("Supabase insert error:", error);
      return NextResponse.json(
        { error: error.message || "Failed to submit event registration." },
        { status: 400 }
      );
    }

    const { error: syncError } = await syncDayCapacity();
    if (syncError) {
      console.error("Failed to sync day capacity:", syncError);
      return NextResponse.json(
        { error: "Failed to sync day capacity." },
        { status: 500 }
      );
    }

    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? resolveBaseUrl(request);
    let emailSent = false;
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey =
      process.env.SUPABASE_SERVICE_ROLE_KEY ??
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY;

    if (supabaseUrl && supabaseKey) {
      try {
        const functionUrl = `${supabaseUrl}/functions/v1/send-ticket-email`;
        const emailResponse = await fetch(functionUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${supabaseKey}`,
          },
          body: JSON.stringify({
            email,
            dates,
            firstName: payload.firstName ?? "",
            lastName: payload.lastName ?? "",
            siteUrl: baseUrl,
          }),
        });

        emailSent = emailResponse.ok;
        if (!emailResponse.ok) {
          const errorBody = await emailResponse.text();
          console.error("Failed to send ticket email:", errorBody);
        }
      } catch (emailError) {
        console.error("Failed to send ticket email:", emailError);
      }
    } else {
      console.error("Missing Supabase URL or key for ticket email function.");
    }

    return NextResponse.json({ ok: true, emailSent });
  } catch (err) {
    console.error("Event registration API error:", err);
    return NextResponse.json(
      { error: "Failed to submit event registration." },
      { status: 500 }
    );
  }
}
