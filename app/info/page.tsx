"use client";

import Footer from "@/components/Footer";
import MinimalNavBar from "@/components/MinimalNavBar";
import { translations } from "@/hooks/useLanguage";
import { FaCalendarAlt, FaClock, FaMapMarkerAlt } from "react-icons/fa";
import Image from "next/image";
import type { CSSProperties } from "react";

const cardShell =
  "relative overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-br from-[#25101b]/96 via-[#170b13]/98 to-[#0d070c]/98 shadow-[0_30px_90px_-50px_rgba(236,1,68,0.28)]";

const miniCard =
  "relative overflow-hidden rounded-2xl border border-white/10 bg-[#140a12]/92 shadow-[0_18px_60px_-40px_rgba(236,1,68,0.3)]";

const committees = [
  "Project Management Office (PMO)",
  "Partnerships & Public Relations",
  "Marketing & Media",
  "Technology",
  "Competitions & Stage",
  "Events & Exhibitions",
  "Operations & Logistics",
];

const eventDetails = [
  {
    label: "Location",
    value: "King Fahd University of Petroleum & Minerals Dhahran, Saudi Arabia",
    icon: FaMapMarkerAlt,
    accent: "from-[#ec0144] to-[#cb01b6]",
  },
  {
    label: "Date",
    value: "January 28 - 31, 2026",
    icon: FaCalendarAlt,
    accent: "from-[#cb01b6] to-[#ff2491]",
  },
  {
    label: "Time",
    value: "09:00 AM - 11:00 PM",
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
  const t = (key: string) => translations[key]?.en ?? key;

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

  const SectionTitle = ({ title, accent }: { title: string; accent: string }) => (
    <div className="inline-flex items-center gap-3 justify-start text-left" dir="ltr">
      <span className={`h-1 w-10 rounded-full bg-gradient-to-r ${accent} bg-[length:200%_100%]`} />
      <span
        className="uppercase text-white tracking-[0.12em] text-2xl sm:text-3xl font-extrabold"
        style={{ fontFamily: '"Sinter", sans-serif' }}
      >
        {title}
      </span>
    </div>
  );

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

  const textAlign = "text-left";

  return (
    <div className="min-h-screen relative text-white" style={backgroundStyle}>
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/60 via-[#140a12]/85 to-[#09060b]/95" />
      <MinimalNavBar className="backdrop-blur-none bg-[#0b060a]/95" />

      <main
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24 space-y-8"
        dir="ltr"
      >
        <header className="space-y-5" dir="ltr">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-4">
              <span
                className="text-[clamp(24px,3.2vw,40px)] font-extrabold tracking-[0.14em] uppercase text-white"
                style={{ fontFamily: '"Sinter", sans-serif' }}
              >
                About
              </span>
              <span className="h-[clamp(36px,5vw,56px)] w-px bg-gradient-to-b from-[#ec0144] via-[#cb01b6] to-[#ff2491]" />
            </div>
            <div className="relative">
              <div className="absolute -inset-x-6 -inset-y-3 rounded-full bg-gradient-to-r from-[#ec0144]/18 via-[#cb01b6]/18 to-transparent blur-2xl" />
              <Image
                src="/Secondary logo.png"
                alt="Gaming+"
                width={3750}
                height={664}
                className="relative h-[clamp(64px,8vw,104px)] w-auto max-w-full drop-shadow-[0_20px_56px_rgba(236,1,68,0.32)]"
                priority
              />
            </div>
          </div>
          <span className="block h-px w-44 bg-gradient-to-r from-[#ec0144] via-[#cb01b6] to-[#ff2491]" />
          <p className={`text-lg sm:text-xl leading-8 text-gray-100/90 ${textAlign}`}>
            {t("about.visionDescription")}
          </p>
        </header>

        <section className="space-y-4" dir="ltr">
          <SectionTitle
            title="Event Details"
            accent="from-[#ec0144] via-[#cb01b6] to-[#ff2491]"
          />
          <div className="grid gap-4 md:grid-cols-3">
            {eventDetails.map(({ label, value, icon: Icon, accent }) => (
              <div key={label} className={`${miniCard} p-5 sm:p-6`}>
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ec0144]/60 via-[#cb01b6]/60 to-transparent" />
                <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_80%_15%,rgba(255,36,145,0.16),transparent_55%)]" />
                <div className="relative flex items-start justify-between gap-4">
                  <div className="text-left">
                    <p
                      className="text-xs uppercase tracking-[0.3em] text-white/60"
                      style={{ fontFamily: '"Sinter", sans-serif' }}
                    >
                      {label}
                    </p>
                    <p className="mt-2 text-base sm:text-lg font-semibold text-white leading-relaxed">
                      {value}
                    </p>
                  </div>
                  <span
                    className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${accent} shadow-[0_0_20px_rgba(236,1,68,0.35)]`}
                  >
                    <Icon className="text-xl" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={`${cardShell} p-7 sm:p-9`} dir="ltr">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ff2491]/60 via-[#cb01b6]/60 to-transparent" />
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_20%_20%,rgba(203,1,182,0.18),transparent_55%)]" />

          <SectionTitle
            title="Gaming+ Committees"
            accent="from-[#ff2491] to-[#cb01b6]"
          />

          <ul className={`mt-6 grid gap-3 sm:grid-cols-2 ${textAlign}`} dir="ltr">
            {committees.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-base sm:text-lg text-gray-100"
              >
                <span className="mt-0.5">
                  <PlusIcon />
                </span>
                <span className="font-semibold text-left" dir="ltr">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className={`${cardShell} p-7 sm:p-10`} dir="ltr">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#cb01b6]/60 via-[#ec0144]/60 to-transparent" />
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_85%_15%,rgba(236,1,68,0.18),transparent_55%)]" />

          <SectionTitle
            title="Gaming+ Goals"
            accent="from-[#cb01b6] to-[#ec0144]"
          />

          <div className="mt-8 relative">
            <div className="absolute left-6 top-2 bottom-2 w-px bg-gradient-to-b from-[#ec0144]/70 via-[#cb01b6]/50 to-[#ff2491]/20" />
            <div className="space-y-6">
              {goalKeys.map((key, index) => {
                const title = t(`about.${key}Title`);
                const description = t(`about.${key}Description`);
                const order = String(index + 1).padStart(2, "0");
                return (
                  <div
                    key={key}
                    className="relative pl-14"
                  >
                    <span className="absolute left-6 top-6 -translate-x-1/2 -translate-y-1/2 h-4 w-4 rounded-full bg-gradient-to-br from-[#ec0144] via-[#cb01b6] to-[#ff2491] shadow-[0_0_12px_rgba(236,1,68,0.45)] ring-2 ring-white/10" />
                    <span className="absolute left-6 top-6 -translate-y-1/2 h-px w-10 bg-gradient-to-r from-[#cb01b6]/80 to-transparent" />

                    <div className="relative rounded-2xl border border-white/10 bg-white/5 px-6 py-5">
                      <span className="absolute right-5 top-5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] tracking-[0.35em] text-white/60">
                        {order}
                      </span>
                      <div className={`space-y-2 ${textAlign}`} dir="ltr">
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
