'use client';

import Image from "next/image";
import Link from "next/link";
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
}

interface SponsorModalProps {
  sponsor: Sponsor;
  onClose: () => void;
}

/* Sponsor card */

const SponsorCard: React.FC<SponsorCardProps> = ({ sponsor }) => (
  <div
    className="bg-white/12 border border-white/20 rounded-2xl w-full aspect-square flex flex-col items-center justify-between gap-3 px-3 py-4 text-center transition-all animate-scale-in"
  >
    <div className="h-20 w-full flex items-center justify-center">
      {sponsor.logo ? (
        <Image
          src={sponsor.logo}
          alt={sponsor.nameEn || sponsor.nameAr || sponsor.name || "Sponsor"}
          width={120}
          height={120}
          className={`max-h-full w-auto object-contain opacity-80 ${sponsor.logoClassName ?? ""}`}
        />
      ) : (
        <div className="text-center px-4 text-sm text-white/85 leading-snug">
          {sponsor.nameEn || sponsor.nameAr || sponsor.name}
        </div>
      )}
    </div>
    <div className="min-h-[2.5rem] text-xs text-white leading-snug flex items-center text-center">
      {sponsor.nameEn || sponsor.nameAr || sponsor.name}
    </div>
  </div>
);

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

/*main*/

export default function Sponsors() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isArabic = language === "ar";
  const isClosed = false;

  /* catgory  */

  const platinumGradient =
    "bg-gradient-to-r from-slate-200 via-gray-300 to-slate-200 bg-clip-text text-transparent drop-shadow-[0_0_6px_rgba(200,200,200,0.5)]";

  const categories: { title: string; color: string; sponsors: Sponsor[] }[] = [
    {
      title: t("sponsors.main"),
      color: "text-white",
      sponsors: [
        {
          nameAr: "فانقارد إي سبورتس",
          nameEn: "Vanguard Esports",
          logo: "/vanguard-esports.png",
          logoClassName: "mix-blend-multiply",
        }
      ],
    },
    {
      title: t("sponsors.strategic"),
      color: "text-purple-300",
      sponsors: [
        { nameAr: "سلام", nameEn: "Salam", logo: "/salam.png" },
        { nameAr: "الاتحاد السعودي للرياضات الالكترونيه", nameEn: "Saudi Esports Federation", logo: "/Saudi%20Esports.png" },
        { nameAr: "وزاره الاتصالات", nameEn: "Ministry of Communications", logo: "/Ministry%20of%20communications.png" },
      ],
    },
    {
      title: t("sponsors.diamond"),
      color: platinumGradient,
      sponsors: [
        { nameAr: "GOSI", nameEn: "GOSI", logo: "/gosi.png" },
      ],
    },
    {
      title: t("sponsors.medical"),
      color: "text-emerald-300",
      sponsors: [{ nameAr: "الحبيب", nameEn: "Al Habib", logo: "/Al%20Habib.webp" }],
    },
    {
      title: t("sponsors.education"),
      color: "text-sky-300",
      sponsors: [{ nameAr: "كاكست", nameEn: "KACST", logo: "/KACST.svg" }],
    },
    {
      title: t("sponsors.operational"),
      color: "text-orange-300",
      sponsors: [
        {
          nameAr: "IE club",
          nameEn: "IE Club",
          logo: "/games_logo/ie2Logo-Light.png",
        },
        { nameAr: "ريفلين", nameEn: "Raivelin", logo: "/rivaln.png" },
      ],
    },
    {
      title: t("sponsors.success"),
      color: "text-green-300",
      sponsors: [
        { nameAr: "القادسيه", nameEn: "Al Qadsiah", logo: "/Al%20Qadsiah.png" },
        { nameAr: "Savy", nameEn: "Savy", logo: "/Savy.png" },
        { nameAr: "Fab lab", nameEn: "Fab Lab", logo: "/Fab%20Lab.png" },
        { nameAr: "Manga production", nameEn: "Manga Production", logo: "/manga%20productions.png" },
      ],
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

  return (
    <section id="sponsors" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">

        {/* Main Title */}
        <h2 className="text-3xl md:text-4xl font-bold mb-12">
          {t("sponsors.title")}
        </h2>

        {categories.map((section, idx) => (
          <div key={idx} className="mb-20">

            {/* section divider */}
            <div className="flex items-center gap-4 mb-6">
              <hr className="flex-grow border-gray-600" />

              <span className={`text-lg font-semibold ${section.color}`}>
                {section.title}
              </span>

              <hr className="flex-grow border-gray-600" />
            </div>

            {/* grid */}
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-6">
              {section.sponsors.map((s, i) => {
                const displayName = isArabic
                  ? s.nameAr || s.nameEn || s.name || ""
                  : s.nameEn || s.nameAr || s.name || "";
                const withDisplayName = { ...s, name: displayName };
                return (
                  <SponsorCard
                    key={i}
                    sponsor={withDisplayName}
                  />
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
