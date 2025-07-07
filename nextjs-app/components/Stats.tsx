'use client';

import React, { useEffect, useState, useRef } from 'react';
import { useTranslation } from '../hooks/useLanguage';
import { useSectionAnimation } from '../hooks/useSectionAnimation';
import { useSubsectionAnimation } from '../hooks/useSubsectionAnimation';

// Animated counter component
const Counter = ({ 
  end, 
  duration = 2, 
  prefix = '', 
  suffix = '', 
  decimals = 0 
}: { 
  end: number; 
  duration?: number; 
  prefix?: string; 
  suffix?: string; 
  decimals?: number;
}) => {
  const [count, setCount] = useState(0);
  const countRef = useRef(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  
  useEffect(() => {
    const startTime = Date.now();
    const tick = () => {
      const progress = Math.min(1, (Date.now() - startTime) / (duration * 1000));
      const nextCount = progress * end;
      countRef.current = nextCount;
      setCount(nextCount);
      
      if (progress < 1) {
        timerRef.current = setTimeout(tick, 16);
      }
    };
    
    timerRef.current = setTimeout(tick, 16);
    
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [end, duration]);
  
  return (
    <span>
      {prefix}
      {count.toFixed(decimals)}
      {suffix}
    </span>
  );
};

// Client component for the number display with animation
const StatNumber = ({
  number,
  prefix = '',
  suffix = '',
}: {
  number: number;
  prefix?: string;
  suffix?: string;
}) => {
  const [isClient, setIsClient] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
  }, []);
  
  return (
    <div className="text-4xl md:text-5xl font-bold text-paradise mb-3">
      {isClient ? (
        <Counter end={number} prefix={prefix} suffix={suffix} />
      ) : (
        <span>
          {prefix}
          {number.toFixed(number % 1 !== 0 ? 1 : 0)}
          {suffix}
        </span>
      )}
    </div>
  );
};

// Updated Stat Card component with individual animations
const StatCard = ({
  number,
  label,
  icon,
  animationType = 'fade-in-up',
  prefix = '',
  suffix = ''
}: {
  number: number;
  label: string;
  icon?: React.ReactNode;
  animationType?: string;
  prefix?: string;
  suffix?: string;
}) => {
  const cardRef = useSubsectionAnimation(animationType);
  
  return (
    <div
      ref={cardRef}
      className="bg-gradient-to-br from-zinc-800/95 to-zinc-700/95 backdrop-blur-md border border-white/15 rounded-2xl p-8 flex flex-col items-center text-center shadow-lg hover:shadow-xl transition-all duration-300 opacity-0"
    >
      {icon && <div className="mb-4 flex justify-center">{icon}</div>}
      <div className="relative stats-card-container">
        <StatNumber number={number} prefix={prefix} suffix={suffix} />
        <div className="stats-card-underline"></div>
      </div>
      <p className="text-gray-300 font-cairo mt-2">{label}</p>
    </div>
  );
};

export default function Stats() {
  const { t } = useTranslation();
  const sectionRef = useSectionAnimation();
  const titleRef = useSubsectionAnimation('fade-in-scale');
  
  return (
    <section ref={sectionRef} className="py-24 bg-gradient-to-b from-dark-bg to-dark-bg/95 section-hidden">
      <div className="container mx-auto px-4">
        <div 
          ref={titleRef}
          className="text-center mb-16 opacity-0"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 font-cairo">
            {t('stats.title')}
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto font-cairo">
            {t('stats.subtitle')}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <StatCard 
            number={3000} 
            suffix="+" 
            label={t('stats.visitors')} 
            animationType="slide-in-left"
          />
          <StatCard 
            number={2500} 
            suffix="+" 
            label={t('stats.registrations')} 
            animationType="bounce-in"
          />
          <StatCard 
            number={5.2} 
            suffix="M+" 
            label={t('stats.socialViews')} 
            animationType="rotate-in"
          />
          <StatCard 
            number={20000} 
            suffix="+" 
            label={t('stats.websiteVisitors')} 
            animationType="slide-in-right"
          />
        </div>
      </div>
    </section>
  );
}