'use client';

import { useState } from "react";
import HackathonPicker from "@/components/fields/HackathonPicker";
import TeamStatus from "@/components/fields/TeamStatus";
import TeamMembers, { Member } from "@/components/fields/TeamMembers";
import EmergencyInput from "@/components/fields/EmergencyInput";
import NotesInput from "@/components/fields/NotesInput";
import Checkbox from "@/components/fields/Checkbox";
import SubmitButton from "@/components/fields/SubmitButton";
import TextInput from "@/components/fields/TextInput";

const COMPETITIONS = [
  { id: "c1", icon: "🏆", name: "Main Competition" },
  { id: "c2", icon: "💡", name: "Idea Pitch" },
  { id: "c3", icon: "🎨", name: "Design Challenge" },
  { id: "c4", icon: "🧩", name: "Problem Solving" },
];

export default function CompetitionPage() {
  const [competition, setCompetition] = useState<string | null>(null);
  const [competitionError, setCompetitionError] = useState<string | null>(null);

  const [teamStatus, setTeamStatus] = useState<string | null>(null);
  const [teamStatusError, setTeamStatusError] = useState<string | null>(null);

  const [members, setMembers] = useState<Member[]>([{ id: 1 }]);

  const addMember = () =>
    setMembers((prev) => [...prev, { id: prev.length + 1 }]);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    let hasError = false;

    if (!competition) {
      setCompetitionError("Please choose a competition.");
      hasError = true;
    }

    if (!teamStatus) {
      setTeamStatusError("Please select a team option.");
      hasError = true;
    }

    if (hasError) return;

    alert("Competition registration submitted ✅");
  };

  return (
    <main className="min-h-screen bg-black text-white px-4 py-8 flex justify-center">
      <form
        onSubmit={onSubmit}
        dir="ltr"
        className="w-full max-w-6xl glass-box rounded-3xl p-6 md:p-10 space-y-8"
      >
        <h1 className="text-2xl md:text-3xl font-semibold">
          Competition Registration
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <div className="space-y-8">
            <HackathonPicker
              hackathons={COMPETITIONS}
              selected={competition}
              onSelect={(id) => {
                setCompetition(id);
                setCompetitionError(null);
              }}
              error={competitionError}
              title="Choose the competition"
            />

            <TextInput
              label="Team name (optional, unless specified)"
              name="teamName"
            />

            <TeamStatus
              value={teamStatus}
              onChange={(v) => {
                setTeamStatus(v);
                setTeamStatusError(null);
              }}
              error={teamStatusError}
            />

            <div className="block md:hidden">
              {teamStatus === "have" && (
                <TeamMembers members={members} onAdd={addMember} />
              )}
            </div>

            <EmergencyInput />

            <NotesInput />
          </div>

          <div className="space-y-8 hidden md:block">
            {teamStatus === "have" && (
              <TeamMembers members={members} onAdd={addMember} />
            )}
          </div>
        </div>

        <div className="space-y-4 pt-2">
          <Checkbox
            required
            label={
              <>I agree to the event’s terms &amp; conditions / privacy policy.</>
            }
          />

          <SubmitButton>Register</SubmitButton>
        </div>
      </form>
    </main>
  );
}
