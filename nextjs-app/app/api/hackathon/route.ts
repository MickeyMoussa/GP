import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabaseServer";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      track,
      team_name,
      has_team,
      reason,
      idea,
      why_you,
      skills,
      tools,
      experience,
      members,
    } = body;

    const { data, error } = await supabaseServer
      .from("hackathon_registrations")
      .insert([
        {
          track_id: track,
          track_name: track,
          team_name,
          has_team,
          reason,
          idea,
          why_you,
          skills,
          tools,
          experience,
          members,
          status: "pending",
        },
      ])
      .select()
      .single();

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json(
        { ok: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true, record: data });
  } catch (err) {
    console.error("API /api/hackathon error:", err);
    return NextResponse.json(
      { ok: false, error: "Unexpected error" },
      { status: 500 }
    );
  }
}
