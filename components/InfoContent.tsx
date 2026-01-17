"use client";

import { useTranslation } from "@/hooks/useLanguage";
import { FaCalendarAlt, FaClock, FaMapMarkerAlt } from "react-icons/fa";
import Image from "next/image";
import type { CSSProperties } from "react";

const cardShell =
  "relative overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-br from-[#25101b]/96 via-[#170b13]/98 to-[#0d070c]/98 shadow-[0_30px_90px_-50px_rgba(236,1,68,0.28)]";

const panelShell =
  "relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-[#2b1322]/96 via-[#180b15]/98 to-[#0f070d]/98 shadow-[0_38px_90px_-50px_rgba(236,1,68,0.35)]";

const featurePanel =
  "relative overflow-hidden rounded-[34px] border border-white/10 bg-gradient-to-br from-[#2b1122]/96 via-[#170b14]/98 to-[#0c070c]/98 shadow-[0_40px_110px_-65px_rgba(236,1,68,0.45)]";

const featureShell =
  "relative overflow-hidden rounded-[34px] border border-white/10 bg-gradient-to-br from-[#26111f]/96 via-[#150a13]/98 to-[#0b070b]/98 shadow-[0_40px_110px_-70px_rgba(236,1,68,0.4)]";

const detailCard =
  "relative overflow-hidden rounded-2xl border border-white/10 bg-[#160b15]/92 shadow-[0_18px_50px_-35px_rgba(236,1,68,0.32)]";

const contentLayer = "relative z-10";
const textShadow = "drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]";

type TitleProps = {
  title: string;
  accent: string;
  isRtl: boolean;
};

type InfoItemCardProps = {
  title: string;
  description: string;
  textAlign: string;
  order: string;
  isRtl: boolean;
};

type GamingPlusPanelProps = {
  title: string;
  description: string;
  isRtl: boolean;
  textAlign: string;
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

const AccentTitle = ({ title, accent, isRtl }: TitleProps) => (
  <div
    className={`inline-flex items-center gap-3 ${
      isRtl ? "flex-row-reverse justify-end text-right" : "justify-start text-left"
    } ${contentLayer}`}
    dir={isRtl ? "rtl" : "ltr"}
  >
    <span
      className={`h-2.5 w-2.5 rounded-full bg-gradient-to-br ${accent} shadow-[0_0_12px_rgba(236,1,68,0.6)]`}
    />
    <span
      className={`h-[2px] w-10 rounded-full ${
        isRtl ? "bg-gradient-to-l" : "bg-gradient-to-r"
      } ${accent}`}
    />
    <span
      className={`text-[clamp(16px,1.8vw,22px)] font-extrabold text-[#ff8bd0] ${
        isRtl ? "tracking-normal" : "uppercase tracking-[0.24em]"
      } ${textShadow}`}
      style={isRtl ? undefined : { fontFamily: '"Sinter", sans-serif' }}
    >
      {title}
    </span>
  </div>
);

const InfoItemCard = ({ title, description, textAlign, order, isRtl }: InfoItemCardProps) => (
  <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#120a13]/85 px-5 py-4">
    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-white/10 via-white/5 to-transparent" />
    <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_80%_20%,rgba(255,36,145,0.22),transparent_60%)]" />
    <div
      className={`absolute ${isRtl ? "right-0" : "left-0"} top-0 h-full w-[2px] bg-gradient-to-b from-[#ff2491] via-[#cb01b6] to-transparent`}
    />
    <span
      className={`absolute ${isRtl ? "left-4" : "right-4"} top-4 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] text-white/70 ${
        isRtl ? "tracking-normal" : "tracking-[0.28em]"
      }`}
    >
      {order}
    </span>
    <div className={contentLayer}>
      <div className={`flex items-center gap-2 ${isRtl ? "flex-row-reverse" : ""}`}>
        <span className="h-2 w-2 rounded-full bg-gradient-to-br from-[#ec0144] to-[#ff2491] shadow-[0_0_10px_rgba(236,1,68,0.55)]" />
        <p className={`text-base sm:text-lg font-semibold text-white ${textAlign} ${textShadow}`}>
          {title}
        </p>
      </div>
      <p
        className={`mt-2 text-sm sm:text-base leading-7 text-gray-100/85 ${textAlign} ${textShadow}`}
      >
        {description}
      </p>
    </div>
  </div>
);

const GamingPlusPanel = ({ title, description, isRtl, textAlign }: GamingPlusPanelProps) => (
  <div className={`${featurePanel} p-7 sm:p-10`}>
    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ff2491]/70 via-[#cb01b6]/60 to-transparent" />
    <div
      className={`absolute ${isRtl ? "right-0" : "left-0"} top-0 h-full w-[2px] bg-gradient-to-b from-[#ff2491] via-[#cb01b6] to-transparent`}
    />
    <div className="absolute -top-28 right-0 h-40 w-40 rounded-full bg-[#ff2491]/20 blur-3xl" />
    <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_82%_18%,rgba(236,1,68,0.22),transparent_55%)]" />
    <div className={contentLayer}>
      <AccentTitle title={title} accent="from-[#ff2491] to-[#cb01b6]" isRtl={isRtl} />
      <p className={`mt-4 text-lg sm:text-xl leading-8 text-gray-100/90 ${textAlign} ${textShadow}`}>
        {description}
      </p>
    </div>
  </div>
);

const committeeKeys = [
  "info.committees.pmo",
  "info.committees.partnerships",
  "info.committees.marketing",
  "info.committees.technology",
  "info.committees.competitions",
  "info.committees.events",
  "info.committees.operations",
];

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

const whyGamingItems = [
  { titleKey: "about.vision2030Title", descriptionKey: "about.vision2030Description" },
  { titleKey: "about.growingMarketTitle", descriptionKey: "about.growingMarketDescription" },
  { titleKey: "about.youthParticipationTitle", descriptionKey: "about.youthParticipationDescription" },
  { titleKey: "about.esportsWorldCupTitle", descriptionKey: "about.esportsWorldCupDescription" },
];

const whyKfupmItems = [
  { titleKey: "about.innovationTitle", descriptionKey: "about.innovationDescription" },
  { titleKey: "about.empowermentTitle", descriptionKey: "about.empowermentDescription" },
  { titleKey: "about.newProgramsTitle", descriptionKey: "about.newProgramsDescription" },
  { titleKey: "about.regionalLeadershipTitle", descriptionKey: "about.regionalLeadershipDescription" },
];

const patternSvg = encodeURIComponent(`
  <svg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'>
    <rect width='80' height='80' fill='none'/>
    <g fill='rgba(236,1,68,0.12)'>
      <rect x='36' y='12' width='8' height='56' rx='2'/>
      <rect x='12' y='36' width='56' height='8' rx='2'/>
    </g>
  </svg>
`);

export const infoBackgroundStyle: CSSProperties = {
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

type InfoContentProps = {
  className?: string;
  centerHeader?: boolean;
  variant?: "full" | "summary";
};

export default function InfoContent({
  className = "",
  centerHeader = false,
  variant = "full",
}: InfoContentProps) {
  const { t, language } = useTranslation();
  const isRtl = language === "ar";
  const isSummary = variant === "summary";
  const showGamingPlusTop = !isSummary;
  const showGamingPlusInline = isSummary;
  const showWhyGaming = !isSummary;
  const showWhyKfupm = !isSummary;
  const displayedGoalKeys = isSummary ? goalKeys.slice(0, 4) : goalKeys;
  const aboutLabel = t("info.about");
  const committeesLabel = t("info.committees");
  const eventDetailsLabel = t("info.eventDetails");
  const goalsLabel = t("info.goals");
  const visionTitle = t("about.visionTitle");
  const visionDescription = t("about.visionDescription");
  const gamingPlusTitle = t("about.gamingPlusTitle");
  const gamingPlusDescription = t("about.gamingPlusDescription");
  const whyGamingTitle = t("about.whyGamingTitle");
  const gamingSectorTitle = t("about.gamingSectorTitle");
  const whyKfupmTitle = t("about.whyKFUPMTitle");
  const headerTitle = isSummary ? gamingPlusTitle : visionTitle;
  const headerDescription = isSummary ? gamingPlusDescription : visionDescription;
  const headerAccent = isSummary
    ? "from-[#ff2491] to-[#cb01b6]"
    : "from-[#ec0144] via-[#cb01b6] to-[#ff2491]";
  const orderFormatter = new Intl.NumberFormat(isRtl ? "ar" : "en-US", {
    minimumIntegerDigits: 2,
  });
  const textAlign = isRtl ? "text-right" : "text-left";

  const headerAlignClass = textAlign;
  const headerRowAlignClass = centerHeader
    ? "justify-center text-center"
    : isRtl
      ? "justify-start text-right"
      : "justify-start text-left";
  const showIntroStack = showGamingPlusTop || showWhyGaming || showWhyKfupm;

  return (
    <section
      className={`relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24 space-y-8 ${
        isRtl ? "text-right" : "text-left"
      } ${className}`}
      dir={isRtl ? "rtl" : "ltr"}
    >
      <header className={`space-y-6 ${headerAlignClass}`}>
        <div
          className={`flex flex-wrap items-center gap-4 text-[clamp(24px,3.2vw,40px)] leading-none ${
            headerRowAlignClass
          }`}
        >
          {isRtl ? (
            <>
              <span className="text-white font-bold tracking-normal">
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
        <div className={`${panelShell} p-7 sm:p-9`}>
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ec0144]/70 via-[#cb01b6]/60 to-transparent" />
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_18%_18%,rgba(236,1,68,0.22),transparent_55%)]" />
          <div className={contentLayer}>
            <SectionTitle
              title={headerTitle}
              accent={headerAccent}
              isRtl={isRtl}
            />
            <p
              className={`mt-4 text-lg sm:text-xl leading-8 text-gray-100/90 ${textAlign} ${textShadow}`}
            >
              {headerDescription}
            </p>
          </div>
        </div>
      </header>

      {showIntroStack && (
        <section className="grid gap-6">
          {showGamingPlusTop && (
            <GamingPlusPanel
              title={gamingPlusTitle}
              description={gamingPlusDescription}
              isRtl={isRtl}
              textAlign={textAlign}
            />
          )}

        {showWhyGaming && (
          <div id="why-gaming" className={`${featureShell} p-7 sm:p-10`}>
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#cb01b6]/60 via-[#ec0144]/60 to-transparent" />
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_80%_16%,rgba(236,1,68,0.2),transparent_55%)]" />
          <div
            className={`absolute ${isRtl ? "right-0" : "left-0"} top-0 h-full w-[2px] bg-gradient-to-b from-[#ff2491] via-[#cb01b6] to-transparent`}
          />
          <div className={contentLayer}>
            <AccentTitle
              title={whyGamingTitle}
              accent="from-[#ec0144] via-[#cb01b6] to-[#ff2491]"
              isRtl={isRtl}
            />
            <div
              className={`mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm sm:text-base font-semibold text-white/80 ${textShadow} ${
                isRtl ? "flex-row-reverse" : ""
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-gradient-to-br from-[#ec0144] to-[#ff2491] shadow-[0_0_10px_rgba(236,1,68,0.55)]" />
              <span className={textAlign}>{gamingSectorTitle}</span>
            </div>
            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              {whyGamingItems.map((item, index) => (
                <InfoItemCard
                  key={item.titleKey}
                  title={t(item.titleKey)}
                  description={t(item.descriptionKey)}
                  textAlign={textAlign}
                  order={orderFormatter.format(index + 1)}
                  isRtl={isRtl}
                />
              ))}
            </div>
          </div>
          </div>
        )}

        {showWhyKfupm && (
          <div className={`${featureShell} p-7 sm:p-10`}>
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#cb01b6]/60 via-[#ec0144]/60 to-transparent" />
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_80%_16%,rgba(236,1,68,0.2),transparent_55%)]" />
          <div
            className={`absolute ${isRtl ? "right-0" : "left-0"} top-0 h-full w-[2px] bg-gradient-to-b from-[#ff2491] via-[#cb01b6] to-transparent`}
          />
          <div className={contentLayer}>
            <AccentTitle
              title={whyKfupmTitle}
              accent="from-[#ec0144] via-[#cb01b6] to-[#ff2491]"
              isRtl={isRtl}
            />
            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              {whyKfupmItems.map((item, index) => (
                <InfoItemCard
                  key={item.titleKey}
                  title={t(item.titleKey)}
                  description={t(item.descriptionKey)}
                  textAlign={textAlign}
                  order={orderFormatter.format(index + 1)}
                  isRtl={isRtl}
                />
              ))}
            </div>
          </div>
          </div>
        )}
        </section>
      )}

      <section className="grid gap-6 lg:grid-cols-2">
        {showGamingPlusInline ? (
          <GamingPlusPanel
            title={visionTitle}
            description={visionDescription}
            isRtl={isRtl}
            textAlign={textAlign}
          />
        ) : (
          <div className={`${panelShell} p-7 sm:p-9`}>
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ff2491]/70 via-[#cb01b6]/60 to-transparent" />
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_22%_12%,rgba(255,36,145,0.2),transparent_55%)]" />

            <div className={contentLayer}>
              <PanelTitle
                title={committeesLabel}
                accent="from-[#ff2491] to-[#cb01b6]"
                isRtl={isRtl}
              />

              <ul className={`mt-6 space-y-4 ${textAlign}`}>
                {committeeKeys.map((key) => (
                  <li
                    key={key}
                    className={`flex items-start gap-3 text-base sm:text-lg text-gray-100 ${textShadow}`}
                  >
                    <span className="mt-1">
                      <PlusIcon />
                    </span>
                    <span className="font-semibold">{t(key)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <div className={`${panelShell} p-7 sm:p-9`}>
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ec0144]/70 via-[#cb01b6]/60 to-transparent" />
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_85%_18%,rgba(236,1,68,0.22),transparent_55%)]" />

          <div className={contentLayer}>
            <PanelTitle
              title={eventDetailsLabel}
              accent="from-[#ec0144] via-[#cb01b6] to-[#ff2491]"
              isRtl={isRtl}
            />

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
                    <div className={textAlign}>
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
                      <p
                        className={`mt-2 text-base sm:text-lg font-semibold text-white leading-relaxed ${textShadow}`}
                      >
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

      <section id="event-goals" className={`${cardShell} p-7 sm:p-10`}>
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#cb01b6]/60 via-[#ec0144]/60 to-transparent" />
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_85%_15%,rgba(236,1,68,0.18),transparent_55%)]" />

        <SectionTitle
          title={goalsLabel}
          accent="from-[#cb01b6] to-[#ec0144]"
          isRtl={isRtl}
        />

        <div className="mt-8 relative">
          <div
            className={`absolute ${isRtl ? "right-6" : "left-6"} top-2 bottom-2 w-px bg-gradient-to-b from-[#ec0144]/70 via-[#cb01b6]/50 to-[#ff2491]/20`}
          />
          <div className="space-y-6">
            {displayedGoalKeys.map((key, index) => {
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
      </section>
    </section>
  );
}
