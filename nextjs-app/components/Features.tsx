import React from 'react';
import { FaGamepad, FaVideo, FaTrophy, FaUsers, FaLightbulb, FaLandmark, FaChartLine } from 'react-icons/fa';
import { useTranslation } from '../hooks/useLanguage';
import { useSectionAnimation } from '../hooks/useSectionAnimation';
import { useSubsectionAnimation } from '../hooks/useSubsectionAnimation';

// Updated Feature Card Component with individual animations
const FeatureCard = ({ 
  title, 
  description, 
  icon, 
  color, 
  animationType = 'fade-in-up'
}: { 
  title: string; 
  description: string; 
  icon: React.ReactNode; 
  color: string; 
  animationType?: string;
}) => {
  const cardRef = useSubsectionAnimation(animationType);
  
  return (
    <div 
      ref={cardRef}
      className="bg-gradient-to-br from-zinc-800/95 to-zinc-700/95 backdrop-blur-md border border-white/15 rounded-2xl p-6 flex flex-col items-center md:items-start shadow-lg hover:shadow-xl transition-all duration-300 opacity-0"
    >
      <div className={`w-16 h-16 ${color} rounded-full flex items-center justify-center shadow-md shadow-black/20`}>
        {icon}
      </div>
      <div className="w-full">
        <div className="stats-card-container text-center md:text-right">
          <h3 className="text-2xl font-cairo font-bold mb-2 text-paradise">{title}</h3>
          <div className="stats-card-underline"></div>
        </div>
        <p className="text-gray-300 text-center md:text-right font-cairo mt-3">{description}</p>
      </div>
    </div>
  );
};

export default function Features() {
  const { t } = useTranslation();
  const sectionRef = useSectionAnimation();
  const titleRef = useSubsectionAnimation('fade-in-scale');
  
  const features = [
    {
      title: t('features.gameDev.title'),
      description: t('features.gameDev.description'),
      icon: <FaGamepad size={28} className="text-game-dev" />,
      color: "bg-game-dev/20",
      id: "game-dev",
      animationType: "slide-in-left"
    },
    {      
      title: t('features.esports.title'),
      description: t('features.esports.description'),
      icon: <FaTrophy size={28} className="text-content-blue" />,
      color: "bg-content-blue/20",
      id: "esports",
      animationType: "bounce-in"
    },
    {
      title: t('features.contentCreation.title'),
      description: t('features.contentCreation.description'),
      icon: <FaVideo size={28} className="text-paradise" />,
      color: "bg-paradise/20",
      id: "content",
      animationType: "slide-in-right"
    },
    {
      title: t('features.research.title'),
      description: t('features.research.description'),
      icon: <FaLightbulb size={28} className="text-game-dev" />,
      color: "bg-game-dev/20",
      id: "research",
      animationType: "rotate-in"
    },
    {
      title: t('features.heritage.title'),
      description: t('features.heritage.description'),
      icon: <FaLandmark size={28} className="text-content-blue" />,
      color: "bg-content-blue/20",
      id: "heritage",
      animationType: "fade-in-scale"
    },
    {
      title: t('features.entrepreneurship.title'),
      description: t('features.entrepreneurship.description'),
      icon: <FaChartLine size={28} className="text-paradise" />,
      color: "bg-paradise/20",
      id: "entrepreneurship",
      animationType: "slide-in-left"
    }
  ];

  return (
    <section ref={sectionRef} id="game-dev" className="py-24 bg-gradient-to-b from-dark-bg to-dark-bg/90 relative mb-20 section-hidden">
      <div className="pt-16 mt-[-4rem] invisible"></div>
      <div id="content" className="pt-16 mt-[-4rem] invisible"></div>
      <div className="container mx-auto px-4">
        <div 
          ref={titleRef}
          className="text-center mb-16 opacity-0"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-paradise mb-4 font-cairo">
            {t('features.title')}
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto font-cairo">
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
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}