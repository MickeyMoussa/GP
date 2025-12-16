"use client";

import { useState } from "react";

import BackgroundParticles from "../../components/BackgroundParticles";
import MinimalNavBar from "../../components/MinimalNavBar";
import HackathonPicker from "@/components/fields/HackathonPicker";
import HackathonMembers from "@/components/fields/HackathonMembers";
import NotesInput from "@/components/fields/NotesInput";
import TextInput from "@/components/fields/TextInput";
import Checkbox from "@/components/fields/Checkbox";
import SubmitButton from "@/components/fields/SubmitButton";
import SuccessMessage from "@/components/fields/SuccessMessage";

type Track = {
  id: string;
  icon: string;
  name: string;
};

const TRACKS: Track[] = [
  { id: "gamification", icon: "", name: "Gamification in Various Domains" },
  { id: "marketing", icon: "", name: "Marketing & Monetization in Gaming" },
  { id: "ai", icon: "", name: "AI & Data Analysis in Gaming" },
];

type HackathonPayload = {
  track: string | null;
  team_name: string | null;
  has_team: boolean;
  reason: string | null;
  idea: string | null;
  why_you: string | null;
  skills: string | null;
  tools: string | null;
  experience: string | null;
  members: Array<{
    index: number;
    fullName?: string;
    studentId?: string;
    nationalId?: string;
    personalEmail?: string;
    kfupmEmail?: string;
    mobile?: string;
    school?: string;
    standing?: string;
  }>;
};

export default function HackathonPage() {
  const [track, setTrack] = useState<string | null>(null);
  const [trackError, setTrackError] = useState<string | null>(null);

  const [membersCount, setMembersCount] = useState(3);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const addMember = () => {
    setMembersCount((prev) => Math.min(prev + 1, 4));
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);

    let errorExists = false;

    if (!track) {
      setTrackError("Please choose a track.");
      errorExists = true;
    }

    if (errorExists) return;

    const fd = new FormData(e.currentTarget);

    const payload: HackathonPayload = {
      track,
      team_name: fd.get("teamName")?.toString().trim() || null,
      has_team: true,
      reason: fd.get("reason")?.toString().trim() || null,
      idea: fd.get("idea")?.toString().trim() || null,
      why_you: fd.get("why_you")?.toString().trim() || null,
      skills: fd.get("skills")?.toString().trim() || null,
      tools: fd.get("tools")?.toString().trim() || null,
      experience: fd.get("experience")?.toString().trim() || null,
      members: [],
    };

    for (let i = 1; i <= membersCount; i++) {
      const fullName = fd.get(`member_${i}_full_name`)?.toString().trim();
      const personalEmail = fd
        .get(`member_${i}_personal_email`)
        ?.toString()
        .trim();
      const mobile = fd.get(`member_${i}_mobile`)?.toString().trim();

      if (!fullName && !personalEmail && !mobile) continue;

      payload.members.push({
        index: i,
        fullName,
        studentId: fd.get(`member_${i}_student_id`)?.toString().trim(),
        nationalId: fd.get(`member_${i}_national_id`)?.toString().trim(),
        personalEmail,
        kfupmEmail: fd.get(`member_${i}_kfupm_email`)?.toString().trim(),
        mobile,
        school: fd.get(`member_${i}_school`)?.toString().trim(),
        standing: fd.get(`member_${i}_standing`)?.toString().trim(),
      });
    }

    try {
      setSubmitting(true);

      const res = await fetch("/api/hackathon", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();

      if (!res.ok || !json.ok) {
        throw new Error(json.error || "Failed to submit");
      }

      setSubmitted(true);
    } catch (err) {
      console.error(err);
      setSubmitError("Something went wrong, please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <main className="relative min-h-screen text-white bg-subtle-glow overflow-x-hidden">
        <div className="fixed inset-0 bg-main-gradient z-0" />
        <MinimalNavBar />
        <BackgroundParticles />

        <div className="relative z-10 flex items-center justify-center px-4 py-16">
          <div className="w-full max-w-3xl">
            <SuccessMessage
              title="Hackathon registration completed!"
              message="Your team information has been received. You’ll get a confirmation email soon."
              onReset={() => setSubmitted(false)}
            />
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen text-white bg-subtle-glow overflow-x-hidden" dir="ltr">
      <div className="fixed inset-0 bg-main-gradient z-0" />
      <MinimalNavBar />
      <BackgroundParticles />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="mx-auto max-w-6xl space-y-10">
          <header className="space-y-6">
            <div className="flex flex-wrap items-center gap-3 text-sm text-white/70">
              <span className="rounded-full bg-white/10 px-4 py-1 font-semibold uppercase tracking-wide">
                Gaming Plus Hackathon
              </span>
              <span className="h-px w-10 bg-white/20" />
              <span>Form your crew, lock your track, and submit your idea.</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-sinter leading-tight">
                Build something bold for the arena
              </h1>
              <p className="text-lg text-white/75 max-w-3xl">
                Choose a track, add your team, and pitch your concept. We&apos;re prioritizing teams with clear outcomes, fast execution, and creative gameplay thinking.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-black/30 px-5 py-4 backdrop-blur-xl shadow-[0_10px_40px_-30px_rgba(0,0,0,0.8)]">
                <p className="text-sm text-white/60">Build window</p>
                <p className="mt-1 text-xl font-semibold text-white">48 hours</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/30 px-5 py-4 backdrop-blur-xl shadow-[0_10px_40px_-30px_rgba(0,0,0,0.8)]">
                <p className="text-sm text-white/60">Team size</p>
                <p className="mt-1 text-xl font-semibold text-white">3–4 members</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/30 px-5 py-4 backdrop-blur-xl shadow-[0_10px_40px_-30px_rgba(0,0,0,0.8)]">
                <p className="text-sm text-white/60">Focus</p>
                <p className="mt-1 text-xl font-semibold text-white">Gaming · AI · Marketing</p>
              </div>
            </div>
          </header>

          <form onSubmit={onSubmit}>
            <div className="rounded-3xl border border-white/10 bg-black/40 backdrop-blur-xl shadow-[0_30px_120px_-60px_rgba(0,0,0,0.85)] overflow-hidden">
              <div className="flex flex-wrap items-start justify-between gap-4 px-6 sm:px-8 py-6 border-b border-white/10">
                <div>
                  <p className="text-sm text-white/60">Registration</p>
                  <p className="text-2xl font-semibold mt-1">Your team & idea</p>
                </div>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide">
                  Required
                </span>
              </div>

              <div className="p-6 sm:p-8 lg:p-10 grid gap-10 lg:grid-cols-2 items-start">
                <section className="space-y-10">
                  <div className="space-y-4">
                    <HackathonPicker
                      hackathons={TRACKS}
                      selected={track}
                      onSelect={(id: string) => {
                        setTrack(id);
                        setTrackError(null);
                      }}
                      error={trackError}
                      title="Choose your track"
                    />
                    <p className="text-sm text-white/65">
                      Pick one of the three tracks. Use the info icon to see what judges expect to see.
                    </p>
                  </div>

                  <div className="space-y-8">
                    <TextInput label="Team name (optional)" name="teamName" />

                    <div className="grid gap-6 sm:grid-cols-2">
                      <NotesInput
                        name="reason"
                        label="Reason for joining this track"
                        rows={2}
                        placeholder="Why this problem space matters to you..."
                      />
                      <NotesInput
                        name="idea"
                        label="Idea / Project concept"
                        rows={2}
                        placeholder="What are you planning to build?"
                      />
                    </div>

                    <NotesInput
                      name="why_you"
                      label="Why should we select your team over others?"
                      rows={2}
                      placeholder="Tell us why your team stands out..."
                    />
                  </div>

                  <div className="space-y-8">
                    <div className="grid gap-6 sm:grid-cols-2">
                      <NotesInput
                        name="skills"
                        label="Relevant skills"
                        rows={2}
                        placeholder="Design, engineering, product, growth, or domain strengths..."
                      />
                      <NotesInput
                        name="tools"
                        label="Programming / Tools / Software"
                        rows={2}
                        placeholder="Languages, engines, data stacks, or design tools you ship with..."
                      />
                    </div>

                    <NotesInput
                      name="experience"
                      label="Previous experience"
                      rows={2}
                      placeholder="Projects, competitions, research, or internships connected to gaming, AI, or marketing..."
                    />
                    <p className="text-sm text-white/60">
                      Examples: game design, UI/UX, data analysis, AI/ML, community building, monetization, Unity, Python, SQL, Figma, or past competitions/research with your role.
                    </p>
                  </div>
                </section>

                <aside className="space-y-8">
                  <section className="rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-6 space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-lg font-semibold">Team roster</p>
                      <span className="text-sm text-white/60">3–4 members</span>
                    </div>
                    <p className="text-sm text-white/60">
                      Members 1–3 are required. Member 4 is optional. Add each member&apos;s full name, IDs, personal/KFUPM email, mobile, school, and standing.
                    </p>
                    <HackathonMembers membersCount={membersCount} onAddMember={addMember} />
                  </section>

                  <section className="rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-6 space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="h-10 w-10 rounded-full bg-gradient-to-br from-[#ec0144] to-[#cb01b6] flex items-center justify-center text-lg font-bold">
                        i
                      </span>
                      <div>
                        <p className="text-lg font-semibold">Event details</p>
                        <p className="text-sm text-white/60">Everything you need before you join.</p>
                      </div>
                    </div>
                    <div className="space-y-3 text-sm text-white/75">
                      <div className="flex items-start gap-3">
                        <span className="mt-1 h-2 w-2 rounded-full bg-[#ec0144]" />
                        <p><strong className="text-white">Check-in:</strong> 8:30 AM — arrive early for team setup.</p>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="mt-1 h-2 w-2 rounded-full bg-[#cb01b6]" />
                        <p><strong className="text-white">Mentors:</strong> Product, design, and engineering support on-site.</p>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="mt-1 h-2 w-2 rounded-full bg-[#f472b6]" />
                        <p><strong className="text-white">Judging:</strong> Weighted on impact, execution speed, and polish.</p>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="mt-1 h-2 w-2 rounded-full bg-[#fb7185]" />
                        <p><strong className="text-white">Demos:</strong> 4-minute pitch + 2-minute Q&A per team.</p>
                      </div>
                    </div>
                  </section>

                  <section className="rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-6 space-y-4">
                    <p className="text-lg font-semibold">What helps you stand out</p>
                    <ul className="space-y-3 text-sm text-white/75">
                      <li className="flex items-start gap-3">
                        <span className="mt-1 h-2.5 w-2.5 rounded-full bg-white/60" />
                        Ship-ready prototypes over slides; show real interactions.
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="mt-1 h-2.5 w-2.5 rounded-full bg-white/60" />
                        Clear ownership across tech, design, and storytelling.
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="mt-1 h-2.5 w-2.5 rounded-full bg-white/60" />
                        Metrics you&apos;re aiming to move and how you&apos;ll measure them.
                      </li>
                    </ul>
                  </section>
                </aside>
              </div>

              <div className="px-6 sm:px-8 lg:px-10 py-6 border-t border-white/10 space-y-4">
                <Checkbox required label="I agree to the terms & privacy policy." />
                {submitError && <div className="text-sm text-rose-300">{submitError}</div>}

                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="w-full sm:w-56">
                    <SubmitButton disabled={submitting}>
                      {submitting ? "Submitting..." : "Register"}
                    </SubmitButton>
                  </div>
                  <p className="text-sm text-white/60">
                    Expect a confirmation email within 24 hours after submission.
                  </p>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
