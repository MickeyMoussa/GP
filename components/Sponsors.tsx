'use client';

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useTranslation } from "../hooks/useLanguage";

/* Types */

interface Sponsor {
  name: string;
  logo?: string;
  about?: string;
  vision?: string;
  aboutImg?: string;
  visionImg?: string;
}

interface SponsorCardProps {
  sponsor: Sponsor;
  onClick: () => void;
}

interface SponsorModalProps {
  sponsor: Sponsor;
  onClose: () => void;
}

/* Sponsor card */

const SponsorCard: React.FC<SponsorCardProps> = ({ sponsor, onClick }) => (
  <motion.button
    onClick={onClick}
    className="bg-white/5 border border-white/10 rounded-2xl w-full aspect-square flex items-center justify-center hover:border-red-500 transition-all"
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.3 }}
    viewport={{ once: true }}
  >
    {sponsor.logo ? (
      <Image
        src={sponsor.logo}
        alt={sponsor.name}
        width={120}
        height={120}
        className="opacity-80 object-contain"
      />
    ) : (
      <div className="text-center px-4 text-sm text-gray-200 leading-snug">
        {sponsor.name}
      </div>
    )}
  </motion.button>
);

/* popup */

const SponsorModal: React.FC<SponsorModalProps> = ({ sponsor, onClose }) => (
  <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-[200] flex items-center justify-center px-4 py-6">
    <motion.div
      className="bg-white rounded-3xl w-full max-w-3xl md:max-w-4xl p-6 md:p-10 relative shadow-2xl max-h-[85vh] overflow-y-auto"
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.25 }}
    >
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
    </motion.div>
  </div>
);

/*main*/

export default function Sponsors() {
  const [selected, setSelected] = useState<Sponsor | null>(null);
  const { t } = useTranslation();

  /* catgory  */

  // Metallic gradient colors
  const goldGradient =
    "bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-300 bg-clip-text text-transparent drop-shadow-[0_0_6px_rgba(255,215,0,0.5)]";

  const platinumGradient =
    "bg-gradient-to-r from-slate-200 via-gray-300 to-slate-200 bg-clip-text text-transparent drop-shadow-[0_0_6px_rgba(200,200,200,0.5)]";

  const silverGradient =
    "bg-gradient-to-r from-gray-300 via-gray-400 to-gray-300 bg-clip-text text-transparent drop-shadow-[0_0_6px_rgba(180,180,180,0.4)]";

  const categories: { title: string; color: string; sponsors: Sponsor[] }[] = [
    {
      title: t("sponsors.main"),
      color: "text-white",
      sponsors: [
        {
          name: "Just An example",
          about: "bla bla bla",
          vision: "bla bla bla"
        }
      ],
    },
    {
      title: t("sponsors.strategic"),
      color: "text-purple-300",
      sponsors: [
        { name: "Strategic Sponsor", about: "bla bla bla", vision: "bla bla bla" }
      ],
    },
    {
      title: t("sponsors.platinum"),
      color: platinumGradient,
      sponsors: [{ name: "Platinum Sponsor", about: "bla bla bla", vision: "bla bla bla" }],
    },
    {
      title: t("sponsors.gold"),
      color: goldGradient,
      sponsors: [{ name: "Gold 1" }, { name: "Gold 2" }, { name: "Gold 3" }],
    },
    {
      title: t("sponsors.silver"),
      color: silverGradient,
      sponsors: [{ name: "Silver 1" }, { name: "Silver 2" }, { name: "Silver 3" }],
    },
    {
      title: t("sponsors.success"),
      color: "text-green-300",
      sponsors: [{ name: "Partner 1" }, { name: "Partner 2" }, { name: "Partner 3" }],
    },
  ];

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
              {section.sponsors.map((s, i) => (
                <SponsorCard
                  key={i}
                  sponsor={s}
                  onClick={() => setSelected(s)}
                />
              ))}
            </div>
          </div>
        ))}

        {selected && (
          <SponsorModal sponsor={selected} onClose={() => setSelected(null)} />
        )}

      </div>
    </section>
  );
}
