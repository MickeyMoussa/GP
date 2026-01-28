'use client';

import Image from 'next/image';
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
  const isRTL = language === 'ar';
  const textAlign = 'text-center';
  const labelStyle = isRTL
    ? 'text-sm tracking-normal'
    : 'text-xs uppercase tracking-[0.28em]';
  const hasPlus = suffix.endsWith('+');
  const suffixText = hasPlus ? suffix.slice(0, -1) : suffix;
  
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[linear-gradient(135deg,rgba(236,1,68,0.16),rgba(12,7,14,0.96))] p-6 shadow-[0_26px_80px_-55px_rgba(236,1,68,0.45)] transition-all duration-300 hover:-translate-y-1 hover:border-white/20 sm:p-7">
      <div className={`absolute top-0 ${isRTL ? 'right-0' : 'left-0'} h-full w-1.5 bg-gradient-to-b from-[#ec0144] via-[#cb01b6] to-transparent opacity-70`} />
      <div className="absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100 bg-[radial-gradient(circle_at_18%_18%,rgba(236,1,68,0.28),transparent_60%)]" />
      <div className={`relative z-10 ${textAlign}`}>
        <div className="flex items-baseline justify-center gap-0.5 text-white">
          {prefix ? (
            <span className="text-2xl sm:text-3xl font-semibold text-white/70">{prefix}</span>
          ) : null}
          <span className="text-4xl sm:text-5xl font-bold tracking-tight tabular-nums">
            {number}
          </span>
          {suffixText ? (
            <span className="text-2xl sm:text-3xl font-semibold text-white/70">{suffixText}</span>
          ) : null}
          {hasPlus ? (
            <Image
              src="/plus.svg"
              alt="+"
              width={24}
              height={24}
              className="h-5 w-5 self-center sm:h-6 sm:w-6"
            />
          ) : null}
        </div>
        <p
          className={`mt-3 text-white/60 ${labelStyle} ${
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
    <section className="relative overflow-hidden bg-transparent py-20 sm:py-24">
      
      <div className="container mx-auto px-4 relative z-10 max-w-7xl">
        <div className="text-center mb-14">
          <h2 className={`text-4xl md:text-5xl font-bold text-white leading-tight mb-4 ${
            language === 'ar' ? 'font-mokhtar' : 'font-sinter'
          }`}>
            {t('stats.title')}
          </h2>
          <p className={`text-lg text-white/70 max-w-2xl mx-auto ${
            language === 'ar' ? 'font-mokhtar' : 'font-sinter'
          }`}>
            {t('stats.subtitle')}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
