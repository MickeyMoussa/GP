"use client";

import Image from 'next/image';
import { useTranslation } from '../hooks/useLanguage';

export default function Hero() {
  const { t, language } = useTranslation();
  
  const sectionRef = useSectionAnimation();
  
  // Simplified, optimized animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.15,
        ease: "easeOut"
      }
    }
  };

  const textVariants: Variants = {
    hidden: { 
      opacity: 0, 
      y: 30
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const imageVariants: Variants = {
    hidden: { opacity: 1, scale: 1 },
    visible: { opacity: 1, scale: 1 }
  };

  return(
    <section id="hero" className="min-h-screen flex flex-col justify-center bg-dark-bg relative overflow-hidden py-8 sm:py-0">
      {/* Simplified background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 z-0">
        <div className="absolute top-[15%] left-[10%] w-32 h-32 sm:w-48 md:w-64 sm:h-48 md:h-64 rounded-full bg-primary-pink blur-[60px] sm:blur-[120px]" />
        <div className="absolute bottom-[20%] right-[15%] w-48 h-48 sm:w-72 md:w-96 sm:h-72 md:h-96 rounded-full bg-accent-cyan blur-[80px] sm:blur-[140px]" />
        <div className="absolute top-[60%] left-[70%] w-40 h-40 sm:w-60 md:w-80 sm:h-60 md:h-80 rounded-full bg-secondary-purple blur-[70px] sm:blur-[130px]" />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div 
          className="grid md:grid-cols-2 gap-8 md:gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Simplified text content */}
          <motion.div 
            className={`${language === 'ar' ? 'text-center md:text-right' : 'text-center md:text-left'} order-2 md:order-1`}
            variants={textVariants}
          >
            <h1 className="text-6xl sm:text-6xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 text-white">
              <div className="title-underline-container">
                <span className={`inline-flex items-baseline whitespace-nowrap leading-tight bg-clip-text text-transparent bg-gradient-to-r from-[#cb01b6] to-[#ec0144] mb-2 sm:mb-3 ${
                  language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                }`}>
                  {t('hero.title')}
                </span>
                <div className="title-underline"></div>
              </div>
              <span className={`block text-xl sm:text-2xl md:text-4xl mt-2 ${'font-sinter'}`}>
                {t('hero.subtitle')}
              </span>
            </h1>
            
            <p className={`text-base sm:text-lg md:text-xl lg:text-2xl mb-6 sm:mb-8 text-gray-300 leading-relaxed px-2 sm:px-0 ${
              language === 'ar' ? 'font-mokhtar' : 'font-sinter'
            }`}>
              {t('hero.description')}
            </p>

            <div className="flex flex-wrap gap-4 justify-center md:justify-start px-2 sm:px-0">
              <a 
                href="#about" 
                className={`group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-primary-pink/30 bg-gradient-to-t from-primary-pink to-secondary-purple px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg text-white backdrop-blur-sm transition-all duration-300 min-w-[200px] justify-center hover:opacity-90 ${
                  language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                }`}
              >
                <span className="flex items-center justify-center gap-2">
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="h-4 w-4 sm:h-5 sm:w-5" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  <span className="relative">{t('hero.discoverMore')}</span>
                </span>
              </a>
            </div>

            <div className="flex justify-center mt-6 sm:mt-8">
              <div 
                className="flex flex-col items-center cursor-pointer" 
                onClick={() => window.scrollTo({top: window.innerHeight, behavior: 'smooth'})}
              >
                <svg 
                  className="w-5 h-5 sm:w-6 sm:h-6" 
                  fill="none" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth="2" 
                  viewBox="0 0 24 24" 
                  stroke="url(#scrollArrowGradient)"
                >
                  <defs>
                    <linearGradient id="scrollArrowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#cb01b6" />
                      <stop offset="100%" stopColor="#ec0144" />
                    </linearGradient>
                  </defs>
                  <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
                </svg>
              </div>
            </div>
          </div>
          </motion.div>
          
          {/* Image */}
          <div className="order-1 md:order-2 flex justify-center">
            <div className="relative w-full max-w-[320px] sm:max-w-[380px] md:max-w-[460px] lg:max-w-[520px] flex items-center justify-center">
          {/* Larger image with simplified animations */}
          <motion.div 
            className="order-1 md:order-2 flex flex-col items-center gap-6 sm:gap-8 -mt-14"
            variants={imageVariants}
          >
            <motion.a
              href="#about"
              aria-label={t('hero.discoverMore')}
              className="group flex flex-col items-center gap-6 sm:gap-8 cursor-pointer"
              animate={{ y: [0, -15, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <motion.div 
                className="order-2 sm:order-1 relative -mt-25 sm:mt-0 sm:top-110 flex flex-wrap gap-4 justify-center px-2 sm:px-0"
              >
                <motion.div 
                  className={`relative inline-block text-white/80 text-center transition-colors duration-200 group-hover:text-white ${
                    language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                  }`}
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="relative inline-block pb-10">
                  <span
                    className={`block text-base sm:text-lg font-semibold ${
                      language === 'ar' ? 'tracking-normal' : 'tracking-[0.2em] uppercase'
                    }`}
                  >
                    {t('hero.discoverMore')}
                  </span>
                  <span className="absolute left-0 right-0 bottom-5 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent transition-colors duration-300 group-hover:via-primary-pink/60" />
                  <span className="absolute left-1/2 bottom-1 h-6 w-px -translate-x-1/2 bg-primary-pink/70 transition-colors duration-300 group-hover:bg-primary-pink" />
                  <motion.svg 
                    className="absolute left-1/2 bottom-[-6px] h-5 w-5 sm:h-6 sm:w-6 -translate-x-1/2 text-[#ff00b9]"
                    fill="none" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth="2" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                    animate={{ y: [0, 6, 0] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
                  </motion.svg>
                </span>
                </motion.div>
              </motion.div>
              <motion.div 
                className="order-1 sm:order-2 relative w-full max-w-[320px] sm:max-w-[380px] md:max-w-[460px] lg:max-w-[520px] flex items-center justify-center"
              >
              <div className="absolute inset-0 rounded-full opacity-10 blur-2xl" style={{ background: 'linear-gradient(135deg, #fcfcfc, #e0e0e0)' }} />
              <div className="relative flex items-center justify-center">
                <div className="w-full">
                  <Image 
                    src="/Secondary logo.png" 
                    alt="Gaming Plus KFUPM" 
                    width={500}
                    height={500}
                    className="object-contain w-full h-auto hover:drop-shadow-[0_0_25px_rgba(236,1,68,0.5)] transition-all duration-500"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
                </motion.div>
              </motion.div>
              </motion.div>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
