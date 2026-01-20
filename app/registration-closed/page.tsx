'use client';

import { motion } from '@/components/CssMotion';
import MinimalNavBar from '../../components/MinimalNavBar';
import { LanguageProvider, useTranslation } from '../../hooks/useLanguage';
import BackgroundParticlesClient from '@/components/BackgroundParticlesClient';

function RegistrationClosedContent() {
  const { language } = useTranslation();

  return (
    <div className="min-h-screen bg-main-gradient bg-subtle-glow relative">
      <MinimalNavBar />
      <BackgroundParticlesClient />
      
      <div className="container mx-auto px-4 py-16 pt-24 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="title-underline-container">
            <h1 className={`text-4xl md:text-6xl font-bold text-white mb-4 mt-6 p-4 leading-[1.4] ${
              language === 'ar' ? 'font-mokhtar' : 'font-sinter'
            }`}>
              {language === 'ar' ? 'انتهت فترة التسجيل' : 'Registration Closed'}
            </h1>
            <div className="title-underline"></div>
          </div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-12 border border-red-500/20 hover:border-red-500/40 transition-all duration-300 text-center"
          >
            {/* Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4, type: "spring", stiffness: 200 }}
              className="mb-8"
            >
              <div className="w-24 h-24 mx-auto bg-red-500/20 rounded-full flex items-center justify-center">
                <svg className="w-12 h-12 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
            </motion.div>

            {/* Main Message */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <h2 className={`text-3xl font-bold text-white mb-6 ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}>
                {language === 'ar' ? 'عذراً، انتهت فترة التسجيل!' : 'Sorry, Registration Period Has Ended!'}
              </h2>

              <p className={`text-xl text-gray-300 mb-8 leading-relaxed ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`} dir={language === 'ar' ? 'rtl' : 'ltr'}>
                {language === 'ar' ? 
                  'لقد انتهت فترة التسجيل في قيمنق+. نشكرك على اهتمامك بالانضمام إلى أكبر حدث ألعاب في المملكة.' :
                  'The registration period for Gaming+ has ended. Thank you for your interest in joining the Kingdom\'s biggest gaming event.'
                }
              </p>

              <div className={`bg-gray-800/50 rounded-xl p-6 mb-8 ${
                language === 'ar' ? 'text-right' : 'text-left'
              }`}>
                <p className={`text-lg text-gray-200 mb-4 ${
                  language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                }`} dir={language === 'ar' ? 'rtl' : 'ltr'}>
                  {language === 'ar' ? 
                    'لا تفوت الفرصة في المرة القادمة! تابعنا على وسائل التواصل الاجتماعي لتكون أول من يعلم بفتح التسجيل مرة أخرى.' :
                    'Don\'t miss the opportunity next time! Follow us on social media to be the first to know when registration opens again.'
                  }
                </p>
              </div>

              {/* Social Media Links or Contact Info */}
              <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => window.location.href = '/'}
                  className={`px-8 py-4 gaming-gradient text-white font-bold text-lg rounded-lg transition-all duration-300 hover:shadow-lg ${
                    language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                  }`}
                >
                  {language === 'ar' ? 'العودة للصفحة الرئيسية' : 'Back to Home'}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default function RegistrationClosedPage() {
  return (
    <LanguageProvider>
      <RegistrationClosedContent />
    </LanguageProvider>
  );
}
