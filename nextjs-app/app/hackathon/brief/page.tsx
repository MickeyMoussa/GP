"use client";

import BackgroundParticlesClient from "@/components/BackgroundParticlesClient";
import MinimalNavBar from "@/components/MinimalNavBar";
import { useLanguage, useTranslation } from "@/hooks/useLanguage";
import Link from "next/link";
import { MapPin, Calendar, Users } from "lucide-react";

const FOCUS_ICONS = ["⚡️", "🌐", "📊"];
const SHARK_TANK_ICONS = ["🎯", "🚀", "💼", "💰"];

export default function HackathonBriefPage() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isArabic = language === "ar";

  const focusAreas = [
    t("hackathonBrief.focus1"),
    t("hackathonBrief.focus2"),
    t("hackathonBrief.focus3"),
  ];

  const sharkTankPoints = [
    t("hackathonBrief.sharkTank.desc1"),
    t("hackathonBrief.sharkTank.desc2"),
    t("hackathonBrief.sharkTank.desc3"),
    t("hackathonBrief.sharkTank.desc4"),
  ];

  const eventDetails = [
    {
      icon: <MapPin className="h-6 w-6" />,
      label: isArabic ? "الموقع" : "Location",
      value: isArabic ? "جامعة الملك فهد للبترول والمعادن" : "KFUPM",
    },
    {
      icon: <Calendar className="h-6 w-6" />,
      label: isArabic ? "التاريخ" : "Date",
      value: isArabic ? "29-31 يناير 2026" : "29-31 Jan 2026",
    },
    {
      icon: <Users className="h-6 w-6" />,
      label: isArabic ? "الفرق" : "Teams",
      value: isArabic ? "15 فريق (5 لكل مسار)" : "15 teams (5 per track)",
    },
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
              {isArabic ? "هاكاثون ريادة الأعمال" : "Entrepreneurship Hackathon"}
            </h1>
            <p className="text-base sm:text-lg text-white/75 max-w-3xl mx-auto leading-relaxed">
              {isArabic 
                ? "منصة تجمع الشباب لتطوير أفكار مبتكرة في مجال الألعاب وتحويلها إلى نماذج أعمال قابلة للتطبيق، عبر العمل الجماعي، الإرشاد المتخصص، والعرض أمام خبراء ومستثمرين."
                : "A platform bringing young people together to develop innovative gaming ideas and turn them into viable business models through teamwork, specialized mentorship, and pitching to experts and investors."
              }
            </p>
          </section>

          {/* Event Details Section */}
          <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {eventDetails.map((detail, idx) => (
              <div
                key={idx}
                className="relative overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-br from-[#2b1322]/96 via-[#180b15]/98 to-[#0f070d]/98 p-6 text-center space-y-4 shadow-[0_38px_90px_-50px_rgba(236,1,68,0.35)]"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ff2491]/70 via-[#cb01b6]/60 to-transparent" />
                <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_80%_20%,rgba(236,1,68,0.22),transparent_55%)]" />
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#ec0144] to-[#cb01b6] shadow-lg shadow-primary-pink/20 mx-auto">
                  <div className="text-white">
                    {detail.icon}
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-wider text-white/50 font-medium">{detail.label}</p>
                  <p className="text-base font-semibold text-white">{detail.value}</p>
                </div>
              </div>
            ))}
          </section>

          <div className="space-y-5 relative overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-br from-[#2b1322]/96 via-[#180b15]/98 to-[#0f070d]/98 p-5 sm:p-8 md:p-12 shadow-[0_38px_90px_-50px_rgba(236,1,68,0.35)] transition-all duration-300 hover:shadow-[0_45px_110px_-60px_rgba(236,1,68,0.5)]">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ff2491]/70 via-[#cb01b6]/60 to-transparent" />
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_80%_20%,rgba(236,1,68,0.22),transparent_55%)]" />
            <h3 className="text-lg font-semibold text-white/90 flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-[#2b1322]/96 via-[#180b15]/98 to-[#0f070d]/98 text-2xl shadow-[0_18px_50px_-35px_rgba(236,1,68,0.32)]">
                🎮
              </span>
              {t("hackathonBrief.focusAreas")}
            </h3>
            <div className="space-y-4">
              {focusAreas.map((focus, idx) => (
                <div
                  key={focus}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-gradient-to-br from-[#2b1322]/96 via-[#180b15]/98 to-[#0f070d]/98 px-4 py-3 text-sm text-white/75 shadow-[0_18px_50px_-35px_rgba(236,1,68,0.32)]"
                >
                  <span className="text-lg">{FOCUS_ICONS[idx]}</span>
                  <p>{focus}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-5 relative overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-br from-[#2b1322]/96 via-[#180b15]/98 to-[#0f070d]/98 p-5 sm:p-8 md:p-12 shadow-[0_38px_90px_-50px_rgba(236,1,68,0.35)] transition-all duration-300 hover:shadow-[0_45px_110px_-60px_rgba(236,1,68,0.5)]">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ff2491]/70 via-[#cb01b6]/60 to-transparent" />
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_80%_20%,rgba(236,1,68,0.22),transparent_55%)]" />
            <div className="flex items-center justify-between flex-wrap gap-3">
              <h3 className="text-lg font-semibold text-white/90 flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-[#2b1322]/96 via-[#180b15]/98 to-[#0f070d]/98 text-2xl shadow-[0_18px_50px_-35px_rgba(236,1,68,0.32)]">
                  🦈
                </span>
                {t("hackathonBrief.sharkTank.title")}
              </h3>
              <span className="text-sm text-primary-pink font-medium px-3 py-1 rounded-full bg-primary-pink/10 border border-primary-pink/20">
                {t("hackathonBrief.sharkTank.date")}
              </span>
            </div>
            <p className="text-sm text-white/60 font-medium bg-gradient-to-br from-[#2b1322]/96 via-[#180b15]/98 to-[#0f070d]/98 rounded-xl px-4 py-2 border border-white/10 shadow-[0_18px_50px_-35px_rgba(236,1,68,0.32)]">
              {t("hackathonBrief.sharkTank.advancement")}
            </p>
            <div className="space-y-4">
              {sharkTankPoints.map((point, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-gradient-to-br from-[#2b1322]/96 via-[#180b15]/98 to-[#0f070d]/98 px-4 py-3 text-sm text-white/75 shadow-[0_18px_50px_-35px_rgba(236,1,68,0.32)]"
                >
                  <span className="text-lg">{SHARK_TANK_ICONS[idx]}</span>
                  <p>{point}</p>
                </div>
              ))}
            </div>
          </div>

          <section className="relative overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-br from-[#2b1322]/96 via-[#180b15]/98 to-[#0f070d]/98 p-5 sm:p-8 md:p-12 shadow-[0_38px_90px_-50px_rgba(236,1,68,0.35)] transition-all duration-300 hover:shadow-[0_45px_110px_-60px_rgba(236,1,68,0.5)] space-y-6 text-center">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ff2491]/70 via-[#cb01b6]/60 to-transparent" />
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_80%_20%,rgba(236,1,68,0.22),transparent_55%)]" />
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-widest text-white/50">{t("hackathonBrief.ctaTitle")}</p>
              <h4 className="text-2xl sm:text-3xl font-semibold">{t("hackathonBrief.ctaDesc")}</h4>
            </div>
            <Link
              href="/hackathon"
              className="mx-auto inline-flex min-w-[220px] max-w-xs items-center justify-center h-12 rounded-xl bg-gradient-to-r from-[#ec0144] to-[#cb01b6] text-sm font-semibold text-white shadow-[0_20px_60px_-35px_rgba(236,1,68,0.7)] hover:opacity-95 transition"
            >
              {t("hackathonBrief.ctaButton")}
            </Link>
          </section>
        </div>
      </div>
    </main>
  );
}
