'use client';

import React from 'react';
import { useTranslation } from '../hooks/useLanguage';

// Stat card component
const StatCard = ({
  number,
  label,
  prefix = '',
  suffix = ''
}: {
  number: number;
  label: string;
  prefix?: string;
  suffix?: string;
}) => {
  const { language } = useTranslation();
  
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#25101b]/96 via-[#170b13]/98 to-[#0d070c]/98 p-8 text-center shadow-[0_30px_90px_-50px_rgba(236,1,68,0.28)] transition-all duration-300 hover:border-white/20">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ec0144]/70 via-[#cb01b6]/60 to-transparent" />
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_20%_20%,rgba(236,1,68,0.18),transparent_55%)]" />
      <div className="relative z-10">
        <div className="stats-card-container">
          <div className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#cb01b6] to-[#ec0144] leading-tight mb-4">
            {prefix}
            {number}
            {suffix}
          </div>
          <div className="stats-card-underline"></div>
        </div>
        <p
          className={`text-gray-300 mt-2 transition-colors duration-300 ${
            language === 'ar' ? 'font-mokhtar' : 'font-sinter'
          }`}
        >
          {label}
        </p>
      </div>
    </div>
  );
};

export default function Stats() {
  const { t, language } = useTranslation();
  
  return (
    <section className="py-24 bg-gradient-to-b from-dark-bg via-primary-pink/5 to-dark-bg/95 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-dark-bg via-primary-pink/5 to-dark-bg">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-pink/10 via-primary-pink/5 to-transparent"></div>
        <div className="absolute inset-0 opacity-8 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-accent-green/5 via-transparent to-transparent"></div>
        <div className="absolute inset-0 opacity-8 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-accent-cyan/5 via-transparent to-transparent"></div>
        <div className="absolute top-[30%] left-[20%] w-80 h-80 rounded-full bg-primary-pink/8 blur-[120px]" />
        <div className="absolute bottom-[10%] right-[10%] w-80 h-80 rounded-full bg-secondary-purple/6 blur-[120px]" />
        <div className="absolute top-[60%] right-[25%] w-96 h-96 rounded-full bg-accent-cyan/5 blur-[150px]" />
      </div>
      
      <div className="container mx-auto px-4 relative z-10 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#cb01b6] to-[#ec0144] leading-tight mb-4 ${
            language === 'ar' ? 'font-mokhtar' : 'font-sinter'
          }`}>
            {t('stats.title')}
          </h2>
          <p className={`text-xl text-gray-300 max-w-2xl mx-auto ${
            language === 'ar' ? 'font-mokhtar' : 'font-sinter'
          }`}>
            {t('stats.subtitle')}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <StatCard 
            number={3000} 
            suffix="+" 
            label={t('stats.visitors')} 
          />
          <StatCard 
            number={2500} 
            suffix="+" 
            label={t('stats.registrations')} 
          />
          <StatCard 
            number={5.2} 
            suffix="M+" 
            label={t('stats.socialViews')} 
          />
          <StatCard 
            number={20000} 
            suffix="+" 
            label={t('stats.websiteVisitors')} 
          />
        </div>
      </div>
    </section>
  );
}
