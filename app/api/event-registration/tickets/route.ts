import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabaseServer";

const normalizeEmail = (value: unknown) =>
  typeof value === "string" ? value.trim().toLowerCase() : "";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = normalizeEmail(body?.email);

    if (!email) {
      return NextResponse.json({ error: "Email is required." }, { status: 400 });
    }

    const { data, error } = await supabaseServer
      .from("visitors")
      .select("first_name,last_name,attending_days")
      .eq("email", email)
      .limit(1)
      .maybeSingle();

    if (error) {
      console.error("Ticket lookup failed", error);
      return NextResponse.json({ error: "Failed to load tickets." }, { status: 400 });
    }

    const attendingDaysRaw = data?.attending_days;
    const attendingDays = Array.isArray(attendingDaysRaw)
      ? attendingDaysRaw
      : typeof attendingDaysRaw === "string"
      ? [attendingDaysRaw]
      : [];

    return NextResponse.json({
      firstName: data?.first_name ?? null,
      lastName: data?.last_name ?? null,
      attendingDays,
    });
  } catch (error) {
    console.error("Ticket API error", error);
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
