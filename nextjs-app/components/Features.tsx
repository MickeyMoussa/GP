'use client';

import React from 'react';
import { FaGamepad, FaVideo, FaTrophy, FaUsers, FaLightbulb, FaLandmark, FaChartLine } from 'react-icons/fa';
import { useTranslation } from '../hooks/useLanguage';
import { useSectionAnimation } from '../hooks/useSectionAnimation';
import { useSubsectionAnimation } from '../hooks/useSubsectionAnimation';

// Updated Feature Card Component with NEW colors and fonts
const FeatureCard = ({ 
  title, 
  description, 
  icon, 
  color,
  titleColor,
  animationType = 'fade-in-up'
}: { 
  title: string; 
  description: string; 
  icon: React.ReactNode; 
  color: string; 
  titleColor?: string;
  animationType?: string;
}) => {
  const { language } = useTranslation();
  const cardRef = useSubsectionAnimation(animationType);
  
  return (
    <div 
      ref={cardRef}
      className="bg-gray-900/50 backdrop-blur-sm border border-primary-pink/20 rounded-2xl p-6 flex flex-col items-center md:items-start shadow-lg hover:shadow-xl hover:border-primary-pink/40 transition-all duration-300 opacity-0 group"
    >
      <div className={`w-16 h-16 ${color} rounded-full flex items-center justify-center shadow-md shadow-black/20 group-hover:scale-110 transition-transform duration-300`}>
        {icon}
      </div>
      <div className="w-full">
        <div className="stats-card-container text-center md:text-right">
            <h3 className={`text-2xl font-bold mb-2 px-4 py-2 leading-tight ${
            language === 'ar' ? 'font-mokhtar' : 'font-sinter'
            }`} style={{ color: titleColor || '#cb01b6' }}>{title}</h3>
          <div className="stats-card-underline"></div>
        </div>
        <p className={`text-gray-300 text-center md:text-right mt-3 group-hover:text-primary-pink transition-colors duration-300 ${
          language === 'ar' ? 'font-mokhtar' : 'font-sinter'
        }`}>{description}</p>
      </div>
    </div>
  );
};

export default function Features() {
  const { t, language } = useTranslation();
  const sectionRef = useSectionAnimation();
  const titleRef = useSubsectionAnimation('fade-in-scale');
  
  const features = [
    {
      title: t('features.gameDev.title'),
      description: t('features.gameDev.description'),
      icon: <FaGamepad size={28} className="text-[#cefe1c]" />,
      color: "bg-gamedev-blue/20 border-gamedev-blue/30",
      titleColor: "#4f9eff",
      id: "game-dev",
      animationType: "slide-in-left"
    },
    {      
      title: t('features.esports.title'),
      description: t('features.esports.description'),
      icon: <FaTrophy size={28} className="text-[#d3fc72]" />,
      color: "bg-esports-purple/20 border-esports-purple/30",
      titleColor: "#9945ff",
      id: "esports",
      animationType: "bounce-in"
    },
    {
      title: t('features.contentCreation.title'),
      description: t('features.contentCreation.description'),
      icon: <FaVideo size={28} className="text-[#f0ebe5]" />,
      color: "bg-content-creator-red/20 border-content-creator-red/30",
      titleColor: "#ff4444",
      id: "content",
      animationType: "slide-in-right"
    },
    {
      title: t('features.research.title'),
      description: t('features.research.description'),
      icon: <FaLightbulb size={28} className="text-[#0073ff]" />,
      color: "bg-research-purple/20 border-research-purple/30",
      titleColor: "#b19cd9",
      id: "research",
      animationType: "rotate-in"
    },
    {
      title: t('features.heritage.title'),
      description: t('features.heritage.description'),
      icon: <FaLandmark size={28} className="text-[#f3efdc]" />,
      color: "bg-heritage-tan/20 border-heritage-tan/30",
      titleColor: "#d2b48c",
      id: "heritage",
      animationType: "fade-in-scale"
    },
    {
      title: t('features.entrepreneurship.title'),
      description: t('features.entrepreneurship.description'),
      icon: <FaChartLine size={28} className="text-[#e2ef26]" />,
      color: "bg-entrepreneurship-green/20 border-entrepreneurship-green/30",
      titleColor: "#00b894",
      id: "entrepreneurship",
      animationType: "slide-in-left"
    }
  ];

  return (
    <section ref={sectionRef} id="game-dev" className="py-24 bg-gradient-to-b from-dark-bg via-primary-pink/5 to-dark-bg/90 relative mb-20 section-hidden">
      {/* Background elements with NEW colors */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[20%] left-[10%] w-80 h-80 rounded-full bg-primary-pink/8 blur-[120px] animate-breathe" />
        <div className="absolute bottom-[20%] right-[15%] w-96 h-96 rounded-full bg-accent-green/6 blur-[140px] animate-breathe" style={{ animationDelay: '8s' }} />
        <div className="absolute top-[60%] left-[70%] w-80 h-80 rounded-full bg-secondary-purple/6 blur-[130px] animate-breathe" style={{ animationDelay: '16s' }} />
      </div>
      
      {/* ...existing divider elements... */}
      
      <div className="container mx-auto px-4 relative z-10">
        <div 
          ref={titleRef}
          className="text-center mb-16 opacity-0"
        >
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
                icon={feature.icon}
                color={feature.color}
                animationType={feature.animationType}
                titleColor={feature.titleColor}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
