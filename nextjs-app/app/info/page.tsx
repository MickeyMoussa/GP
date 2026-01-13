"use client";

<<<<<<< HEAD
import Footer from "@/components/Footer";
import MinimalNavBar from "@/components/MinimalNavBar";
import { translations } from "@/hooks/useLanguage";
import { FaCalendarAlt, FaClock, FaMapMarkerAlt } from "react-icons/fa";
import type { CSSProperties } from "react";

const cardShell =
  "relative overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-b from-[#24131e]/90 via-[#1a1018]/95 to-[#0f0a11]/95 shadow-[0_30px_90px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl";

const committees = [
  "Project Management Office (PMO)",
  "Partnerships & Public Relations",
  "Marketing & Media",
  "Technology",
  "Competitions & Stagee",
  "Events & Exhibitions",
  "Operations & Logistics",
];

const eventDetails = [
  {
    label: "Location",
    value: "King Fahd University of Petroleum & Minerals Dhahran, Saudi Arabia",
    icon: FaMapMarkerAlt,
    accent: "from-[#ec0144] to-[#ff6b6b]",
  },
  {
    label: "Date",
    value: "January 28 - 31, 2026",
    icon: FaCalendarAlt,
    accent: "from-[#21d083] to-[#7cfcc5]",
  },
  {
    label: "Time",
    value: "09:00 AM - 11:00 PM",
    icon: FaClock,
    accent: "from-[#cb01b6] to-[#f08cf0]",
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
  const isRtl = false;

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
    backgroundColor: "#0b090f",
    backgroundImage: `
      url("data:image/svg+xml,${patternSvg}"),
      radial-gradient(circle at 15% 20%, rgba(236,1,68,0.12), transparent 30%),
      radial-gradient(circle at 80% 0%, rgba(3,224,222,0.08), transparent 26%),
      radial-gradient(circle at 12% 78%, rgba(203,1,182,0.08), transparent 30%),
      linear-gradient(135deg, rgba(17,10,18,0.9), rgba(9,6,12,0.92))
    `,
    backgroundSize: "72px 72px, 100% 100%, 100% 100%, 100% 100%, 100% 100%",
    backgroundRepeat: "repeat, no-repeat, no-repeat, no-repeat, no-repeat",
    backgroundBlendMode: "soft-light, normal, normal, normal, normal",
  };

  const textAlign = "text-left";
  const rowDirection = "flex-row";

  return (
    <div className="min-h-screen relative text-white" style={backgroundStyle}>
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/50 via-[#0f0b13]/85 to-[#05040a]/95" />
      <MinimalNavBar />

      <main
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24 space-y-8"
        dir="ltr"
      >
        <header className="flex justify-start items-start text-left">
          <div className="flex flex-col items-start gap-2">
            <p
              className="text-sm sm:text-base tracking-[0.35em] uppercase text-[#63d7e5]"
              style={{ fontFamily: '"Sinter", sans-serif' }}
            >
              About
            </p>
            <h1
              className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight text-white"
              style={{ fontFamily: '"Sinter", sans-serif' }}
            >
              Gaming+
            </h1>
          </div>
        </header>

        <section className={`${cardShell} p-7 sm:p-10`} dir="ltr">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(99,215,229,0.05),transparent_40%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_0%,rgba(236,1,68,0.08),transparent_40%)]" />
            <div className="absolute inset-0 rounded-[32px] border border-white/5" />
          </div>

          <div className="inline-flex items-center gap-3 justify-start text-left" dir="ltr">
            <span className="h-1 w-10 rounded-full bg-gradient-to-r from-[#cb01b6] to-[#ec0144]" />
            <span
              className="uppercase text-[#53d7e1] tracking-[0.12em] text-2xl sm:text-3xl font-extrabold"
              style={{ fontFamily: '"Sinter", sans-serif' }}
            >
              Mission & Vision
            </span>
          </div>
          <p className={`mt-4 sm:mt-6 text-lg sm:text-xl leading-8 text-gray-100/90 ${textAlign}`} dir="ltr">
            {t("about.visionDescription")}
          </p>
        </section>

        <section className="grid md:grid-cols-2 gap-6">
          <div className={`${cardShell} p-7 sm:p-9`} dir="ltr">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(99,215,229,0.04),transparent_40%)]" />
              <div className="absolute inset-0 rounded-[32px] border border-white/5" />
            </div>

            <div className="inline-flex items-center gap-3 justify-start text-left" dir="ltr">
              <span className="h-1 w-10 rounded-full bg-gradient-to-r from-[#53d7e1] to-[#63d7e5]" />
              <span
                className="uppercase text-[#53d7e1] tracking-[0.12em] text-2xl sm:text-3xl font-extrabold"
                style={{ fontFamily: '"Sinter", sans-serif' }}
              >
                Gaming+ Committees
              </span>
            </div>

            <ul className={`mt-6 space-y-3 ${textAlign}`} dir="ltr">
              {committees.map((item) => (
                <li
                  key={item}
                  className={`flex ${rowDirection} items-start gap-3 text-lg sm:text-xl text-gray-100`}
                >
                  <span className="mt-0.5">
                    <PlusIcon />
                  </span>
                  <span className="font-semibold text-left" dir="ltr">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={`${cardShell} p-7 sm:p-9`} dir="ltr">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(236,1,68,0.05),transparent_45%)]" />
              <div className="absolute inset-0 rounded-[32px] border border-white/5" />
            </div>

            <div className="inline-flex items-center gap-3 justify-start text-left" dir="ltr">
              <span className="h-1 w-10 rounded-full bg-gradient-to-r from-[#ec0144] via-[#cb01b6] to-[#63d7e5]" />
              <span
                className="uppercase text-[#53d7e1] tracking-[0.12em] text-2xl sm:text-3xl font-extrabold"
                style={{ fontFamily: '"Sinter", sans-serif' }}
              >
                Event Details
              </span>
            </div>

            <div className="mt-6 space-y-4">
              {eventDetails.map(({ label, value, icon: Icon, accent }) => (
                <div
                  key={label}
                  className={`flex ${rowDirection} items-center justify-between gap-4 rounded-2xl bg-white/5 px-5 py-5 border border-white/10`}
                >
                  <div className="text-left" dir="ltr">
                    <p
                      className="text-base sm:text-lg uppercase tracking-wide text-[#63d7e5] font-bold"
                      style={{ fontFamily: '"Sinter", sans-serif' }}
                    >
                      {label}
                    </p>
                    <p className="text-lg sm:text-xl font-semibold text-white leading-relaxed">{value}</p>
                  </div>
                  <span
                    className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${accent} shadow-[0_0_20px_rgba(236,1,68,0.25)]`}
                  >
                    <Icon className="text-xl" />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={`${cardShell} p-7 sm:p-10`}>
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(99,215,229,0.05),transparent_40%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_80%,rgba(236,1,68,0.06),transparent_42%)]" />
            <div className="absolute inset-0 rounded-[32px] border border-white/5" />
          </div>

          <div className="inline-flex items-center gap-3 justify-start text-left" dir="ltr">
            <span className="h-1 w-12 rounded-full bg-gradient-to-r from-[#21d083] to-[#63d7e5]" />
            <span
              className="uppercase text-[#53d7e1] tracking-[0.12em] text-2xl sm:text-3xl font-extrabold"
              style={{ fontFamily: '"Sinter", sans-serif' }}
            >
              Gaming+ Goals
            </span>
          </div>

          <div className="mt-7 space-y-6">
            {goalKeys.map((key, index) => {
              const title = t(`about.${key}Title`);
              const description = t(`about.${key}Description`);
              return (
                <div
                  key={key}
                  className={`flex ${rowDirection} gap-4 border-b border-white/10 pb-5 last:border-0 last:pb-0`}
                >
                  <span className="mt-0.5">
                    <PlusIcon />
                  </span>
                  <div className={`space-y-2 ${textAlign}`} dir="ltr">
                    <h3 className="text-xl sm:text-2xl font-semibold text-[#21d083]">{title}</h3>
                    <p className="text-lg sm:text-xl leading-relaxed text-gray-100/90">{description}</p>
                  </div>
                  <span className="text-sm text-white/30 mt-1">{index + 1}</span>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
=======
import Link from "next/link";
import BackgroundParticlesClient from "../../components/BackgroundParticlesClient";
import MinimalNavBar from "../../components/MinimalNavBar";

export default function InfoPage() {
  return (
    <main className="min-h-screen bg-main-gradient bg-subtle-glow relative overflow-hidden text-white">
      <MinimalNavBar />
      <BackgroundParticlesClient />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 relative z-10">
        <div className="max-w-3xl mx-auto rounded-3xl border border-white/10 bg-black/50 backdrop-blur-md p-6 sm:p-10 space-y-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-sinter">
            Info
          </h1>
          <p className="text-base sm:text-lg text-white/70">
            This page is under construction.
          </p>

          <div>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-full bg-white/10 hover:bg-white/15 border border-white/15 px-5 py-2.5 text-sm font-semibold transition"
            >
              Back to home
            </Link>
          </div>
        </div>
      </div>
    </main>
>>>>>>> 5292d587efb9739a22fbc3ca4f9730dad389869a
  );
}
