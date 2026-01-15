"use client";

import Footer from "@/components/Footer";
import MinimalNavBar from "@/components/MinimalNavBar";
import { useTranslation } from "@/hooks/useLanguage";
import { FaCalendarAlt, FaClock, FaMapMarkerAlt } from "react-icons/fa";
import Image from "next/image";
import type { CSSProperties } from "react";

const cardShell =
  "relative overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-br from-[#25101b]/96 via-[#170b13]/98 to-[#0d070c]/98 shadow-[0_30px_90px_-50px_rgba(236,1,68,0.28)]";

const panelShell =
  "relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-[#2b1322]/96 via-[#180b15]/98 to-[#0f070d]/98 shadow-[0_38px_90px_-50px_rgba(236,1,68,0.35)]";

const detailCard =
  "relative overflow-hidden rounded-2xl border border-white/10 bg-[#160b15]/92 shadow-[0_18px_50px_-35px_rgba(236,1,68,0.32)]";

const contentLayer = "relative z-10";
const textShadow = "drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]";

type TitleProps = {
  title: string;
  accent: string;
  isRtl: boolean;
};

const PlusIcon = () => (
  <span
    className="inline-block h-7 w-7 shrink-0"
    role="presentation"
    aria-hidden
    style={{
      backgroundImage: 'url("/plus.svg")',
      backgroundSize: "contain",
      backgroundRepeat: "no-repeat",
      backgroundPosition: "center",
      filter: "drop-shadow(0 0 12px rgba(236,1,68,0.55))",
    }}
  />
);

const SectionTitle = ({ title, accent, isRtl }: TitleProps) => (
  <div
    className={`inline-flex items-center gap-3 ${
      isRtl ? "justify-end text-right" : "justify-start text-left"
    } ${contentLayer}`}
    dir={isRtl ? "rtl" : "ltr"}
  >
    <span
      className={`h-1 w-10 rounded-full ${
        isRtl ? "bg-gradient-to-l" : "bg-gradient-to-r"
      } ${accent} bg-[length:200%_100%]`}
    />
    <span
      className={`text-2xl sm:text-3xl font-extrabold text-white ${
        isRtl ? "tracking-normal" : "uppercase tracking-[0.12em]"
      } ${textShadow}`}
      style={isRtl ? undefined : { fontFamily: '"Sinter", sans-serif' }}
    >
      {title}
    </span>
  </div>
);

const PanelTitle = ({ title, accent, isRtl }: TitleProps) => (
  <div
    className={`inline-flex items-center gap-3 ${
      isRtl ? "justify-end text-right" : "justify-start text-left"
    } ${contentLayer}`}
    dir={isRtl ? "rtl" : "ltr"}
  >
    <span
      className={`h-1 w-8 rounded-full ${
        isRtl ? "bg-gradient-to-l" : "bg-gradient-to-r"
      } ${accent} bg-[length:200%_100%]`}
    />
    <span
      className={`text-lg sm:text-xl font-extrabold text-white ${
        isRtl ? "tracking-normal" : "uppercase tracking-[0.2em]"
      } ${textShadow}`}
      style={isRtl ? undefined : { fontFamily: '"Sinter", sans-serif' }}
    >
      {title}
    </span>
  </div>
);

const infoLabels = {
  about: { en: "About", ar: "معلومات عن" },
  eventDetails: { en: "Event Details", ar: "تفاصيل الحدث" },
  committees: { en: "Gaming+ Committees", ar: "لجان قيمنق+" },
  goals: { en: "Gaming+ Goals", ar: "أهداف قيمنق+" },
};

const committees = [
  {
    id: "pmo",
    en: "Project Management Office (PMO)",
    ar: "مكتب إدارة المشاريع (PMO)",
  },
  {
    id: "partnerships",
    en: "Partnerships & Public Relations",
    ar: "الشراكات والعلاقات العامة",
  },
  {
    id: "marketing",
    en: "Marketing & Media",
    ar: "التسويق والإعلام",
  },
  {
    id: "technology",
    en: "Technology",
    ar: "التقنية",
  },
  {
    id: "competitions",
    en: "Competitions & Stage",
    ar: "المسابقات والمنصة",
  },
  {
    id: "events",
    en: "Events & Exhibitions",
    ar: "الفعاليات والمعارض",
  },
  {
    id: "operations",
    en: "Operations & Logistics",
    ar: "العمليات واللوجستيات",
  },
];

const eventDetails = [
  {
    key: "location",
    label: { en: "Location", ar: "الموقع" },
    value: {
      en: "King Fahd University of Petroleum & Minerals Dhahran, Saudi Arabia",
      ar: "جامعة الملك فهد للبترول والمعادن، الظهران، المملكة العربية السعودية",
    },
    icon: FaMapMarkerAlt,
    accent: "from-[#ec0144] to-[#cb01b6]",
  },
  {
    key: "date",
    label: { en: "Date", ar: "التاريخ" },
    value: { en: "January 28 - 31, 2026", ar: "28 - 31 يناير 2026" },
    icon: FaCalendarAlt,
    accent: "from-[#cb01b6] to-[#ff2491]",
  },
  {
    key: "time",
    label: { en: "Time", ar: "الوقت" },
    value: { en: "09:00 AM - 11:00 PM", ar: "09:00 صباحًا - 11:00 مساءً" },
    icon: FaClock,
    accent: "from-[#ec0144] to-[#cb01b6]",
  },
];

const goalKeys = [
  "goal1",
  "goal2",
  "goal3",
  "goal4",
  "goal5",
  "goal6",
  "goal7",
  "goal8",
];

export default function InfoPage() {
  const { t, language } = useTranslation();
  const isRtl = language === "ar";
  const pick = (value: { en: string; ar: string }) => (isRtl ? value.ar : value.en);
  const visionTitle = t("about.visionTitle");
  const visionDescription = t("about.visionDescription");
  const orderFormatter = new Intl.NumberFormat(isRtl ? "ar" : "en-US", {
    minimumIntegerDigits: 2,
  });

  const patternSvg = encodeURIComponent(`
    <svg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'>
      <rect width='80' height='80' fill='none'/>
      <g fill='rgba(236,1,68,0.12)'>
        <rect x='36' y='12' width='8' height='56' rx='2'/>
        <rect x='12' y='36' width='56' height='8' rx='2'/>
      </g>
    </svg>
  `);

  const backgroundStyle: CSSProperties = {
    backgroundColor: "#0b060a",
    backgroundImage: `
      url("data:image/svg+xml,${patternSvg}"),
      radial-gradient(circle at 12% 18%, rgba(236,1,68,0.18), transparent 35%),
      radial-gradient(circle at 82% 12%, rgba(203,1,182,0.16), transparent 35%),
      radial-gradient(circle at 20% 80%, rgba(255,36,145,0.14), transparent 32%),
      radial-gradient(circle at 85% 75%, rgba(236,1,68,0.12), transparent 30%),
      linear-gradient(140deg, rgba(10,6,10,0.96), rgba(18,9,16,0.98))
    `,
    backgroundSize: "72px 72px, 100% 100%, 100% 100%, 100% 100%, 100% 100%, 100% 100%",
    backgroundRepeat: "repeat, no-repeat, no-repeat, no-repeat, no-repeat, no-repeat",
    backgroundBlendMode: "soft-light, screen, screen, screen, screen, normal",
  };

  const textAlign = isRtl ? "text-right" : "text-left";

  return (
    <div className="min-h-screen relative text-white" style={backgroundStyle}>
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/60 via-[#140a12]/85 to-[#09060b]/95" />
      <MinimalNavBar className="backdrop-blur-none bg-[#0b060a]/95" />

      <main
        className={`relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24 space-y-8 ${
          isRtl ? "text-right" : "text-left"
        }`}
        dir={isRtl ? "rtl" : "ltr"}
      >
        <header className={`space-y-6 ${isRtl ? "text-right" : "text-left"}`}>
          <div
            className={`flex flex-wrap items-center gap-4 text-[clamp(24px,3.2vw,40px)] leading-none ${
              isRtl ? "justify-start text-right" : "justify-start text-left"
            }`}
          >
            {isRtl ? (
              <>
                <span className="text-white font-bold tracking-normal">
                  {pick(infoLabels.about)}
                </span>
                <span className="h-[0.9em] w-px bg-gradient-to-b from-[#ec0144] via-[#cb01b6] to-[#ff2491]" />
                <div className="relative">
                  <div className="absolute -inset-x-6 -inset-y-3 rounded-full bg-gradient-to-r from-[#ec0144]/18 via-[#cb01b6]/18 to-transparent blur-2xl" />
                  <Image
                    src="/Secondary logo.png"
                    alt="Gaming+"
                    width={1000}
                    height={200}
                    className="relative h-[1em] w-auto max-w-full drop-shadow-[0_14px_36px_rgba(236,1,68,0.25)]"
                    priority
                  />
                </div>
              </>
            ) : (
              <>
                <span
                  className="text-white font-extrabold tracking-[0.14em] uppercase"
                  style={{ fontFamily: '"Sinter", sans-serif' }}
                >
                  {pick(infoLabels.about)}
                </span>
                <span className="h-[0.9em] w-px bg-gradient-to-b from-[#ec0144] via-[#cb01b6] to-[#ff2491]" />
                <div className="relative">
                  <div className="absolute -inset-x-6 -inset-y-3 rounded-full bg-gradient-to-r from-[#ec0144]/18 via-[#cb01b6]/18 to-transparent blur-2xl" />
                  <Image
                    src="/Secondary logo.png"
                    alt="Gaming+"
                    width={1000}
                    height={200}
                    className="relative h-[1em] w-auto max-w-full drop-shadow-[0_14px_36px_rgba(236,1,68,0.25)]"
                    priority
                  />
                </div>
              </>
            )}
          </div>
          <div className={`${panelShell} p-7 sm:p-9`}>
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ec0144]/70 via-[#cb01b6]/60 to-transparent" />
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_18%_18%,rgba(236,1,68,0.22),transparent_55%)]" />
            <div className={contentLayer}>
              <SectionTitle
                title={visionTitle}
                accent="from-[#ec0144] via-[#cb01b6] to-[#ff2491]"
                isRtl={isRtl}
              />
              <p
                className={`mt-4 text-lg sm:text-xl leading-8 text-gray-100/90 ${textAlign} ${textShadow}`}
              >
                {visionDescription}
              </p>
            </div>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className={`${panelShell} p-7 sm:p-9`}>
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ff2491]/70 via-[#cb01b6]/60 to-transparent" />
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_22%_12%,rgba(255,36,145,0.2),transparent_55%)]" />

            <div className={contentLayer}>
              <PanelTitle
                title={pick(infoLabels.committees)}
                accent="from-[#ff2491] to-[#cb01b6]"
                isRtl={isRtl}
              />

              <ul className={`mt-6 space-y-4 ${textAlign}`}>
              {committees.map((item) => (
                <li
                  key={item.id}
                  className={`flex items-start gap-3 text-base sm:text-lg text-gray-100 ${textShadow}`}
                >
                  <span className="mt-1">
                    <PlusIcon />
                  </span>
                  <span className="font-semibold">{pick(item)}</span>
                </li>
              ))}
              </ul>
            </div>
          </div>

          <div className={`${panelShell} p-7 sm:p-9`}>
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ec0144]/70 via-[#cb01b6]/60 to-transparent" />
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_85%_18%,rgba(236,1,68,0.22),transparent_55%)]" />

            <div className={contentLayer}>
              <PanelTitle
                title={pick(infoLabels.eventDetails)}
                accent="from-[#ec0144] via-[#cb01b6] to-[#ff2491]"
                isRtl={isRtl}
              />

              <div className="mt-6 space-y-4">
                {eventDetails.map(({ key, label, value, icon: Icon, accent }) => (
                  <div key={key} className={`${detailCard} px-5 py-4`}>
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-white/10 via-white/5 to-transparent" />
                    <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_78%_20%,rgba(255,36,145,0.2),transparent_60%)]" />
                    <div
                      className={`relative flex items-center justify-between gap-4 ${
                        isRtl ? "flex-row-reverse" : ""
                      } ${contentLayer}`}
                    >
                      <div className={textAlign}>
                        <p
                          className={`text-xs ${textShadow} ${
                            isRtl
                              ? "font-semibold text-white/70"
                              : "uppercase tracking-[0.3em] text-white/60"
                          }`}
                          style={isRtl ? undefined : { fontFamily: '"Sinter", sans-serif' }}
                        >
                          {pick(label)}
                        </p>
                        <p
                          className={`mt-2 text-base sm:text-lg font-semibold text-white leading-relaxed ${textShadow}`}
                        >
                          {pick(value)}
                        </p>
                      </div>
                      <span
                        className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${accent} shadow-[0_0_22px_rgba(236,1,68,0.4)]`}
                      >
                        <Icon className="text-xl" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={`${cardShell} p-7 sm:p-10`}>
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#cb01b6]/60 via-[#ec0144]/60 to-transparent" />
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_85%_15%,rgba(236,1,68,0.18),transparent_55%)]" />

          <SectionTitle
            title={pick(infoLabels.goals)}
            accent="from-[#cb01b6] to-[#ec0144]"
            isRtl={isRtl}
          />

          <div className="mt-8 relative">
            <div
              className={`absolute ${isRtl ? "right-6" : "left-6"} top-2 bottom-2 w-px bg-gradient-to-b from-[#ec0144]/70 via-[#cb01b6]/50 to-[#ff2491]/20`}
            />
            <div className="space-y-6">
              {goalKeys.map((key, index) => {
                const title = t(`about.${key}Title`);
                const description = t(`about.${key}Description`);
                const order = orderFormatter.format(index + 1);
                return (
                  <div
                    key={key}
                    className={`relative ${isRtl ? "pr-14" : "pl-14"}`}
                  >
                    <span
                      className={`absolute ${isRtl ? "right-6 translate-x-1/2" : "left-6 -translate-x-1/2"} top-6 -translate-y-1/2 h-4 w-4 rounded-full bg-gradient-to-br from-[#ec0144] via-[#cb01b6] to-[#ff2491] shadow-[0_0_12px_rgba(236,1,68,0.45)] ring-2 ring-white/10`}
                    />
                    <span
                      className={`absolute ${isRtl ? "right-6" : "left-6"} top-6 -translate-y-1/2 h-px w-10 ${
                        isRtl ? "bg-gradient-to-l" : "bg-gradient-to-r"
                      } from-[#cb01b6]/80 to-transparent`}
                    />

                    <div className="relative rounded-2xl border border-white/10 bg-white/5 px-6 py-5">
                      <span
                        className={`absolute ${isRtl ? "left-5" : "right-5"} top-5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] text-white/60 ${
                          isRtl ? "tracking-normal" : "tracking-[0.35em]"
                        }`}
                      >
                        {order}
                      </span>
                      <div className={`space-y-2 ${textAlign}`}>
                        <h3 className="text-xl sm:text-2xl font-semibold text-white">{title}</h3>
                        <p className="text-lg sm:text-xl leading-relaxed text-gray-100/90">
                          {description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
