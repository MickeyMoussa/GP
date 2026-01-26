"use client";

import { useEffect, useState } from "react";
import MinimalNavBar from "../../components/MinimalNavBar";
import TextInput from "@/components/fields/TextInput";
import Checkbox from "@/components/fields/Checkbox";
import SubmitButton from "@/components/fields/SubmitButton";
import SuccessMessage from "@/components/fields/SuccessMessage";
import { useLanguage, useTranslation } from "@/hooks/useLanguage";
import clsx from "clsx";
import Link from "next/link";

type GGJPayload = {
  full_name: string;
  email: string;
  phone_number: string | null;
  age: number | null;
  national_id: string | null;
  kfupm_id: string | null;
  is_uni_student: boolean;
  university_name: string | null;
  has_team: boolean;
  team_name: string | null;
  specialization: string | null;
};

export default function GGJPage() {
  const { language } = useLanguage();
  const { t } = useTranslation();
  const isArabic = language === 'ar';
  const [lowEffectMode, setLowEffectMode] = useState(false);
  const isRegistrationClosed = true;

  const [isUniStudent, setIsUniStudent] = useState(false);
  const [hasTeam, setHasTeam] = useState(false);

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);

    if (!e.currentTarget.reportValidity()) return;

    const fd = new FormData(e.currentTarget);

    const ageValue = fd.get("age")?.toString().trim();
    const age = ageValue ? parseInt(ageValue, 10) : null;

    const payload: GGJPayload = {
      full_name: fd.get("fullName")?.toString().trim() || "",
      email: fd.get("email")?.toString().trim() || "",
      phone_number: fd.get("phone")?.toString().trim() || null,
      age: age && !isNaN(age) ? age : null,
      national_id: fd.get("nationalId")?.toString().trim() || null,
      kfupm_id: fd.get("kfupmId")?.toString().trim() || null,
      is_uni_student: isUniStudent,
      university_name: isUniStudent ? fd.get("universityName")?.toString().trim() || null : null,
      has_team: hasTeam,
      team_name: hasTeam ? fd.get("teamName")?.toString().trim() || null : null,
      specialization: fd.get("specialization")?.toString().trim() || null,
    };

    try {
      setSubmitting(true);

      const res = await fetch("/api/ggj", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();

      if (!res.ok || !json.ok) {
        if (json.error?.includes("duplicate") || json.error?.includes("unique")) {
          throw new Error(t('ggj.emailExists'));
        }
        throw new Error(json.error || "Failed to submit");
      }

      setSubmitted(true);
    } catch (err) {
      console.error(err);
      setSubmitError(err instanceof Error ? err.message : t('ggj.submitError'));
    } finally {
      setSubmitting(false);
    }
  };

  const typographyClass = isArabic ? 'font-arabic' : 'font-sinter';
  const cardSurface = lowEffectMode
    ? 'border border-white/12 bg-[#1b0c14]/90 shadow-[0_10px_30px_-20px_rgba(0,0,0,0.6)]'
    : 'border border-white/10 bg-gradient-to-br from-[#2b1322]/96 via-[#180b15]/98 to-[#0f070d]/98 shadow-[0_38px_90px_-50px_rgba(236,1,68,0.35)]';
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

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16">
          <div className={`mx-auto max-w-3xl rounded-[32px] ${formSurface} p-8 sm:p-12 text-center`}>
            <span className="inline-flex items-center justify-center rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-wide">
              {t('ggj.badge')}
            </span>
            <h1 className="mt-6 text-2xl sm:text-3xl md:text-4xl font-bold">
              {t('ggj.closedTitle')}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-white/70 leading-relaxed">
              {t('ggj.closedMessage')}
            </p>
            <div className="mt-8 flex justify-center">
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#ec0144] via-[#cb01b6] to-[#ec0144] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-pink/40 transition-transform duration-200 hover:scale-105 active:scale-95"
              >
                {t('ggj.closedCta')}
              </Link>
            </div>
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
              title={t('ggj.successTitle')}
              message={t('ggj.successMessage')}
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
        <div className="mx-auto max-w-4xl space-y-10">
          <header className="space-y-6">
            <div className="flex flex-wrap items-center gap-3 text-sm text-white/70">
              <span className="rounded-full bg-white/10 px-4 py-1 font-semibold uppercase tracking-wide">
                {t('ggj.badge')}
              </span>
              <span className="h-px w-10 bg-white/20" />
              <span>{t('ggj.tagline')}</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
                {t('ggj.title')}
              </h1>
              <p className="text-lg text-white/75 max-w-3xl">
                {t('ggj.subtitle')}
              </p>
              <Link 
                href="/ggj/about"
                className="inline-flex items-center gap-2 text-primary-pink hover:text-white transition-colors duration-200 text-sm font-medium group"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {t('ggj.moreInfo')}
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className={`relative ${cardSurface} rounded-2xl sm:rounded-3xl px-5 py-5 hover:border-primary-pink/40 transition-all duration-300 overflow-hidden`}>
                {!lowEffectMode && (
                  <>
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ff2491]/70 via-[#cb01b6]/60 to-transparent" />
                    <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_80%_20%,rgba(236,1,68,0.22),transparent_55%)]" />
                  </>
                )}
                <p className="text-sm text-white/60">{t('ggj.date')}</p>
                <p className="mt-1 text-xl font-semibold text-white">{t('ggj.dateValue')}</p>
              </div>
              <div className={`relative ${cardSurface} rounded-2xl sm:rounded-3xl px-5 py-5 hover:border-primary-pink/40 transition-all duration-300 overflow-hidden`}>
                {!lowEffectMode && (
                  <>
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ff2491]/70 via-[#cb01b6]/60 to-transparent" />
                    <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_80%_20%,rgba(236,1,68,0.22),transparent_55%)]" />
                  </>
                )}
                <p className="text-sm text-white/60">{t('ggj.location')}</p>
                <p className="mt-1 text-xl font-semibold text-white">{t('ggj.locationValue')}</p>
              </div>
              <div className={`relative ${cardSurface} rounded-2xl sm:rounded-3xl px-5 py-5 hover:border-primary-pink/40 transition-all duration-300 overflow-hidden`}>
                {!lowEffectMode && (
                  <>
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ff2491]/70 via-[#cb01b6]/60 to-transparent" />
                    <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_80%_20%,rgba(236,1,68,0.22),transparent_55%)]" />
                  </>
                )}
                <p className="text-sm text-white/60">{t('ggj.duration')}</p>
                <p className="mt-1 text-xl font-semibold text-white">{t('ggj.durationValue')}</p>
              </div>
              <div className={`relative ${cardSurface} rounded-2xl sm:rounded-3xl px-5 py-5 hover:border-primary-pink/40 transition-all duration-300 overflow-hidden`}>
                {!lowEffectMode && (
                  <>
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ff2491]/70 via-[#cb01b6]/60 to-transparent" />
                    <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_80%_20%,rgba(236,1,68,0.22),transparent_55%)]" />
                  </>
                )}
                <p className="text-sm text-white/60">{t('ggj.focus')}</p>
                <p className="mt-1 text-xl font-semibold text-white">{t('ggj.focusValue')}</p>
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
                  <p className="text-sm text-white/60">{t('ggj.registration')}</p>
                  <p className="text-2xl font-semibold mt-1">{t('ggj.personalInfo')}</p>
                </div>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide">
                  {t('ggj.required')}
                </span>
              </div>

              <div className="p-5 sm:p-6 md:p-8 lg:p-10 space-y-8">
                {/* Personal Information */}
                <section className="space-y-6">
                  <h3 className="text-lg font-semibold text-white/90 border-b border-white/10 pb-2">
                    {t('ggj.basicInfo')}
                  </h3>
                  
                  <div className="grid gap-6 sm:grid-cols-2">
                    <TextInput
                      label={t('ggj.fullName')}
                      name="fullName"
                      required
                    />
                    <TextInput
                      label={t('ggj.email')}
                      name="email"
                      type="email"
                      required
                    />
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <TextInput
                      label={t('ggj.phone')}
                      name="phone"
                      type="tel"
                      inputMode="numeric"
                      pattern="^\d{10}$"
                      errorMessage={t('ggj.phoneError')}
                    />
                    <TextInput
                      label={t('ggj.age')}
                      name="age"
                      type="number"
                      inputMode="numeric"
                    />
                  </div>
                </section>

                {/* Identification */}
                <section className="space-y-6">
                  <h3 className="text-lg font-semibold text-white/90 border-b border-white/10 pb-2">
                    {t('ggj.identification')}
                  </h3>
                  
                  <div className="grid gap-6 sm:grid-cols-2">
                    <TextInput
                      label={t('ggj.nationalId')}
                      name="nationalId"
                      inputMode="numeric"
                      pattern="^\d{10}$"
                      errorMessage={t('ggj.nationalIdError')}
                    />
                    <TextInput
                      label={`${t('ggj.kfupmId')} (${t('ggj.ifApplicable')})`}
                      name="kfupmId"
                    />
                  </div>
                </section>

                {/* University Information - Enhanced Design */}
                <section className="space-y-6">
                  <h3 className="text-lg font-semibold text-white/90 border-b border-white/10 pb-2">
                    {t('ggj.universityInfo')}
                  </h3>
                  
                  <button
                    type="button"
                    onClick={() => setIsUniStudent(!isUniStudent)}
                    className={clsx(
                      "relative w-full text-left rounded-2xl p-6 transition-all duration-500 border-2 group overflow-hidden",
                      isUniStudent 
                        ? "bg-gradient-to-br from-[#2b1322]/96 via-[#180b15]/98 to-[#0f070d]/98 border-primary-pink/40 shadow-[0_28px_80px_-50px_rgba(236,1,68,0.5)]" 
                        : "bg-gradient-to-br from-[#25101b]/90 via-[#180b15]/92 to-[#0f070d]/95 border-white/10 hover:border-primary-pink/30 hover:shadow-[0_28px_80px_-55px_rgba(236,1,68,0.35)]"
                    )}
                  >
                    {/* Animated background glow */}
                      {isUniStudent && (
                        <>
                          <div className="absolute inset-0 bg-gradient-to-br from-[#ff2491]/18 via-transparent to-[#cb01b6]/18 animate-pulse" />
                          <div className="absolute -inset-1 bg-gradient-to-r from-[#ff2491]/18 via-[#cb01b6]/18 to-[#ec0144]/18 blur-2xl opacity-50" />
                        </>
                      )}
                    
                    <div className={clsx(
                      "relative flex items-center gap-5",
                      isArabic && "flex-row-reverse"
                    )}>
                      {/* Icon Container */}
                      <div className={clsx(
                        "flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500 relative",
                        isUniStudent 
                          ? "bg-gradient-to-br from-[#ec0144] via-[#cb01b6] to-[#ff2491] shadow-xl shadow-primary-pink/50 scale-110" 
                          : "bg-gradient-to-br from-white/10 to-white/5 group-hover:from-white/15 group-hover:to-white/10 group-hover:scale-105"
                      )}>
                        {isUniStudent && (
                          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/20 to-transparent" />
                        )}
                        <svg xmlns="http://www.w3.org/2000/svg" className={clsx("w-8 h-8 transition-all duration-500 relative z-10", isUniStudent ? "text-white drop-shadow-lg" : "text-white/40 group-hover:text-white/60")} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                        </svg>
                      </div>
                      
                      {/* Text Content */}
                      <div className={clsx("flex-1", isArabic ? "text-right" : "text-left")}>
                        <p className={clsx(
                          "font-bold text-xl transition-all duration-500",
                          isUniStudent ? "text-white" : "text-white/70 group-hover:text-white/90"
                        )}>
                          {t('ggj.isUniStudent')}
                        </p>
                        {isUniStudent && (
                          <p className="text-sm text-white/60 mt-1 animate-fadeIn">
                            {isArabic ? "سيتم طلب اسم الجامعة" : "University name will be required"}
                          </p>
                        )}
                      </div>
                      
                      {/* Premium Toggle Switch - Force LTR for consistent behavior */}
                      <div 
                        dir="ltr"
                        className={clsx(
                          "relative w-20 h-11 rounded-full p-1.5 transition-all duration-500 flex-shrink-0",
                          isUniStudent 
                            ? "bg-gradient-to-r from-[#ec0144] via-[#cb01b6] to-[#ff2491] shadow-lg shadow-primary-pink/40" 
                            : "bg-white/10 group-hover:bg-white/15"
                        )}
                      >
                        {/* Track highlight */}
                        {isUniStudent && (
                          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-white/20 via-transparent to-white/10" />
                        )}
                        {/* Toggle ball */}
                        <div 
                          className={clsx(
                            "relative w-8 h-8 rounded-full transition-all duration-500 flex items-center justify-center shadow-lg",
                            isUniStudent ? "bg-white translate-x-9" : "bg-white/80 translate-x-0"
                          )}
                        >
                          {isUniStudent ? (
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-primary-pink" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          ) : (
                            <div className="w-2 h-2 rounded-full bg-white/40" />
                          )}
                        </div>
                      </div>
                    </div>

                    {isUniStudent && (
                      <div className="relative mt-6 pt-6 border-t border-white/20" onClick={(e) => e.stopPropagation()}>
                        <TextInput
                          label={t('ggj.universityName')}
                          name="universityName"
                          required={isUniStudent}
                        />
                      </div>
                    )}
                  </button>
                </section>

                {/* Team Information - Enhanced Design */}
                <section className="space-y-6">
                  <h3 className="text-lg font-semibold text-white/90 border-b border-white/10 pb-2">
                    {t('ggj.teamInfo')}
                  </h3>
                  
                  <button
                    type="button"
                    onClick={() => setHasTeam(!hasTeam)}
                    className={clsx(
                      "relative w-full text-left rounded-2xl p-6 transition-all duration-500 border-2 group overflow-hidden",
                      hasTeam 
                        ? "bg-gradient-to-br from-cyan-500/25 via-blue-500/20 to-indigo-600/25 border-cyan-400 shadow-2xl shadow-cyan-500/25" 
                        : "bg-gradient-to-br from-white/[0.02] to-white/[0.05] border-white/10 hover:border-white/30 hover:from-white/[0.04] hover:to-white/[0.08] hover:shadow-xl hover:shadow-white/5"
                    )}
                  >
                    {/* Animated background glow */}
                    {hasTeam && (
                      <>
                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-transparent to-blue-600/20 animate-pulse" />
                        <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-indigo-500/20 blur-2xl opacity-50" />
                      </>
                    )}
                    
                    <div className={clsx(
                      "relative flex items-center gap-5",
                      isArabic && "flex-row-reverse"
                    )}>
                      {/* Icon Container */}
                      <div className={clsx(
                        "flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500 relative",
                        hasTeam 
                          ? "bg-gradient-to-br from-cyan-500 via-blue-500 to-indigo-600 shadow-xl shadow-cyan-500/50 scale-110" 
                          : "bg-gradient-to-br from-white/10 to-white/5 group-hover:from-white/15 group-hover:to-white/10 group-hover:scale-105"
                      )}>
                        {hasTeam && (
                          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/20 to-transparent" />
                        )}
                        <svg xmlns="http://www.w3.org/2000/svg" className={clsx("w-8 h-8 transition-all duration-500 relative z-10", hasTeam ? "text-white drop-shadow-lg" : "text-white/40 group-hover:text-white/60")} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                      </div>
                      
                      {/* Text Content */}
                      <div className={clsx("flex-1", isArabic ? "text-right" : "text-left")}>
                        <p className={clsx(
                          "font-bold text-xl transition-all duration-500",
                          hasTeam ? "text-white" : "text-white/70 group-hover:text-white/90"
                        )}>
                          {t('ggj.hasTeam')}
                        </p>
                        {hasTeam && (
                          <p className="text-sm text-white/60 mt-1 animate-fadeIn">
                            {isArabic ? "سيتم طلب اسم الفريق" : "Team name will be required"}
                          </p>
                        )}
                      </div>
                      
                      {/* Premium Toggle Switch - Force LTR for consistent behavior */}
                      <div 
                        dir="ltr"
                        className={clsx(
                          "relative w-20 h-11 rounded-full p-1.5 transition-all duration-500 flex-shrink-0",
                          hasTeam 
                            ? "bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 shadow-lg shadow-cyan-500/40" 
                            : "bg-white/10 group-hover:bg-white/15"
                        )}
                      >
                        {/* Track highlight */}
                        {hasTeam && (
                          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-white/20 via-transparent to-white/10" />
                        )}
                        {/* Toggle ball */}
                        <div 
                          className={clsx(
                            "relative w-8 h-8 rounded-full transition-all duration-500 flex items-center justify-center shadow-lg",
                            hasTeam ? "bg-white translate-x-9" : "bg-white/80 translate-x-0"
                          )}
                        >
                          {hasTeam ? (
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-cyan-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          ) : (
                            <div className="w-2 h-2 rounded-full bg-white/40" />
                          )}
                        </div>
                      </div>
                    </div>

                    {hasTeam && (
                      <div className="relative mt-6 pt-6 border-t border-white/20" onClick={(e) => e.stopPropagation()}>
                        <TextInput
                          label={t('ggj.teamName')}
                          name="teamName"
                          required={hasTeam}
                        />
                      </div>
                    )}
                  </button>
                </section>

                {/* Specialization */}
                <section className="space-y-6">
                  <h3 className="text-lg font-semibold text-white/90 border-b border-white/10 pb-2">
                    {t('ggj.skills')}
                  </h3>
                  
                  <TextInput
                    label={t('ggj.specialization')}
                    name="specialization"
                  />
                  <p className="text-sm text-white/60">
                    {t('ggj.specializationHint')}
                  </p>
                </section>
              </div>

              <div className="px-5 sm:px-6 md:px-8 lg:px-10 py-5 sm:py-6 border-t border-white/10 space-y-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="w-full sm:w-56 order-2 sm:order-1">
                    <SubmitButton disabled={submitting}>
                      {submitting ? t('ggj.submitting') : t('ggj.register')}
                    </SubmitButton>
                  </div>

                  <div className="space-y-2 order-1 sm:order-2 sm:text-right">
                    <Checkbox required label={t('ggj.agreeTerms')} />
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
