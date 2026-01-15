'use client';

import { useTranslation } from '../hooks/useLanguage';

export default function CTA() {
  const { t, language } = useTranslation();
  
  return(
    <section id="register" className="py-24 relative overflow-hidden bg-gradient-to-b from-dark-bg via-primary-pink/5 to-dark-bg/95">
      {/* Background elements with NEW colors */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[20%] left-[10%] w-80 h-80 rounded-full bg-primary-pink/8 blur-[120px]" />
        <div className="absolute bottom-[20%] right-[15%] w-96 h-96 rounded-full bg-accent-green/6 blur-[140px]" />
        <div className="absolute top-[60%] left-[70%] w-80 h-80 rounded-full bg-secondary-purple/6 blur-[130px]" />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-[#2b1322]/96 via-[#180b15]/98 to-[#0f070d]/98 p-12 text-center shadow-[0_38px_90px_-50px_rgba(236,1,68,0.35)]">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ec0144]/70 via-[#cb01b6]/60 to-transparent" />
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_20%_18%,rgba(236,1,68,0.22),transparent_55%)]" />
            <div className="relative z-10">
              <div className="stats-card-container">
                <h2
                  className={`text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-[#cb01b6] to-[#ec0144] leading-[1.9] ${
                    language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                  }`}
                >
                  {t('cta.title')}
                </h2>
                <div className="stats-card-underline"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
