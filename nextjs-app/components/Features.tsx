'use client';

import React, { memo, useMemo } from 'react';
import Image from 'next/image';
import { useTranslation } from '../hooks/useLanguage';

// Updated Feature Card Component with NEW colors and fonts
const FeatureCard = memo(({ 
  title, 
  description, 
  imageSrc,
  titleColor,
}: { 
  title: string; 
  description: string; 
  imageSrc: string;
  titleColor?: string;
}) => {
  const { language } = useTranslation();
  
  return (
    <div 
      className="relative overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-br from-[#2b1322]/96 via-[#180b15]/98 to-[#0f070d]/98 p-6 shadow-[0_38px_90px_-50px_rgba(236,1,68,0.35)] transition-all duration-300 group focus-within:border-primary-pink/40 hover:shadow-[0_45px_110px_-60px_rgba(236,1,68,0.5)]"
      tabIndex={0}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ff2491]/70 via-[#cb01b6]/60 to-transparent" />
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_80%_20%,rgba(236,1,68,0.22),transparent_55%)]" />
      <div className={`border-b border-white/10 pb-4 text-center relative z-10 ${
        language === 'ar' ? 'font-mokhtar' : 'font-sinter'
      }`}>
        <h3
          className="text-2xl font-bold leading-tight text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]"
          style={{ color: titleColor || '#cb01b6' }}
        >
          {title}
        </h3>
      </div>
      <div className="relative z-10 mt-4 overflow-hidden rounded-2xl border border-white/10 bg-[#160b15]/92 shadow-[0_18px_50px_-35px_rgba(236,1,68,0.32)]">
        <Image
          src={imageSrc}
          alt={title}
          width={720}
          height={540}
          className="h-64 w-full object-cover sm:h-72 md:h-80"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-60 transition-opacity duration-200 group-hover:opacity-95 group-focus-within:opacity-95" />
        <div className={`pointer-events-none absolute inset-x-0 bottom-0 p-5 ${
          language === 'ar' ? 'text-right font-mokhtar' : 'text-left font-sinter'
        }`}>
          <div className="inline-block max-w-[92%] rounded-2xl border border-white/10 bg-[#160b15]/92 px-5 py-4 text-sm text-white/90 opacity-0 shadow-[0_18px_50px_-35px_rgba(236,1,68,0.32)] transition-all duration-200 ease-out translate-y-3 will-change-transform group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0">
            {description}
          </div>
          <span className="sr-only">{description}</span>
        </div>
      </div>
    </div>
  );
});
FeatureCard.displayName = 'FeatureCard';

export default function Features() {
  const { t, language } = useTranslation();
  
  const features = useMemo(() => ([
    {
      title: t('features.gameDev.title'),
      description: t('features.gameDev.description'),
      imageSrc: "/game dev.png",
      titleColor: "#4f9eff",
      id: "game-dev",
    },
    {      
      title: t('features.esports.title'),
      description: t('features.esports.description'),
      imageSrc: "/esports.png",
      titleColor: "#9945ff",
      id: "esports",
    },
    {
      title: t('features.contentCreation.title'),
      description: t('features.contentCreation.description'),
      imageSrc: "/content creater.png",
      titleColor: "#ff4444",
      id: "content",
    },
    {
      title: t('features.research.title'),
      description: t('features.research.description'),
      imageSrc: "/Gemini_Generated_Image_1k7mvj1k7mvj1k7m.png",
      titleColor: "#b19cd9",
      id: "research",
    },
    {
      title: t('features.heritage.title'),
      description: t('features.heritage.description'),
      imageSrc: "/heratig.png",
      titleColor: "#d2b48c",
      id: "heritage",
    },
    {
      title: t('features.entrepreneurship.title'),
      description: t('features.entrepreneurship.description'),
      imageSrc: "/enterpunarship.png",
      titleColor: "#00b894",
      id: "entrepreneurship",
    },
  ]), [t]);

  return (
    <section id="game-dev" className="py-24 bg-gradient-to-b from-dark-bg via-primary-pink/5 to-dark-bg/90 relative mb-20">
      {/* Background elements with NEW colors */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[20%] left-[10%] w-80 h-80 rounded-full bg-primary-pink/8 blur-[120px]" />
        <div className="absolute bottom-[20%] right-[15%] w-96 h-96 rounded-full bg-accent-green/6 blur-[140px]" />
        <div className="absolute top-[60%] left-[70%] w-80 h-80 rounded-full bg-secondary-purple/6 blur-[130px]" />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="title-underline-container">
            <h2 className={` inline-block align-text-bottom text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#cb01b6] to-[#ec0144] leading-[2] mb-4 ${
              language === 'ar' ? 'font-mokhtar' : 'font-sinter'
            }`}>
              {t('features.title')}
            </h2>
            <div className="stats-card-underline"></div>
          </div>
          <p className={`text-xl text-gray-300 max-w-2xl mx-auto mt-6 ${
            language === 'ar' ? 'font-mokhtar' : 'font-sinter'
          }`}>
            {t('features.subtitle')}
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index}>
              <FeatureCard
                title={feature.title}
                description={feature.description}
                imageSrc={feature.imageSrc}
                titleColor={feature.titleColor}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
