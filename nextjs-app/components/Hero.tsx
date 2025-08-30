"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';
import { useTranslation } from '../hooks/useLanguage';
import { useSectionAnimation } from '../hooks/useSectionAnimation';

export default function Hero() {
  const { t, language } = useTranslation();
  const sectionRef = useSectionAnimation();
  
  // Simplified, optimized animation variants
  const containerVariants = {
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

  const textVariants = {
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

  const imageVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.9
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const buttonVariants = {
    hidden: { 
      opacity: 0, 
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };
  
  return(
    <section ref={sectionRef} id="hero" className="min-h-screen flex flex-col justify-center bg-dark-bg relative overflow-hidden section-hidden py-8 sm:py-0">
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
            className="text-center md:text-right order-2 md:order-1"
            variants={textVariants}
          >
            <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 text-white">
              <div className="title-underline-container">
                <span className={`bg-clip-text text-transparent bg-gradient-to-r from-[#cb01b6] to-[#ec0144] mb-2 sm:mb-3 ${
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

            <motion.div 
              className="flex flex-wrap gap-4 justify-center md:justify-start px-2 sm:px-0"
              variants={buttonVariants}
            >
              <motion.a 
                href="#about" 
                className={`group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-primary-pink/30 bg-dark-bg/80 px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg text-white backdrop-blur-sm transition-all duration-300 min-w-[200px] justify-center ${
                  language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                }`}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <motion.span 
                  className="absolute inset-0 z-0 bg-gradient-to-t from-primary-pink to-secondary-purple opacity-60"
                  initial={{ y: "100%" }}
                  whileHover={{ y: "0%" }}
                  transition={{ duration: 0.3 }}
                />
                
                <span className="z-10 flex items-center justify-center gap-2">
                  <motion.svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="h-4 w-4 sm:h-5 sm:w-5" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                    whileHover={{ x: -2 }}
                    transition={{ duration: 0.2 }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </motion.svg>
                  <span className="relative">{t('hero.discoverMore')}</span>
                </span>
              </motion.a>
            </motion.div>

            <motion.div 
              className="flex justify-center mt-6 sm:mt-8"
              variants={buttonVariants}
            >
              <motion.div 
                className="flex flex-col items-center cursor-pointer" 
                onClick={() => window.scrollTo({top: window.innerHeight, behavior: 'smooth'})}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
              >
                <motion.svg 
                  className="w-5 h-5 sm:w-6 sm:h-6" 
                  fill="none" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth="2" 
                  viewBox="0 0 24 24" 
                  stroke="url(#scrollArrowGradient)"
                  animate={{ y: [0, 8, 0] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <defs>
                    <linearGradient id="scrollArrowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#cb01b6" />
                      <stop offset="100%" stopColor="#ec0144" />
                    </linearGradient>
                  </defs>
                  <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
                </motion.svg>
              </motion.div>
            </motion.div>
          </motion.div>
          
          {/* Larger image with simplified animations */}
          <motion.div 
            className="order-1 md:order-2 flex justify-center"
            variants={imageVariants}
          >
            <motion.div 
              className="relative w-full max-w-[280px] sm:max-w-[350px] md:max-w-[450px] lg:max-w-[500px] aspect-square"
              animate={{ 
                y: [0, -15, 0] 
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <div className="absolute inset-0 rounded-full opacity-10 blur-2xl" style={{ background: 'linear-gradient(135deg, #fcfcfc, #e0e0e0)' }} />
              <motion.div 
                className="relative backdrop-blur-sm border border-primary-pink/15 rounded-2xl p-4 sm:p-6 md:p-8 w-full h-full flex items-center justify-center shadow-lg transition-transform duration-300 group" 
                style={{ background: 'linear-gradient(135deg, #161616, #161616)' }}
                whileHover={{ 
                  scale: 1.05,
                  borderColor: "rgba(236, 1, 68, 0.4)"
                }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  className="w-full h-full"
                  whileHover={{ 
                    rotate: [0, -3, 3, 0],
                    scale: 1.05
                  }}
                  transition={{ 
                    duration: 0.6,
                    ease: "easeInOut"
                  }}
                >
                  <Image 
                    src="/Secondary logo.png" 
                    alt="Gaming Plus KFUPM" 
                    width={500}
                    height={500}
                    className="object-contain w-full h-full hover:drop-shadow-[0_0_25px_rgba(236,1,68,0.5)] transition-all duration-500"
                    priority
                  />
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
