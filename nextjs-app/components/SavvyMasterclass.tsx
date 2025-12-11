'use client';

import { useTranslation } from '../hooks/useLanguage';
import { ExternalLink } from 'lucide-react';

export default function SavvyMasterclass() {
  const { language } = useTranslation();
  const isRTL = language === 'ar';

  const content = {
    ar: {
      title: 'Savvy Masterclass',
      description: 'متحدث حصري في جامعة الملك فهد للبترول والمعادن.',
      cta: 'سجل الآن',
    },
    en: {
      title: 'Savvy Masterclass',
      description: 'An exclusive speaker at KFUPM.',
      cta: 'Register Now',
    },
  };

  const t = content[language as 'ar' | 'en'];

  return (
    <div className="container mx-auto px-4">
      <div
        className="max-w-4xl mx-auto bg-gray-900/50 backdrop-blur-sm border border-primary-pink/20 rounded-2xl p-8 shadow-lg hover:shadow-xl hover:border-primary-pink/40 transition-all duration-300 group"
      >
        <div className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 ${isRTL ? 'sm:flex-row-reverse' : ''}`}>
          {/* Content */}
          <div className={`w-full sm:flex-1 ${isRTL ? 'text-right' : 'text-left'}`}>
            <h3 
              className={`text-2xl sm:text-3xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-[#cb01b6] to-[#ec0144] leading-tight ${isRTL ? 'font-mokhtar' : 'font-sinter'}`}
            >
              {t.title}
            </h3>
            <p className={`text-gray-300 group-hover:text-white leading-relaxed text-base md:text-lg transition-colors duration-300 ${isRTL ? 'font-mokhtar' : 'font-sinter'}`}>
              {t.description}
            </p>
          </div>

          {/* CTA Button */}
          <a
            href="https://savvyacademy.sa/savvy-masterclass/"
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white text-base whitespace-nowrap hover:scale-105 transition-transform duration-300 ${isRTL ? 'flex-row-reverse font-mokhtar' : 'font-sinter'}`}
            style={{
              background: 'linear-gradient(90deg, #ec0144 0%, #cb01b6 100%)',
            }}
          >
            {t.cta}
            <ExternalLink className="w-5 h-5" />
          </a>
        </div>
      </div>
    </div>
  );
}
