"use client";

import BackgroundParticlesClient from "@/components/BackgroundParticlesClient";
import MinimalNavBar from "@/components/MinimalNavBar";
import { useLanguage, useTranslation } from "@/hooks/useLanguage";
import Link from "next/link";

const FOCUS_ICONS = ["⚡️", "🌐", "📊"];

export default function HackathonBriefPage() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isArabic = language === "ar";

  const focusAreas = [
    t("hackathonBrief.focus1"),
    t("hackathonBrief.focus2"),
    t("hackathonBrief.focus3"),
  ];

  const stats = [
    t("hackathonBrief.stats.days"),
    t("hackathonBrief.stats.experts"),
    t("hackathonBrief.stats.teams"),
  ];

  return (
    <main
      className={`relative min-h-screen bg-subtle-glow text-white ${isArabic ? "font-arabic" : "font-sinter"}`}
      dir={isArabic ? "rtl" : "ltr"}
    >
      <div className="fixed inset-0 bg-main-gradient z-0" />
      <MinimalNavBar />
      <BackgroundParticlesClient />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24">
        <div className="max-w-5xl mx-auto space-y-14">
          <section className="space-y-6 text-center">
            <div className="flex items-center justify-center gap-3 text-xs uppercase tracking-widest text-white/65">
              <span className="h-px w-10 bg-white/30" />
              {t("hackathonBrief.badge")}
              <span className="h-px w-10 bg-white/30" />
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
              {t("hackathonBrief.title")}
            </h1>
            <p className="text-base sm:text-lg text-white/75 leading-relaxed max-w-3xl mx-auto">
              {t("hackathonBrief.hero")}
            </p>
          </section>

          <section className="grid gap-8 lg:grid-cols-[1.1fr,0.9fr]">
            <div className="space-y-6 relative bg-gray-900/50 backdrop-blur-sm border border-primary-pink/20 rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-12 hover:border-primary-pink/40 transition-all duration-300">
              <h2 className="text-xl font-semibold">{t("hackathonBrief.overviewTitle")}</h2>
              <div className="space-y-4 text-sm sm:text-base text-white/70 leading-relaxed">
                <p>{t("hackathonBrief.overview1")}</p>
                <p>{t("hackathonBrief.overview2")}</p>
                <p>{t("hackathonBrief.overview3")}</p>
              </div>
              <div className="grid sm:grid-cols-3 gap-4 pt-4">
                {stats.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-5 text-center text-sm font-semibold text-white/80"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-5 relative bg-gray-900/50 backdrop-blur-sm border border-primary-pink/20 rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-12 hover:border-primary-pink/40 transition-all duration-300">
              <h3 className="text-lg font-semibold text-white/90 flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-2xl">
                  🎮
                </span>
                {t("hackathonBrief.focusAreas")}
              </h3>
              <div className="space-y-4">
                {focusAreas.map((focus, idx) => (
                  <div
                    key={focus}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/75"
                  >
                    <span className="text-lg">{FOCUS_ICONS[idx]}</span>
                    <p>{focus}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="relative bg-gray-900/50 backdrop-blur-sm border border-primary-pink/20 rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-12 hover:border-primary-pink/40 transition-all duration-300 space-y-6 text-center">
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-widest text-white/50">{t("hackathonBrief.ctaTitle")}</p>
              <h4 className="text-2xl sm:text-3xl font-semibold">{t("hackathonBrief.ctaDesc")}</h4>
            </div>
            <Link
              href="/hackathon"
              className="mx-auto inline-flex min-w-[220px] max-w-xs items-center justify-center h-12 rounded-xl bg-gradient-to-r from-[#ec0144] to-[#cb01b6] text-sm font-semibold text-white shadow-lg shadow-primary-pink/30 hover:opacity-95 transition"
            >
              {t("hackathonBrief.ctaButton")}
            </Link>
          </section>
        </div>
      </div>
    </main>
  );
}
