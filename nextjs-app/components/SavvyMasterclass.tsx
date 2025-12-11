'use client';

import { motion } from 'framer-motion';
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
    <div className="w-full max-w-4xl mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className={`flex flex-col sm:flex-row items-center gap-4 sm:gap-6 bg-black/40 border border-white/10 rounded-2xl p-5 sm:p-6 ${isRTL ? 'sm:flex-row-reverse' : ''}`}
      >
        {/* Content */}
        <div className={`flex-1 ${isRTL ? 'text-right' : 'text-left'}`}>
          <h3 
            className={`text-xl sm:text-2xl font-bold mb-2 text-white ${isRTL ? 'font-mokhtar' : 'font-sinter'}`}
          >
            {t.title}
          </h3>
          <p className={`text-gray-400 text-sm sm:text-base leading-relaxed ${isRTL ? 'font-mokhtar' : 'font-sinter'}`}>
            {t.description}
          </p>
        </div>

        {/* CTA Button */}
        <motion.a
          href="https://savvyacademy.sa/savvy-masterclass/"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className={`inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white text-sm sm:text-base whitespace-nowrap ${isRTL ? 'flex-row-reverse font-mokhtar' : 'font-sinter'}`}
          style={{
            background: 'linear-gradient(90deg, #ec0144 0%, #cb01b6 100%)',
          }}
        >
          {t.cta}
          <ExternalLink className="w-4 h-4" />
        </motion.a>
      </motion.div>
    </div>
  );
}
