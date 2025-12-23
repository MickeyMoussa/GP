"use client";

import { useEffect, useState } from "react";
import BackgroundParticlesClient from "../../components/BackgroundParticlesClient";
import MinimalNavBar from "../../components/MinimalNavBar";
import HackathonPicker from "@/components/fields/HackathonPicker";
import HackathonMembers from "@/components/fields/HackathonMembers";
import NotesInput from "@/components/fields/NotesInput";
import TextInput from "@/components/fields/TextInput";
import Checkbox from "@/components/fields/Checkbox";
import SubmitButton from "@/components/fields/SubmitButton";
import SuccessMessage from "@/components/fields/SuccessMessage";
import { useLanguage, useTranslation } from "@/hooks/useLanguage";

type Track = {
  id: string;
  icon: string;
  name: string;
  nameAr: string;
};

const TRACKS: Track[] = [
  { id: "gamification", icon: "", name: "Gamification in Various Domains", nameAr: "القيمفيكاشن في مجالات مختلفة" },
  { id: "marketing", icon: "", name: "Marketing & Monetization in Gaming", nameAr: "التسويق والربح من الألعاب" },
  { id: "ai", icon: "", name: "AI & Data Analysis in Gaming", nameAr: "الذكاء الاصطناعي وتحليل البيانات في الألعاب" },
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
  const { language } = useLanguage();
  const { t } = useTranslation();
  const isArabic = language === 'ar';
  const [lowEffectMode, setLowEffectMode] = useState(false);
  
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

    if (!e.currentTarget.reportValidity()) return;

    let errorExists = false;

    if (!track) {
      setTrackError(t('hackathon.pleaseChooseTrack'));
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
      setSubmitError(t('hackathon.submitError'));
    } finally {
      setSubmitting(false);
    }
  };

  // Get localized tracks based on current language
  const localizedTracks = TRACKS.map(track => ({
    ...track,
    name: isArabic ? track.nameAr : track.name
  }));

  const typographyClass = isArabic ? 'font-arabic' : 'font-sinter';
  const cardSurface = lowEffectMode
    ? 'bg-gray-900/80 border border-white/12 shadow-[0_10px_30px_-20px_rgba(0,0,0,0.6)]'
    : 'bg-gray-900/50 backdrop-blur-sm border border-primary-pink/20 shadow-[0_10px_40px_-30px_rgba(0,0,0,0.8)]';
  const lightSurface = lowEffectMode
    ? 'bg-gray-900/70 border border-white/12 shadow-[0_8px_24px_-18px_rgba(0,0,0,0.65)]'
    : 'bg-white/5 backdrop-blur-sm border border-white/10 shadow-[0_10px_40px_-30px_rgba(0,0,0,0.8)]';
  const formSurface = lowEffectMode
    ? 'bg-gray-900/85 border border-white/12 shadow-[0_18px_70px_-45px_rgba(0,0,0,0.75)]'
    : 'bg-gray-900/50 backdrop-blur-sm border border-primary-pink/20 shadow-[0_30px_120px_-60px_rgba(0,0,0,0.85)]';

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setLowEffectMode(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  if (submitted) {
    return (
      <main className={`relative min-h-screen text-white bg-subtle-glow overflow-x-hidden ${typographyClass}`} dir={isArabic ? 'rtl' : 'ltr'}>
        <div className="fixed inset-0 bg-main-gradient z-0" />
        <MinimalNavBar />
        {!lowEffectMode && <BackgroundParticlesClient />}

        <div className="relative z-10 flex items-center justify-center px-4 py-24 sm:py-36">
          <div className="w-full max-w-3xl">
            <SuccessMessage
              title={t('hackathon.successTitle')}
              message={t('hackathon.successMessage')}
              onReset={() => setSubmitted(false)}
            />
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className={`relative min-h-screen text-white bg-subtle-glow overflow-x-hidden ${typographyClass}`} dir={isArabic ? 'rtl' : 'ltr'}>
      <div className="fixed inset-0 bg-main-gradient z-0" />
      <MinimalNavBar />
      {!lowEffectMode && <BackgroundParticlesClient />}

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="mx-auto max-w-5xl space-y-10">
          <header className="space-y-6">
            <div className="flex flex-wrap items-center gap-3 text-sm text-white/70">
              <span className="rounded-full bg-white/10 px-4 py-1 font-semibold uppercase tracking-wide">
                {t('hackathon.badge')}
              </span>
              <span className="h-px w-10 bg-white/20" />
              <span>{t('hackathon.tagline')}</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
                {t('hackathon.title')}
              </h1>
              <p className="text-lg text-white/75 max-w-3xl">
                {t('hackathon.subtitle')}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className={`relative ${cardSurface} rounded-2xl sm:rounded-3xl px-5 py-5 hover:border-primary-pink/40 transition-all duration-300`}>
                <p className="text-sm text-white/60">{t('hackathon.buildWindow')}</p>
                <p className="mt-1 text-xl font-semibold text-white">{t('hackathon.buildWindowValue')}</p>
              </div>
              <div className={`relative ${cardSurface} rounded-2xl sm:rounded-3xl px-5 py-5 hover:border-primary-pink/40 transition-all duration-300`}>
                <p className="text-sm text-white/60">{t('hackathon.teamSize')}</p>
                <p className="mt-1 text-xl font-semibold text-white">{t('hackathon.teamSizeValue')}</p>
              </div>
              <div className={`relative ${cardSurface} rounded-2xl sm:rounded-3xl px-5 py-5 hover:border-primary-pink/40 transition-all duration-300`}>
                <p className="text-sm text-white/60">{t('hackathon.focus')}</p>
                <p className="mt-1 text-xl font-semibold text-white">{t('hackathon.focusValue')}</p>
              </div>
            </div>
          </header>
          
          <section className={`relative ${cardSurface} rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-10 hover:border-primary-pink/40 transition-all duration-300 space-y-4`}>
            <div className="flex items-center gap-3">
              <span className="h-10 w-10 rounded-full bg-gradient-to-br from-[#ec0144] to-[#cb01b6] flex items-center justify-center text-lg font-bold">
                i
              </span>
              <div>
                <p className="text-lg font-semibold">{t('hackathon.eventDetails')}</p>
                <p className="text-sm text-white/60">{t('hackathon.eventDetailsSubtitle')}</p>
              </div>
            </div>
            <div className="space-y-3 text-sm text-white/75">
              <div className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-[#ec0144]" />
                <p><strong className="text-white">{t('hackathon.checkIn')}</strong> {t('hackathon.checkInDesc')}</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-[#cb01b6]" />
                <p><strong className="text-white">{t('hackathon.mentors')}</strong> {t('hackathon.mentorsDesc')}</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-[#f472b6]" />
                <p><strong className="text-white">{t('hackathon.judging')}</strong> {t('hackathon.judgingDesc')}</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-[#fb7185]" />
                <p><strong className="text-white">{t('hackathon.demos')}</strong> {t('hackathon.demosDesc')}</p>
              </div>
            </div>
          </section>
          <form onSubmit={onSubmit}>
            <div className={`relative ${formSurface} rounded-2xl sm:rounded-3xl overflow-hidden p-0 hover:border-primary-pink/40 transition-all duration-300`}>
              <div className="flex flex-wrap items-start justify-between gap-4 px-6 sm:px-8 py-6 border-b border-white/10">
                <div>
                  <p className="text-sm text-white/60">{t('hackathon.registration')}</p>
                  <p className="text-2xl font-semibold mt-1">{t('hackathon.yourTeamAndIdea')}</p>
                </div>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide">
                  {t('hackathon.required')}
                </span>
              </div>

              <div className="p-6 sm:p-8 lg:p-10 grid gap-12 lg:grid-cols-[1.05fr,0.95fr] items-start">
                <section className="space-y-10">
                  <div className="space-y-4">
                    <HackathonPicker
                      hackathons={localizedTracks}
                      selected={track}
                      onSelect={(id: string) => {
                        setTrack(id);
                        setTrackError(null);
                      }}
                      error={trackError}
                      title={t('hackathon.chooseTrack')}
                    />
                    <p className="text-sm text-white/65">
                      {t('hackathon.chooseTrackDesc')}
                    </p>
                  </div>

                  <div className="space-y-8">
                    <TextInput
                      label={t('hackathon.teamName')}
                      name="teamName"
                      required
                    />

                    <div className="grid gap-6 sm:grid-cols-2">
                      <NotesInput
                        name="reason"
                        label={t('hackathon.reason')}
                        rows={2}
                        placeholder={t('hackathon.reasonPlaceholder')}
                        required
                      />
                      <NotesInput
                        name="idea"
                        label={t('hackathon.idea')}
                        rows={2}
                        placeholder={t('hackathon.ideaPlaceholder')}
                        required
                      />
                    </div>

                    <NotesInput
                      name="why_you"
                      label={t('hackathon.whyYou')}
                      rows={2}
                      placeholder={t('hackathon.whyYouPlaceholder')}
                      required
                    />
                  </div>

                  <div className="space-y-8">
                    <div className="grid gap-6 sm:grid-cols-2">
                      <NotesInput
                        name="skills"
                        label={t('hackathon.skills')}
                        rows={2}
                        placeholder={t('hackathon.skillsPlaceholder')}
                        required
                      />
                      <NotesInput
                        name="tools"
                        label={t('hackathon.tools')}
                        rows={2}
                        placeholder={t('hackathon.toolsPlaceholder')}
                        required
                      />
                    </div>

                    <NotesInput
                      name="experience"
                      label={t('hackathon.experience')}
                      rows={2}
                      placeholder={t('hackathon.experiencePlaceholder')}
                      required
                    />
                    <p className="text-sm text-white/60">
                      {t('hackathon.experienceExamples')}
                    </p>
                  </div>
                </section>

                <aside className="space-y-8">
                  <section className={`rounded-2xl ${lightSurface} p-5 sm:p-6 space-y-4`}>
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-lg font-semibold">{t('hackathon.teamRoster')}</p>
                      <span className="text-sm text-white/60">{t('hackathon.teamRosterRange')}</span>
                    </div>
                    <p className="text-sm text-white/60">
                      {t('hackathon.teamRosterDesc')}
                    </p>
                    <HackathonMembers membersCount={membersCount} onAddMember={addMember} />
                  </section>

                  <section className={`rounded-2xl ${lightSurface} p-5 sm:p-6 space-y-4`}>
                    <p className="text-lg font-semibold">{t('hackathon.standOut')}</p>
                    <ul className="space-y-3 text-sm text-white/75">
                      <li className="flex items-start gap-3">
                        <span className="mt-1 h-2.5 w-2.5 rounded-full bg-white/60" />
                        {t('hackathon.standOut1')}
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="mt-1 h-2.5 w-2.5 rounded-full bg-white/60" />
                        {t('hackathon.standOut2')}
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="mt-1 h-2.5 w-2.5 rounded-full bg-white/60" />
                        {t('hackathon.standOut3')}
                      </li>
                    </ul>
                  </section>
                </aside>
              </div>

              <div className="px-6 sm:px-8 lg:px-10 py-6 border-t border-white/10 space-y-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="w-full sm:w-56">
                    <SubmitButton disabled={submitting}>
                      {submitting ? t('hackathon.submitting') : t('hackathon.register')}
                    </SubmitButton>
                  </div>

                  <div className="space-y-2 sm:text-right">
                    <Checkbox required label={t('hackathon.agreeTerms')} />
                    {submitError && <div className="text-sm text-rose-300">{submitError}</div>}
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
