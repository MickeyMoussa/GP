'use client';

import { useTranslation } from '../hooks/useLanguage';
import { useSectionAnimation } from '../hooks/useSectionAnimation';

export default function CTA() {
  const { t } = useTranslation();
  const sectionRef = useSectionAnimation();
  const {  language } = useTranslation();
  
  return(
    <section ref={sectionRef} id="register" className="py-24 relative overflow-hidden section-hidden bg-gradient-to-b from-dark-bg via-primary-pink/5 to-dark-bg/95">
      {/* Background elements with NEW colors */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[20%] left-[10%] w-80 h-80 rounded-full bg-primary-pink/8 blur-[120px] animate-breathe" />
        <div className="absolute bottom-[20%] right-[15%] w-96 h-96 rounded-full bg-accent-green/6 blur-[140px] animate-breathe" style={{ animationDelay: '8s' }} />
        <div className="absolute top-[60%] left-[70%] w-80 h-80 rounded-full bg-secondary-purple/6 blur-[130px] animate-breathe" style={{ animationDelay: '16s' }} />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div 
          className="max-w-4xl mx-auto text-center opacity-0 animate-fade-in-up bg-gray-900/50 backdrop-blur-sm border border-primary-pink/20 rounded-2xl p-12 shadow-lg hover:shadow-xl hover:border-primary-pink/40 transition-all duration-300 group"
          style={{ 
            animationDelay: '0.2s', 
            animationFillMode: 'forwards'
          }}
        >
          <div className="stats-card-container">
            <h2 className={`text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-[#cb01b6] to-[#ec0144] leading-[1.9] ${
            language === 'ar' ? 'font-mokhtar' : 'font-sinter'
          }`} >
              {t('cta.title')}
            </h2>
            <div className="stats-card-underline"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
