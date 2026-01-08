'use client';

import React, { useEffect, useState } from 'react';
import { useTranslation } from '../hooks/useLanguage';
import { useSectionAnimation } from '../hooks/useSectionAnimation';
import { useSubsectionAnimation } from '../hooks/useSubsectionAnimation';

// Counter component with proper animation timing
const Counter = ({ 
  end, 
  prefix = '', 
  suffix = '', 
  decimals = 0,
  isVisible = false
}: { 
  end: number; 
  prefix?: string; 
  suffix?: string; 
  decimals?: number;
  isVisible?: boolean;
}) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  
  useEffect(() => {
    if (!isVisible || hasAnimated) return;
    
    setHasAnimated(true);
    let current = 0;
    const duration = 2000; // 2 seconds
    const startTime = Date.now();
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      current = easeOutQuart * end;
      
      setCount(current);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(end); // Ensure we end with exact value
      }
    };
    
    requestAnimationFrame(animate);
  }, [isVisible, end, hasAnimated]);
  
  return (
    <span>
      {prefix}
      {count.toFixed(decimals)}
      {suffix}
    </span>
  );
};

// Enhanced stat card with visibility detection
const StatCard = ({
  number,
  label,
  prefix = '',
  suffix = '',
  animationRef
}: {
  number: number;
  label: string;
  prefix?: string;
  suffix?: string;
  animationRef: React.RefObject<HTMLDivElement | null>;
}) => {
  const { language } = useTranslation();
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    const element = animationRef.current;
    if (!element) return;
    
    // Watch for when the animation classes are added (meaning the card is visible)
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
          const target = mutation.target as HTMLElement;
          // Check if animation class has been added and opacity is no longer 0
          if (target.classList.contains('animate-slide-in-left') || 
              target.classList.contains('animate-slide-in-right') || 
              target.classList.contains('animate-bounce-in') || 
              target.classList.contains('animate-fade-in-scale')) {
            setIsVisible(true);
          }
        }
      });
    });
    
    observer.observe(element, { 
      attributes: true, 
      attributeFilter: ['class'] 
    });
    
    // Also use intersection observer as fallback
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Small delay to ensure animation has started
          setTimeout(() => setIsVisible(true), 300);
        }
      },
      { threshold: 0.3 }
    );
    
    intersectionObserver.observe(element);
    
    return () => {
      observer.disconnect();
      intersectionObserver.disconnect();
    };
  }, [animationRef]);
  
  return (
    <div 
      ref={animationRef}
      className="bg-gray-900/50 backdrop-blur-sm border border-primary-pink/20 rounded-2xl p-8 flex flex-col items-center text-center shadow-lg hover:shadow-xl hover:border-primary-pink/40 transition-all duration-300 group opacity-0"
    >
      <div className="stats-card-container">
        <div className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#cb01b6] to-[#ec0144] leading-tight mb-4">
          <Counter 
            end={number} 
            prefix={prefix} 
            suffix={suffix}
            isVisible={isVisible}
          />
        </div>
        <div className="stats-card-underline"></div>
      </div>
      <p className={`text-gray-300 mt-2 group-hover:text-white transition-colors duration-300 ${
        language === 'ar' ? 'font-mokhtar' : 'font-sinter'
      }`}>{label}</p>
    </div>
  );
};

export default function Stats() {
  const { t, language } = useTranslation();
  const sectionRef = useSectionAnimation();
  
  // Individual animation refs for each stat card
  const statsTitleRef = useSubsectionAnimation('fade-in-scale');
  const stat1Ref = useSubsectionAnimation('slide-in-left');
  const stat2Ref = useSubsectionAnimation('slide-in-right');  
  const stat3Ref = useSubsectionAnimation('bounce-in');
  const stat4Ref = useSubsectionAnimation('fade-in-scale');
  
  return (
    <section ref={sectionRef} className="py-24 bg-gradient-to-b from-dark-bg via-primary-pink/5 to-dark-bg/95 relative overflow-hidden section-hidden">
      {/* Background elements matching About component style */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-dark-bg via-primary-pink/5 to-dark-bg">
        <div className="absolute inset-0 opacity-15 animate-pulse-slow bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-pink/10 via-primary-pink/5 to-transparent"></div>
        <div className="absolute inset-0 opacity-8 animate-pulse-slow bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-accent-green/5 via-transparent to-transparent" style={{ animationDelay: '6s' }}></div>
        <div className="absolute inset-0 opacity-8 animate-pulse-slow bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-accent-cyan/5 via-transparent to-transparent" style={{ animationDelay: '12s' }}></div>
        <div className="absolute top-[30%] left-[20%] w-80 h-80 rounded-full bg-primary-pink/8 blur-[120px] animate-breathe" />
        <div className="absolute bottom-[10%] right-[10%] w-80 h-80 rounded-full bg-secondary-purple/6 blur-[120px] animate-breathe" style={{ animationDelay: '8s' }} />
        <div className="absolute top-[60%] right-[25%] w-96 h-96 rounded-full bg-accent-cyan/5 blur-[150px] animate-breathe" style={{ animationDelay: '16s' }} />
      </div>
      
      <div className="container mx-auto px-4 relative z-10 max-w-7xl">
        <div 
          ref={statsTitleRef}
          className="text-center mb-16 opacity-0"
        >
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
            animationRef={stat1Ref}
          />
          <StatCard 
            number={2500} 
            suffix="+" 
            label={t('stats.registrations')} 
            animationRef={stat2Ref}
          />
          <StatCard 
            number={5.2} 
            suffix="M+" 
            label={t('stats.socialViews')} 
            animationRef={stat3Ref}
          />
          <StatCard 
            number={20000} 
            suffix="+" 
            label={t('stats.websiteVisitors')} 
            animationRef={stat4Ref}
          />
        </div>
      </div>
    </section>
  );
}