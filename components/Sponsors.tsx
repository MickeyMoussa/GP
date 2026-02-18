'use client';

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { useLanguage, useTranslation } from "../hooks/useLanguage";

/* Types */

interface Sponsor {
  nameAr?: string;
  nameEn?: string;
  name?: string;
  logo?: string;
  logoClassName?: string;
  about?: string;
  vision?: string;
  aboutImg?: string;
  visionImg?: string;
}

interface SponsorCardProps {
  sponsor: Sponsor;
  index: number;
}

interface SponsorModalProps {
  sponsor: Sponsor;
  onClose: () => void;
}

interface SponsorCategory {
  title: string;
  color: string;
  sponsors: Sponsor[];
}

/* Sponsor card */

let sharedObserver: IntersectionObserver | null = null;

const getScrollObserver = () => {
  if (sharedObserver || typeof window === "undefined") return sharedObserver;
  sharedObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const target = entry.target as HTMLElement;
        const animation = target.dataset.animate ?? "fade-up";
        target.classList.add(`animate-${animation}`);
        sharedObserver?.unobserve(target);
      });
    },
    { threshold: 0.05, rootMargin: "0px 0px -5% 0px" }
  );
  return sharedObserver;
};

const useScrollReveal = <T extends HTMLElement>() => {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof window === "undefined") return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (prefersReduced.matches) {
      node.classList.remove("section-hidden");
      return;
    }
    const observer = getScrollObserver();
    observer?.observe(node);
    return () => observer?.unobserve(node);
  }, []);

  return ref;
};

const SponsorCard: React.FC<SponsorCardProps> = ({ sponsor, index }) => {
  const cardRef = useScrollReveal<HTMLDivElement>();

  return (
    <div
      ref={cardRef}
      className="group flex w-40 flex-col items-center gap-3 px-2 py-4 text-center transition duration-300 hover:-translate-y-1 sm:w-44 md:w-56 lg:w-64 section-hidden"
      data-animate="scale-in"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="relative flex h-24 w-36 items-center justify-center sm:h-28 sm:w-40 md:h-32 md:w-48 lg:h-36 lg:w-52">
        <div className="absolute inset-0 rounded-full bg-white/10 blur-2xl opacity-0 transition duration-300 group-hover:opacity-100" />
        {sponsor.logo ? (
          <Image
            src={sponsor.logo}
            alt={sponsor.nameEn || sponsor.nameAr || sponsor.name || "Sponsor"}
            width={220}
            height={220}
            className={`relative h-full w-full object-contain opacity-90 transition duration-300 group-hover:opacity-100 group-hover:scale-[1.03] ${sponsor.logoClassName ?? ""}`}
          />
        ) : (
          <div className="text-center px-2 text-xs text-white/85 leading-snug">
            {sponsor.nameEn || sponsor.nameAr || sponsor.name}
          </div>
        )}
      </div>
      <div className="min-h-[2.25rem] text-xs text-white/70 leading-snug flex items-center text-center transition duration-300 group-hover:text-white sm:text-sm">
        {sponsor.nameEn || sponsor.nameAr || sponsor.name}
      </div>
    </div>
  );
};

/* popup */

const SponsorModal: React.FC<SponsorModalProps> = ({ sponsor, onClose }) => (
  <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-[200] flex items-center justify-center px-4 py-6 animate-fade-in">
    <div className="bg-white rounded-3xl w-full max-w-3xl md:max-w-4xl p-6 md:p-10 relative shadow-2xl max-h-[85vh] overflow-y-auto animate-scale-in">
      {/* Close */}
      <button
        className="absolute top-5 right-5 text-gray-700 text-2xl hover:text-red-600"
        onClick={onClose}
      >
        ✕
      </button>

      {/* Title */}
      <h2 className="text-center text-3xl font-bold text-red-700 mb-10 tracking-wide">
        {sponsor.name}
      </h2>

      {/* Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* ABOUT */}
        <div>
          <h3 className="text-xl font-bold mb-2">About Us</h3>
          <div className="w-20 h-1 bg-red-600 mb-4" />
          <p className="text-gray-700 text-sm leading-relaxed mb-4">{sponsor.about}</p>

          {sponsor.aboutImg ? (
            <div className="w-full h-40 rounded-xl bg-gray-200 border border-red-500 flex items-center justify-center">
              <Image
                src={sponsor.aboutImg}
                alt="About"
                width={200}
                height={120}
                className="object-contain"
              />
            </div>
          ) : (
            <div className="w-full h-40 rounded-xl bg-gray-200 border border-red-500 flex items-center justify-center text-gray-600 text-sm">
              {sponsor.about || 'Sponsor information'}
            </div>
          )}
        </div>

        {/* VISION */}
        <div>
          <h3 className="text-xl font-bold mb-2 text-right md:text-left">Vision & Mission</h3>
          <div className="w-20 h-1 bg-red-600 mb-4 ml-auto md:ml-0" />
          <p className="text-gray-700 text-sm leading-relaxed mb-4">{sponsor.vision}</p>

          {sponsor.visionImg ? (
            <div className="w-full h-40 rounded-xl bg-gray-200 border border-red-500 flex items-center justify-center">
              <Image
                src={sponsor.visionImg}
                alt="Vision"
                width={200}
                height={120}
                className="object-contain"
              />
            </div>
          ) : (
            <div className="w-full h-40 rounded-xl bg-gray-200 border border-red-500 flex items-center justify-center text-gray-600 text-sm">
              {sponsor.vision || 'Sponsor vision'}
            </div>
          )}
        </div>
      </div>
    </div>
  </div>
);

const SponsorSection = ({
  section,
  isArabic,
}: {
  section: SponsorCategory;
  isArabic: boolean;
}) => {
  const sectionRef = useScrollReveal<HTMLDivElement>();

  return (
    <div ref={sectionRef} className="mb-14 section-hidden" data-animate="fade-up">
      <div className="flex items-center gap-6">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#ec0144]/70" />
        <span
          className={`text-center text-base font-semibold text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.55)] md:text-lg lg:text-xl ${isArabic ? "" : "uppercase tracking-[0.22em]"}`}
        >
          {section.title}
        </span>
        <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#ec0144]/70" />
      </div>
      <div className="mt-8 py-5 sm:py-7">
        <div className="px-2 sm:px-4">
          <div className="flex flex-wrap items-stretch justify-center gap-6 sm:gap-8 lg:gap-10">
            {section.sponsors.map((s, i) => {
              const displayName = isArabic
                ? s.nameAr || s.nameEn || s.name || ""
                : s.nameEn || s.nameAr || s.name || "";
              const withDisplayName = { ...s, name: displayName };
              return <SponsorCard key={i} sponsor={withDisplayName} index={i} />;
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

/*main*/

export default function Sponsors() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isArabic = language === "ar";
  const isClosed = false;
  const introCopy = isArabic
    ? "نفخر بالشركاء الذين يصنعون تجربة Gaming+ ويشاركوننا الشغف."
    : "Proudly supported by partners who shape the Gaming+ experience.";

  /* catgory  */

  const platinumGradient =
    "bg-gradient-to-r from-slate-200 via-gray-300 to-slate-200 bg-clip-text text-transparent drop-shadow-[0_0_6px_rgba(200,200,200,0.5)]";

  const categories: SponsorCategory[] = [
    {
      title: t("sponsors.main"),
      color: "text-white",
      sponsors: [
        {
          nameAr: "فانقارد إي سبورتس",
          nameEn: "Vanguard Esports",
          logo: "/vanguard-esports.png",
          logoClassName: "mix-blend-multiply scale-[1.15]",
        },
        {
          nameAr: "عمادة شؤون الطلاب",
          nameEn: "KFUPM Student Affairs",
          logo: "/DSA.png",
        },
      ],
    },
    {
      title: t("sponsors.diamond"),
      color: platinumGradient,
      sponsors: [{ nameAr: "قوسي", nameEn: "GOSI", logo: "/gosiwh.png" }],
    },
    {
      title: t("sponsors.strategic"),
      color: "text-purple-300",
      sponsors: [
        { nameAr: "سافي", nameEn: "Savvy", logo: "/Savy.png" },
        { nameAr: "سلام", nameEn: "Salam", logo: "/salam-wh.png" },
        { nameAr: "القادسيه", nameEn: "Al Qadsiah", logo: "/Al%20Qadsiah.png" },
        { nameAr: "وزاره الاتصالات", nameEn: "Ministry of Communications", logo: "/ministary%20of%20comunication-wh.png" },
      ],
    },
    {
      title: t("sponsors.education"),
      color: "text-sky-300",
      sponsors: [
        { nameAr: "جامعة الفيصل", nameEn: "Alfaisal University", logo: "/alfaisal.png" },
        { nameAr: "كاكست", nameEn: "KACST", logo: "/KACST-wh.png" },
      ],
    },
    {
      title: t("sponsors.media"),
      color: "text-blue-300",
      sponsors: [{ nameAr: "فرق", nameEn: "FRQ", logo: "/%D9%81%D8%B1%D9%82.svg", logoClassName: "scale-[0.8]" }],
    },
    {
      title: t("sponsors.operational"),
      color: "text-orange-300",
      sponsors: [
        {
          nameAr: "IE club",
          nameEn: "IE Club",
          logo: "/games_logo/ie2Logo-Light.png",
          logoClassName: "scale-[0.85]",
        },
        { nameAr: "ريفالن", nameEn: "RivalN", logo: "/rivaln.png", logoClassName: "scale-[0.85]" },
      ],
    },
    {
      title: t("sponsors.fragrance"),
      color: "text-amber-300",
      sponsors: [
        { nameAr: "قولدن سنت", nameEn: "Golden Cent", logo: "/golden%20cent.png" },
      ],
    },
    {
      title: t("sponsors.success"),
      color: "text-green-300",
      sponsors: [
        { nameAr: "الاتحاد السعودي للرياضات الالكترونيه", nameEn: "Saudi Esports Federation", logo: "/SaudiEsports-wh.png" },
        { nameAr: "فالار", nameEn: "Valar", logo: "/valar.PNG" },
        { nameAr: "مطورين العاب الشرقية", nameEn: "GameDev Eastern Province", logo: "/gamedev.png" },
        { nameAr: "Fab lab", nameEn: "Fab Lab", logo: "/Fab%20Lab.png" },
        { nameAr: "Manga production", nameEn: "Manga Production", logo: "/manga%20productions.png" },
        { nameAr: "إيجيف", nameEn: "Egiv", logo: "/egiv.png" },
        { nameAr: "هيئة التراث", nameEn: "Heritage Commission", logo: "/Heritage%20Commission-wh.png" },
        { nameAr: "كينزا", nameEn: "Kinza", logo: "/kinza-wh.png" },
        { nameAr: "KFUPM Global Engagement", nameEn: "KFUPM Global Engagement", logo: "/global%20eng.png" },
        { nameAr: "منشآت", nameEn: "Monsha'at", logo: "/monshaat_logo-white.png" },
      ],
    },
    {
      title: t("sponsors.medical"),
      color: "text-emerald-300",
      sponsors: [{ nameAr: "الحبيب", nameEn: "Al Habib", logo: "/alhabib-wh.png" }],
    },
  ];

  if (isClosed) {
    return (
      <section id="sponsors" className="py-24 relative">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            {t("sponsors.closedTitle")}
          </h2>
          <p className="mt-4 text-base text-white/75 leading-relaxed">
            {t("sponsors.closedMessage")}
          </p>
          <div className="mt-8">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              {t("sponsors.closedCta")}
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const headerRef = useScrollReveal<HTMLDivElement>();

  return (
    <section id="sponsors" className="py-24 relative overflow-x-hidden overflow-y-visible">
      <div className="pointer-events-none absolute inset-x-0 -top-32 bottom-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_12%,rgba(236,1,68,0.05),transparent_55%)]" />
        <div className="absolute inset-0 bg-[url('/plus%20bg.png')] bg-[length:360px_360px] opacity-5 mix-blend-soft-light" />
      </div>
      <div className="relative w-full px-4 sm:px-6 lg:px-16">
        <div
          ref={headerRef}
          className="mx-auto mb-16 max-w-3xl text-center section-hidden"
          data-animate="fade-up"
        >
          <h2 className="mt-5 text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            {t("sponsors.title")}
          </h2>
          <p className="mt-4 text-base text-white/70 leading-relaxed">
            {introCopy}
          </p>
        </div>

        {categories.map((section, idx) => (
          <SponsorSection key={idx} section={section} isArabic={isArabic} />
        ))}
      </div>
    </section>
  );
}
