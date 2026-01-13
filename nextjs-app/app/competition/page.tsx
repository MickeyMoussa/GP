'use client';

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import MinimalNavBar from "@/components/MinimalNavBar";
import HackathonPicker from "@/components/fields/HackathonPicker";
import TeamStatus from "@/components/fields/TeamStatus";
import TeamMembers, { Member } from "@/components/fields/TeamMembers";
import EmergencyInput from "@/components/fields/EmergencyInput";
import NotesInput from "@/components/fields/NotesInput";
import Checkbox from "@/components/fields/Checkbox";
import SubmitButton from "@/components/fields/SubmitButton";
import TextInput from "@/components/fields/TextInput";
import { useLanguage, useTranslation } from "@/hooks/useLanguage";

const BackgroundParticlesClient = dynamic(
  () => import("@/components/BackgroundParticlesClient"),
  { ssr: false }
);

const COMPETITIONS = [
  { id: "c1", icon: "🏆", name: "Main Competition" },
  { id: "c2", icon: "💡", name: "Idea Pitch" },
  { id: "c3", icon: "🎨", name: "Design Challenge" },
  { id: "c4", icon: "🧩", name: "Problem Solving" },
];

export default function CompetitionPage() {
  const { language } = useLanguage();
  const { t } = useTranslation();
  const isArabic = language === "ar";
  const [lowEffectMode, setLowEffectMode] = useState(false);

  const [competition, setCompetition] = useState<string | null>(null);
  const [competitionError, setCompetitionError] = useState<string | null>(null);

  const [teamStatus, setTeamStatus] = useState<string | null>(null);
  const [teamStatusError, setTeamStatusError] = useState<string | null>(null);

  const [members, setMembers] = useState<Member[]>([{ id: 1 }]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setLowEffectMode(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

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

  const typographyClass = isArabic ? "font-arabic" : "font-sinter";
  const formSurface = lowEffectMode
    ? "bg-gray-900/85 border border-white/12 shadow-[0_18px_70px_-45px_rgba(0,0,0,0.75)]"
    : "bg-gray-900/50 backdrop-blur-sm border border-primary-pink/20 shadow-[0_30px_120px_-60px_rgba(0,0,0,0.85)]";

  return (
    <main
      className={`relative min-h-screen text-white bg-subtle-glow overflow-x-hidden ${typographyClass}`}
      dir={isArabic ? "rtl" : "ltr"}
    >
      <div className="fixed inset-0 bg-main-gradient z-0" />
      <MinimalNavBar />
      {!lowEffectMode && <BackgroundParticlesClient />}

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="mx-auto max-w-5xl space-y-8">
          {/* Header */}
          <header className="space-y-4 text-center">
            <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-wide">
              {isArabic ? "المسابقة" : "Competition"}
            </span>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight">
              {isArabic ? "تسجيل المسابقة" : "Competition Registration"}
            </h1>
            <p className="text-base sm:text-lg text-white/70 max-w-xl mx-auto">
              {isArabic
                ? "سجّل فريقك وشارك في المسابقة"
                : "Register your team and participate in the competition"}
            </p>
          </header>

          {/* Form */}
          <form onSubmit={onSubmit}>
            <div
              className={`relative ${formSurface} rounded-2xl sm:rounded-3xl overflow-hidden hover:border-primary-pink/40 transition-all duration-300`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4 px-6 sm:px-8 py-6 border-b border-white/10">
                <div>
                  <p className="text-sm text-white/60">
                    {isArabic ? "التسجيل" : "Registration"}
                  </p>
                  <p className="text-2xl font-semibold mt-1">
                    {isArabic ? "فريقك ومشاركتك" : "Your Team & Entry"}
                  </p>
                </div>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide">
                  {isArabic ? "مطلوب" : "Required"}
                </span>
              </div>

              <div className="p-5 sm:p-6 md:p-8 lg:p-10 grid gap-10 lg:gap-12 grid-cols-1 lg:grid-cols-2 items-start">
                <div className="space-y-8">
                  <HackathonPicker
                    hackathons={COMPETITIONS}
                    selected={competition}
                    onSelect={(id) => {
                      setCompetition(id);
                      setCompetitionError(null);
                    }}
                    error={competitionError}
                    title={isArabic ? "اختر المسابقة" : "Choose the competition"}
                  />

                  <TextInput
                    label={isArabic ? "اسم الفريق (اختياري)" : "Team name (optional, unless specified)"}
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

                  <div className="block lg:hidden">
                    {teamStatus === "have" && (
                      <TeamMembers members={members} onAdd={addMember} />
                    )}
                  </div>

                  <EmergencyInput />

                  <NotesInput />
                </div>

                <div className="space-y-8 hidden lg:block">
                  {teamStatus === "have" && (
                    <TeamMembers members={members} onAdd={addMember} />
                  )}
                </div>
              </div>

              <div className="px-5 sm:px-6 md:px-8 lg:px-10 py-5 sm:py-6 border-t border-white/10 space-y-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="w-full sm:w-56 order-2 sm:order-1">
                    <SubmitButton>
                      {isArabic ? "تسجيل" : "Register"}
                    </SubmitButton>
                  </div>

                  <div className="space-y-2 order-1 sm:order-2 sm:text-right">
                    <Checkbox
                      required
                      label={
                        isArabic
                          ? "أوافق على شروط وأحكام الفعالية / سياسة الخصوصية."
                          : "I agree to the event's terms & conditions / privacy policy."
                      }
                    />
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
