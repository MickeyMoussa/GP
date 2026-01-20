'use client';

import { FormEvent, useState } from "react";
import { CompetitionFormData } from "@/components/types/CompetitionFormData";
import { COMPETITIONS } from "@/components/constants/competitions";
import Checkbox from "@/components/Checkbox";
import SubmitButton from "@/components/SubmitButton";
import TextInput from "@/components/TextInput";
import TeamStatus from "@/components/TeamStatus";
import HackathonPicker from "@/components/HackathonPicker";
import PhoneInput from "@/components/PhoneInput";
import SubmissionSuccess from "@/components/SubmissionSuccess";
import type { Track } from "@/components/types/Track";

type Props = {
  onSubmit: (data: CompetitionFormData) => void;
  loading: boolean;
  error: string | null;
  success: boolean;
};

export default function CompetitionForm({
  onSubmit,
  loading,
  error,
  success,
}: Props) {
  const [gender, setGender] = useState<"male" | "female" | null>(null);
  const [selectedCompetitions, setSelectedCompetitions] = useState<string[]>([]);


  const visibleCompetitions = gender
    ? COMPETITIONS.filter(
        (competition: Track) =>
          competition.allowedGender === "both" ||
          competition.allowedGender === gender
      )
    : [];

  const hasTeamCompetition = selectedCompetitions.some((id) =>
  COMPETITIONS.find((competition: Track) => competition.id === id)?.requiresTeam
);


  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const phone =
  String(formData.get("countryCode") || "") +
  String(formData.get("phoneNumber") || "");

    const data: CompetitionFormData = {
      fullName: String(formData.get("fullName") || ""),
      gender: gender!, 
      phone,
      email: String(formData.get("email") || ""),
      city: String(formData.get("city") || ""),
      discord: String(formData.get("discord") || ""), 
      competitions: selectedCompetitions, 
      teamName: hasTeamCompetition
        ? String(formData.get("teamName") || "")
        : undefined,
      isLeader: hasTeamCompetition
        ? (formData.get("isLeader") as "yes" | "no")
        : undefined,
    };


    onSubmit(data);
  };

  return (
    <main className="min-h-screen bg-black text-white px-4 py-8 flex justify-center">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-6xl glass-box rounded-3xl p-6 md:p-10 space-y-8"
      >
        <h1 
        className="text-2xl md:text-3xl font-bold tracking-wider"
        style={{ fontFamily: "var(--font-gaming)" }}
      >
          Competition Registration
        </h1>

        {error && (
          <div className="text-red-500 text-sm">{error}</div>
        )}

       <div className="space-y-8">
  <TextInput
    label="Full Name"
    name="fullName"
    required
  />

  <TeamStatus
    name="gender"
    value={gender}
    onChange={(v) => setGender(v as "male" | "female")}
    title="Select your gender"
    options={[
      { label: "Male", value: "male" },
      { label: "Female", value: "female" },
    ]}
  />

  <PhoneInput required />


  <TextInput
    label="Email Address"
    name="email"
    type="email"
    required
    placeholder="example@email.com"
  />

  <TextInput
    label="City of Residence"
    name="city"
    required
  />

  <TextInput
  label="Discord Username"
  name="discord"
  required
/>


  {gender ? (
    <HackathonPicker
      name="competitionId"
      items={visibleCompetitions}
      onChange={setSelectedCompetitions}
    />
  ) : (
    <p className="text-sm text-white/50">
      Please select your gender to view available competitions
    </p>
  )}

  {hasTeamCompetition && (
    <div className="space-y-6">
      <TextInput
        label="Team Name"
        name="teamName"
        required
      />

      <TeamStatus
        name="isLeader"
        value={null}
        onChange={() => {}}
        title="Are you the team leader?"
        options={[
          { label: "Yes", value: "yes" },
          { label: "No", value: "no" },
        ]}
      />

      <p className="text-sm text-red-500">
         Please make sure all team members register using the same team name.
      </p>

    </div>
  )}
 
</div>


       

        <Checkbox
          name="ageConfirmed"
          required
          label="I confirm that I am 18 years old or above"
        />

        <Checkbox
          name="finalsConfirmed"
          required
          label="I confirm that I will attend the finals if I qualify"
        />



        <SubmitButton disabled={loading}>
          {loading ? "Submitting..." : "Register"}
        </SubmitButton>
      </form>
{success && (
  <SubmissionSuccess
    onClose={() => {
      window.location.reload(); 
    }}
  />
)}
    </main>
  );
}
