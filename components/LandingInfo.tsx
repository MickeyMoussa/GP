"use client";

import { useTranslation } from "@/hooks/useLanguage";
import { FaCalendarAlt, FaClock, FaMapMarkerAlt } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";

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

type LandingInfoProps = {
  centerHeader?: boolean;
};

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

const eventDetails = [
  {
    key: "location",
    labelKey: "info.event.locationLabel",
    valueKey: "info.event.locationValue",
    icon: FaMapMarkerAlt,
    accent: "from-[#ec0144] to-[#cb01b6]",
  },
  {
    key: "date",
    labelKey: "info.event.dateLabel",
    valueKey: "info.event.dateValue",
    icon: FaCalendarAlt,
    accent: "from-[#cb01b6] to-[#ff2491]",
  },
  {
    key: "time",
    labelKey: "info.event.timeLabel",
    valueKey: "info.event.timeValue",
    icon: FaClock,
    accent: "from-[#ec0144] to-[#cb01b6]",
  },
];

const goalKeys = ["goal1", "goal2", "goal3", "goal4"];

export default function LandingInfo({ centerHeader = false }: LandingInfoProps) {
  const { t, language } = useTranslation();
  const isRtl = language === "ar";
  const textAlign = isRtl ? "text-right" : "text-left";
  const orderFormatter = new Intl.NumberFormat(isRtl ? "ar" : "en-US", {
    minimumIntegerDigits: 2,
  });
  const headerRowAlignClass = centerHeader
    ? "justify-center text-center"
    : isRtl
      ? "justify-start text-right"
      : "justify-start text-left";

  const aboutLabel = t("info.about");
  const gamingPlusTitle = t("about.gamingPlusTitle");
  const gamingPlusDescription = t("about.gamingPlusDescription");
  const visionTitle = t("about.visionTitle");
  const visionDescription = t("about.visionDescription");
  const eventDetailsLabel = t("info.eventDetails");
  const goalsLabel = t("info.goals");
  const seeAllInfoLabel = t("info.seeAll");

  return (
    <section
      className={`relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24 space-y-8 ${
        isRtl ? "text-right" : "text-left"
      }`}
      dir={isRtl ? "rtl" : "ltr"}
    >
      <header className="space-y-6">
        <div
          className={`flex flex-wrap items-center gap-4 text-[clamp(24px,3.2vw,40px)] leading-none ${headerRowAlignClass}`}
        >
          {isRtl ? (
            <>
              <span className="text-white font-bold tracking-normal">{aboutLabel}</span>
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
                {aboutLabel}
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
      </header>

      <section className="grid gap-6">
        <div className={`${panelShell} p-7 sm:p-9`}>
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ff2491]/70 via-[#cb01b6]/60 to-transparent" />
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_18%_18%,rgba(236,1,68,0.22),transparent_55%)]" />
          <div className={contentLayer}>
            <SectionTitle title={gamingPlusTitle} accent="from-[#ff2491] to-[#cb01b6]" isRtl={isRtl} />
            <p className={`mt-4 text-lg sm:text-xl leading-8 text-gray-100/90 ${textAlign} ${textShadow}`}>
              {gamingPlusDescription}
            </p>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className={`${panelShell} p-7 sm:p-9`}>
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ec0144]/70 via-[#cb01b6]/60 to-transparent" />
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_22%_12%,rgba(255,36,145,0.2),transparent_55%)]" />
          <div className={contentLayer}>
            <SectionTitle title={visionTitle} accent="from-[#ec0144] via-[#cb01b6] to-[#ff2491]" isRtl={isRtl} />
            <p className={`mt-4 text-lg sm:text-xl leading-8 text-gray-100/90 ${textAlign} ${textShadow}`}>
              {visionDescription}
            </p>
          </div>
        </div>

        <div className={`${panelShell} p-7 sm:p-9`}>
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ec0144]/70 via-[#cb01b6]/60 to-transparent" />
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_85%_18%,rgba(236,1,68,0.22),transparent_55%)]" />
          <div className={contentLayer}>
            <SectionTitle title={eventDetailsLabel} accent="from-[#ec0144] via-[#cb01b6] to-[#ff2491]" isRtl={isRtl} />
            <div className="mt-6 space-y-4">
              {eventDetails.map(({ key, labelKey, valueKey, icon: Icon, accent }) => (
                <div key={key} className={`${detailCard} px-5 py-4`}>
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-white/10 via-white/5 to-transparent" />
                  <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_78%_20%,rgba(255,36,145,0.2),transparent_60%)]" />
                  <div
                    className={`relative flex items-center justify-between gap-4 ${
                      isRtl ? "flex-row-reverse" : ""
                    } ${contentLayer}`}
                  >
                    <div
                      className={`flex-1 w-full ${isRtl ? "text-right" : "text-left"}`}
                      dir={isRtl ? "rtl" : "ltr"}
                    >
                      <p
                        className={`text-xs ${textShadow} ${
                          isRtl
                            ? "font-semibold text-white/70"
                            : "uppercase tracking-[0.3em] text-white/60"
                        }`}
                        style={isRtl ? undefined : { fontFamily: '"Sinter", sans-serif' }}
                      >
                        {t(labelKey)}
                      </p>
                      <p className={`mt-2 text-base sm:text-lg font-semibold text-white leading-relaxed ${textAlign} ${textShadow}`}>
                        {t(valueKey)}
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

      <section className={`${panelShell} p-7 sm:p-9`}>
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#cb01b6]/60 via-[#ec0144]/60 to-transparent" />
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_85%_15%,rgba(236,1,68,0.18),transparent_55%)]" />

        <div className={contentLayer}>
          <div className="flex items-center justify-between gap-4">
            <SectionTitle
              title={goalsLabel}
              accent="from-[#cb01b6] to-[#ec0144]"
              isRtl={isRtl}
            />
            <Link
              href="/info"
              className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-sm sm:text-base font-semibold text-white/80 transition hover:border-white/30 hover:text-white hover:bg-white/10"
            >
              {seeAllInfoLabel}
            </Link>
          </div>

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
                  <div key={key} className={`relative ${isRtl ? "pr-14" : "pl-14"}`}>
                    <span
                      className={`absolute transform ${isRtl ? "right-6 translate-x-1/2" : "left-6 -translate-x-1/2"} top-6 -translate-y-1/2 h-4 w-4 rounded-full bg-gradient-to-br from-[#ec0144] via-[#cb01b6] to-[#ff2491] shadow-[0_0_12px_rgba(236,1,68,0.45)] ring-2 ring-white/10`}
                    />
                    <span
                      className={`absolute transform ${isRtl ? "right-6" : "left-6"} top-6 -translate-y-1/2 h-px w-10 ${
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
        </div>
      </section>
    </section>
  );
}
