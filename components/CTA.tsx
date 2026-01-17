'use client';

import { useTranslation } from '../hooks/useLanguage';

export default function CTA() {
  const { t, language } = useTranslation();
  
  return(
    <section id="register" className="relative overflow-hidden bg-gradient-to-b from-dark-bg via-primary-pink/5 to-dark-bg/95 py-20 sm:py-24">
      {/* Background elements with NEW colors */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[20%] left-[10%] w-80 h-80 rounded-full bg-primary-pink/8 blur-[120px]" />
        <div className="absolute bottom-[20%] right-[15%] w-96 h-96 rounded-full bg-accent-green/6 blur-[140px]" />
        <div className="absolute top-[60%] left-[70%] w-80 h-80 rounded-full bg-secondary-purple/6 blur-[130px]" />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[linear-gradient(135deg,rgba(236,1,68,0.18),rgba(12,7,14,0.96))] p-10 text-center shadow-[0_30px_90px_-55px_rgba(236,1,68,0.45)] sm:p-12">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ec0144]/70 via-[#cb01b6]/60 to-transparent" />
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_20%_18%,rgba(236,1,68,0.28),transparent_60%)]" />
            <div className="absolute -top-24 -right-24 h-48 w-48 rounded-full bg-[#ec0144]/20 blur-3xl" />
            <div className="absolute -bottom-24 -left-24 h-48 w-48 rounded-full bg-[#cb01b6]/20 blur-3xl" />
            <div className="relative z-10">
              <h2
                className={`text-3xl md:text-4xl font-bold text-white leading-[1.6] ${
                  language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                }`}
              >
                {t('cta.title')}
              </h2>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
