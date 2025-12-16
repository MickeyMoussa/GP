"use client";

import { useState } from "react";

import HackathonPicker from "../fields/HackathonPicker";
import HackathonMembers from "../fields/HackathonMembers";
import NotesInput from "../fields/NotesInput";
import Checkbox from "../fields/Checkbox";
import SubmitButton from "../fields/SubmitButton";
import SuccessMessage from "../fields/SuccessMessage";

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
      <main className="min-h-screen bg-black text-white px-4 py-8 flex justify-center items-center">
        <SuccessMessage
          title="Hackathon registration completed!"
          message="Your team information has been received. You’ll get a confirmation email soon."
          onReset={() => setSubmitted(false)}
        />
      </main>
    );
  }

  return (
    <main
      className="min-h-screen bg-black text-white px-4 py-8 flex justify-center"
      dir="ltr"
    >
      <div className="w-full max-w-6xl glass-box rounded-3xl p-6 md:p-10">
        <h1 className="text-2xl md:text-3xl font-semibold mb-8">
          Hackathon Registration
        </h1>

        <form
          onSubmit={onSubmit}
          className="grid grid-cols-1 lg:grid-cols-2 gap-10"
        >
          <div className="space-y-8">
            <HackathonPicker
              hackathons={TRACKS}
              selected={track}
              onSelect={(id: string) => {
                setTrack(id);
                setTrackError(null);
              }}
              error={trackError}
              title="Choose the hackathon"
            />

            <div className="input-underline">
              <label className="block text-sm text-white/80 mb-2">
                Team name (optional, unless specified)
              </label>
              <input
                name="teamName"
                className="w-full bg-transparent outline-none py-2 placeholder-white/40"
                placeholder="Team name"
              />
            </div>

            <NotesInput
              name="reason"
              label="Reason for joining this track"
              rows={2}
              placeholder="Briefly tell us why you chose this track..."
            />

            <NotesInput
              name="idea"
              label="Idea / Project concept"
              rows={2}
              placeholder="Brief explanation of your idea / project concept..."
            />

            <NotesInput
              name="why_you"
              label="Why should we select your team over others?"
              rows={2}
              placeholder="Tell us why your team stands out..."
            />

            <NotesInput
              name="skills"
              label="Relevant Skills"
              rows={2}
              placeholder="List the skills most relevant to your chosen track..."
            />

            <NotesInput
              name="tools"
              label="Programming / Tools / Software"
              rows={2}
              placeholder="List the programming languages, tools, or software you know..."
            />

            <NotesInput
              name="experience"
              label="Previous Experience"
              rows={2}
              placeholder="Projects, competitions, research, or internships related to gaming, AI, marketing, or gamification..."
            />

            <div className="block lg:hidden">
              <HackathonMembers
                membersCount={membersCount}
                onAddMember={addMember}
              />
            </div>

            <Checkbox required label="I agree to the terms & privacy policy." />

            {submitError && <div className="input-error-text">{submitError}</div>}

            <SubmitButton disabled={submitting}>
              {submitting ? "Submitting..." : "Register"}
            </SubmitButton>
          </div>

          <div className="space-y-6 hidden lg:block">
            <HackathonMembers membersCount={membersCount} onAddMember={addMember} />
          </div>
        </form>
      </div>
    </main>
  );
}

