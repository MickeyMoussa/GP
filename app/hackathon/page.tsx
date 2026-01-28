"use client";

import { useEffect, useState } from "react";
import MinimalNavBar from "../../components/MinimalNavBar";
import HackathonPicker from "@/components/fields/HackathonPicker";
import HackathonMembers from "@/components/fields/HackathonMembers";
import NotesInput from "@/components/fields/NotesInput";
import TextInput from "@/components/fields/TextInput";
import Checkbox from "@/components/fields/Checkbox";
import SubmitButton from "@/components/fields/SubmitButton";
import SuccessMessage from "@/components/fields/SuccessMessage";
import ClosedPageNotice from "@/components/ClosedPageNotice";
import { useLanguage, useTranslation } from "@/hooks/useLanguage";
import Image from "next/image";

type Track = {
  id: string;
  icon: string;
  name: string;
  nameAr: string;
  isFull?: boolean;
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
  idea_brief: string | null;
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
  const isRegistrationClosed = true;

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
      idea_brief: fd.get("ideaBrief")?.toString().trim() || null,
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
    ? 'border border-white/12 bg-[#1b0c14]/90 shadow-[0_10px_30px_-20px_rgba(0,0,0,0.6)]'
    : 'border border-white/10 bg-gradient-to-br from-[#2b1322]/96 via-[#180b15]/98 to-[#0f070d]/98 shadow-[0_38px_90px_-50px_rgba(236,1,68,0.35)]';
  const lightSurface = lowEffectMode
    ? 'border border-white/12 bg-[#160b15]/90 shadow-[0_8px_24px_-18px_rgba(0,0,0,0.65)]'
    : 'border border-white/10 bg-[#160b15]/92 shadow-[0_18px_50px_-35px_rgba(236,1,68,0.32)]';
  const formSurface = lowEffectMode
    ? 'border border-white/12 bg-[#1b0c14]/92 shadow-[0_18px_70px_-45px_rgba(0,0,0,0.75)]'
    : 'border border-white/10 bg-gradient-to-br from-[#2b1322]/96 via-[#180b15]/98 to-[#0f070d]/98 shadow-[0_38px_90px_-50px_rgba(236,1,68,0.35)]';

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setLowEffectMode(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  if (isRegistrationClosed) {
    return (
      <main className={`relative min-h-screen text-white bg-subtle-glow overflow-x-hidden ${typographyClass}`} dir={isArabic ? 'rtl' : 'ltr'}>
        <div className="fixed inset-0 bg-main-gradient z-0" />
        <MinimalNavBar />

        <div className="relative z-10 flex items-center justify-center px-4 py-24 sm:py-36">
          <div className="w-full max-w-3xl space-y-8 text-center">
            <div className="flex flex-wrap items-center justify-center gap-6 mb-2">
              <Image
                src="/gosiwh.png"
                alt="GOSI"
                width={440}
                height={200}
                className="h-36 w-auto"
              />
              <Image
                src="/gaming-plus-kfupm-logo.png"
                alt="Gaming Plus"
                width={360}
                height={150}
                className="h-28 w-auto"
              />
              <Image
                src="/DSA.png"
                alt="KFUPM Student Affairs"
                width={320}
                height={140}
                className="h-24 w-auto"
              />
            </div>
            <ClosedPageNotice
              title={isArabic ? "التسجيل مغلق حالياً" : "Registration Closed"}
              message={
                isArabic
                  ? "تم إغلاق التسجيل في الهاكاثون. تابعونا للتحديثات القادمة."
                  : "Hackathon registration is currently closed. Stay tuned for upcoming updates."
              }
              ctaLabel={isArabic ? "العودة للرئيسية" : "Back to Home"}
              ctaHref="/"
            />
          </div>
        </div>
      </main>
    );
  }

  if (submitted) {
    return (
      <main className={`relative min-h-screen text-white bg-subtle-glow overflow-x-hidden ${typographyClass}`} dir={isArabic ? 'rtl' : 'ltr'}>
        <div className="fixed inset-0 bg-main-gradient z-0" />
        <MinimalNavBar />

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

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="mx-auto max-w-5xl space-y-10">
          <header className="space-y-6">
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex flex-wrap items-center justify-center gap-6 mb-2">
                <Image
                  src="/gosiwh.png"
                  alt="GOSI"
                  width={440}
                  height={176}
                  className="h-36 w-auto"
                />
                <Image
                  src="/gaming-plus-kfupm-logo.png"
                  alt="Gaming Plus"
                  width={320}
                  height={120}
                  className="h-28 w-auto"
                />
                <Image
                  src="/DSA.png"
                  alt="KFUPM Student Affairs"
                  width={280}
                  height={120}
                  className="h-24 w-auto"
                />
              </div>
            </div>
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
              <a 
                href="https://xczjomfetlbsbgkdkcua.supabase.co/storage/v1/object/public/files/Hackathon%20Brief%20(1).pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary-pink hover:text-white transition-colors duration-200 text-sm font-medium"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {isArabic ? 'معلومات إضافية' : 'More Information'}
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className={`relative ${cardSurface} rounded-2xl sm:rounded-3xl px-5 py-5 hover:border-primary-pink/40 transition-all duration-300 overflow-hidden`}>
                {!lowEffectMode && (
                  <>
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ff2491]/70 via-[#cb01b6]/60 to-transparent" />
                    <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_80%_20%,rgba(236,1,68,0.22),transparent_55%)]" />
                  </>
                )}
                <p className="text-sm text-white/60">{t('hackathon.buildWindow')}</p>
                <p className="mt-1 text-xl font-semibold text-white">{t('hackathon.buildWindowValue')}</p>
              </div>
              <div className={`relative ${cardSurface} rounded-2xl sm:rounded-3xl px-5 py-5 hover:border-primary-pink/40 transition-all duration-300 overflow-hidden`}>
                {!lowEffectMode && (
                  <>
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ff2491]/70 via-[#cb01b6]/60 to-transparent" />
                    <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_80%_20%,rgba(236,1,68,0.22),transparent_55%)]" />
                  </>
                )}
                <p className="text-sm text-white/60">{t('hackathon.location')}</p>
                <p className="mt-1 text-xl font-semibold text-white">{t('hackathon.locationValue')}</p>
              </div>
              <div className={`relative ${cardSurface} rounded-2xl sm:rounded-3xl px-5 py-5 hover:border-primary-pink/40 transition-all duration-300 overflow-hidden`}>
                {!lowEffectMode && (
                  <>
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ff2491]/70 via-[#cb01b6]/60 to-transparent" />
                    <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_80%_20%,rgba(236,1,68,0.22),transparent_55%)]" />
                  </>
                )}
                <p className="text-sm text-white/60">{t('hackathon.teamSize')}</p>
                <p className="mt-1 text-xl font-semibold text-white">{t('hackathon.teamSizeValue')}</p>
              </div>
              <div className={`relative ${cardSurface} rounded-2xl sm:rounded-3xl px-5 py-5 hover:border-primary-pink/40 transition-all duration-300 overflow-hidden`}>
                {!lowEffectMode && (
                  <>
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ff2491]/70 via-[#cb01b6]/60 to-transparent" />
                    <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_80%_20%,rgba(236,1,68,0.22),transparent_55%)]" />
                  </>
                )}
                <p className="text-sm text-white/60">{t('hackathon.focus')}</p>
                <p className="mt-1 text-xl font-semibold text-white">{t('hackathon.focusValue')}</p>
              </div>
            </div>

            <div className={`relative ${lightSurface} rounded-2xl sm:rounded-3xl px-5 py-4 overflow-hidden`}>
              {!lowEffectMode && (
                <>
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ff2491]/70 via-[#cb01b6]/60 to-transparent" />
                  <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_80%_20%,rgba(236,1,68,0.22),transparent_55%)]" />
                </>
              )}
              <div className="relative z-10 flex flex-col gap-2 text-sm sm:text-base text-white/75">
                <span className="text-xs uppercase tracking-widest text-white/50">
                  {isArabic ? "ملاحظة" : "Note"}
                </span>
                <p>
                  {isArabic
                    ? "لا يتم توفير السكن أو تغطية تكاليف السفر."
                    : "Accommodation and travel expenses are not provided."}
                </p>
              </div>
            </div>
          </header>
          
          <form onSubmit={onSubmit}>
            <div className={`relative ${formSurface} rounded-2xl sm:rounded-3xl overflow-hidden p-0 hover:border-primary-pink/40 transition-all duration-300`}>
              {!lowEffectMode && (
                <>
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ff2491]/70 via-[#cb01b6]/60 to-transparent" />
                  <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_80%_20%,rgba(236,1,68,0.22),transparent_55%)]" />
                </>
              )}
              <div className="relative z-10 flex flex-wrap items-start justify-between gap-4 px-6 sm:px-8 py-6 border-b border-white/10">
                <div>
                  <p className="text-sm text-white/60">{t('hackathon.registration')}</p>
                  <p className="text-2xl font-semibold mt-1">{t('hackathon.yourTeamAndIdea')}</p>
                </div>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide">
                  {t('hackathon.required')}
                </span>
              </div>

              <div className="p-5 sm:p-6 md:p-8 lg:p-10 grid gap-10 lg:gap-12 grid-cols-1 lg:grid-cols-[1.05fr,0.95fr] items-start">
                <section className="space-y-8 sm:space-y-10">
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

                  <div className="space-y-6 sm:space-y-8">
                    <TextInput
                      label={t('hackathon.teamName')}
                      name="teamName"
                      required
                    />

                    <div className="grid gap-5 sm:gap-6 grid-cols-1 sm:grid-cols-2">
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
                      name="ideaBrief"
                      label={t('hackathon.ideaBrief')}
                      rows={3}
                      placeholder={t('hackathon.ideaBriefPlaceholder')}
                      required
                    />
                  </div>

                  <div className="space-y-6 sm:space-y-8">
                    <NotesInput
                      name="why_you"
                      label={t('hackathon.whyYou')}
                      rows={2}
                      placeholder={t('hackathon.whyYouPlaceholder')}
                      required
                    />

                    <div className="grid gap-5 sm:gap-6 grid-cols-1 sm:grid-cols-2">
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

                <aside className="space-y-6 sm:space-y-8">
                  <section className={`relative rounded-2xl ${lightSurface} p-5 sm:p-6 space-y-4 overflow-hidden`}>
                    {!lowEffectMode && (
                      <>
                        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ff2491]/70 via-[#cb01b6]/60 to-transparent" />
                        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_80%_20%,rgba(236,1,68,0.22),transparent_55%)]" />
                      </>
                    )}
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-lg font-semibold">{t('hackathon.teamRoster')}</p>
                      <span className="text-sm text-white/60">{t('hackathon.teamRosterRange')}</span>
                    </div>
                    <p className="text-sm text-white/60">
                      {t('hackathon.teamRosterDesc')}
                    </p>
                    <HackathonMembers membersCount={membersCount} onAddMember={addMember} />
                  </section>
                </aside>
              </div>

              <div className="relative z-10 px-5 sm:px-6 md:px-8 lg:px-10 py-5 sm:py-6 border-t border-white/10 space-y-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="w-full sm:w-56 order-2 sm:order-1">
                    <SubmitButton disabled={submitting} className="shadow-[0_20px_60px_-35px_rgba(236,1,68,0.7)]">
                      {submitting ? t('hackathon.submitting') : t('hackathon.register')}
                    </SubmitButton>
                  </div>

                  <div className="space-y-2 order-1 sm:order-2 sm:text-right">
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
