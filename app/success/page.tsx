'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import MinimalNavBar from '../../components/MinimalNavBar';
import { LanguageProvider, useTranslation } from '../../hooks/useLanguage';
import BackgroundParticlesClient from '@/components/BackgroundParticlesClient';

function SuccessPageContent() {
  const { language } = useTranslation();
  const [showConfetti, setShowConfetti] = useState(false);
  const [confettiPieces, setConfettiPieces] = useState<
    Array<{ left: number; color: string; rotate: number; duration: number; delay: number }>
  >([]);
  const [viewportHeight, setViewportHeight] = useState(0);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;
    const frame = requestAnimationFrame(() => {
      // Trigger confetti animation on page load
      setShowConfetti(true);
      setViewportHeight(window.innerHeight + 10);
      setConfettiPieces(
        Array.from({ length: 50 }, (_, i) => ({
          left: Math.random() * 100,
          color: i % 3 === 0 ? '#ec0144' : i % 3 === 1 ? '#00d4ff' : '#00ff88',
          rotate: 360 * Math.random(),
          duration: 2 + Math.random() * 2,
          delay: Math.random() * 0.5,
        }))
      );
      timer = setTimeout(() => setShowConfetti(false), 3000);
    });
    return () => {
      cancelAnimationFrame(frame);
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-main-gradient bg-subtle-glow relative overflow-hidden">
      <MinimalNavBar />
      <BackgroundParticlesClient />
      
      {/* Confetti Animation */}
      {showConfetti && (
        <div className="fixed inset-0 z-20 pointer-events-none">
          {confettiPieces.map((piece, i) => (
            <motion.div
              key={i}
              className="absolute w-3 h-3 bg-primary-pink rounded-full"
              style={{
                left: `${piece.left}%`,
                backgroundColor: piece.color,
              }}
              initial={{ y: -10, opacity: 1, scale: 0 }}
              animate={{ 
                y: viewportHeight, 
                opacity: 0, 
                scale: 1,
                rotate: piece.rotate
              }}
              transition={{ 
                duration: piece.duration,
                delay: piece.delay,
                ease: "easeOut"
              }}
            />
          ))}
        </div>
      )}
      
      <div className="container mx-auto px-4 py-16 pt-32 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-4xl mx-auto"
        >
          {/* Success Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2, type: "spring", bounce: 0.5 }}
            className="mb-8"
          >
            <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center shadow-2xl">
              <motion.svg 
                className="w-12 h-12 text-white"
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <motion.path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={3} 
                  d="M5 13l4 4L19 7" 
                />
              </motion.svg>
            </div>
          </motion.div>

          {/* Main Success Message */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mb-12"
          >
            <h1 className={`text-4xl md:text-6xl font-bold text-white mb-6 leading-relaxed ${
              language === 'ar' ? 'font-mokhtar' : 'font-sinter'
            }`}>
              {language === 'ar' 
                ? 'يعطيك العافية يا اسطورة على تقديمك' 
                : 'Amazing! Thank you for your application'}
            </h1>
            
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "200px" }}
              transition={{ duration: 0.8, delay: 1 }}
              className="h-1 bg-gradient-to-r from-primary-pink to-accent-cyan mx-auto rounded-full mb-8"
            />
            
            <p className={`text-xl md:text-2xl text-gray-300 leading-relaxed ${
              language === 'ar' ? 'font-mokhtar' : 'font-sinter'
            }`}>
              {language === 'ar' 
                ? 'تم استلام طلب التسجيل بنجاح!' 
                : 'Your registration has been successfully received!'}
            </p>
          </motion.div>

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-primary-pink/20 mb-8"
          >
            <div className={`text-gray-300 text-lg leading-relaxed space-y-4 ${
              language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
            }`} dir={language === 'ar' ? 'rtl' : 'ltr'}>
              {language === 'ar' ? (
                <>
                  <p>
                    🎮 سيتم مراجعة طلبك من قبل فريق قيمنق+ وسنتواصل معك قريباً
                  </p>
                  <p>
                    📧 تأكد من فحص بريدك الإلكتروني بانتظام للحصول على التحديثات
                  </p>
                  <p>
                    🌟 نحن متحمسون لإمكانية انضمامك إلى فريق قيمنق+
                  </p>
                </>
              ) : (
                <>
                  <p>
                    🎮 Your application will be reviewed by the Gaming+ team and we&apos;ll contact you soon
                  </p>
                  <p>
                    📧 Make sure to check your email regularly for updates
                  </p>
                  <p>
                    🌟 We&apos;re excited about the possibility of you joining the Gaming+ team
                  </p>
                </>
              )}
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(236, 1, 68, 0.3)" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.href = '/'}
              className={`px-8 py-4 gaming-gradient text-white font-bold text-lg rounded-lg transition-all duration-300 ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}
            >
              {language === 'ar' ? 'العودة للصفحة الرئيسية' : 'Back to Home'}
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.href = '/Register'}
              className={`px-8 py-4 bg-gray-700/70 hover:bg-gray-600/70 text-white font-bold text-lg rounded-lg transition-all duration-300 border border-gray-600 ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}
            >
              {language === 'ar' ? 'تسجيل طلب آخر' : 'Submit Another Application'}
            </motion.button>
          </motion.div>

          {/* Gaming+ Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="mt-16"
          >
            <Image
              src="/gaming-plus-kfupm-logo.png"
              alt="Gaming+ Logo"
              width={256}
              height={64}
              className="h-16 w-auto mx-auto opacity-80 hover:opacity-100 transition-opacity duration-300"
            />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <LanguageProvider>
      <SuccessPageContent />
    </LanguageProvider>
  );
}
