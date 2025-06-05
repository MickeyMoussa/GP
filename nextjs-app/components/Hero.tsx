"use client";

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useTranslation } from '../hooks/useLanguage';

export default function Hero() {
  const { t } = useTranslation();
  
  return(
    <section id="hero" className="h-screen flex flex-col justify-center bg-dark-bg relative overflow-hidden">      {/* Background abstract shapes - more subtle */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 z-0">
        <div className="absolute top-[15%] left-[10%] w-64 h-64 rounded-full bg-paradise blur-[120px]" />
        <div className="absolute bottom-[20%] right-[15%] w-96 h-96 rounded-full bg-content-blue blur-[140px]" />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}          <motion.div 
            className="text-center md:text-right order-2 md:order-1"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-white">              <div className="title-underline-container">
                <span className="block text-paradise font-cairo mb-3">{t('hero.title')}</span>
                <div className="title-underline"></div>
              </div>
              <span className="block text-3xl md:text-4xl mt-2 font-slope">{t('hero.subtitle')}</span>
            </h1>
            
            <p className="text-xl md:text-2xl mb-8 text-gray-300 font-cairo">
              {t('hero.description')}
            </p><div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <motion.a 
                href="#about" 
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-paradise/30 bg-dark-bg/80 px-8 py-3 text-lg font-cairo text-white backdrop-blur-sm transition-all duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Animated gradient background */}
                <span className="absolute inset-0 z-0 translate-y-full bg-gradient-to-t from-paradise to-paradise/50 opacity-60 transition-transform duration-300 group-hover:translate-y-0"></span>
                
                {/* Button text */}
                <span className="z-10 flex items-center justify-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform transition-transform duration-300 group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  <span className="relative">{t('hero.discoverMore')}</span>
                </span>
                
                {/* Subtle glow effect */}
                <span className="absolute -right-5 top-0 -z-10 h-20 w-20 rounded-full bg-paradise/20 blur-xl transition-all duration-500 group-hover:w-32 group-hover:bg-paradise/30"></span>
                <span className="absolute -bottom-2 -left-4 -z-10 h-16 w-16 rounded-full bg-content-blue/10 blur-xl transition-all duration-500 group-hover:w-28 group-hover:bg-content-blue/20"></span>
              </motion.a>
            </div>
          </motion.div>
          
          {/* Image/Visual */}          <motion.div 
            className="order-1 md:order-2 flex justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 0.9, scale: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            whileHover={{ opacity: 1, scale: 1.2 }}
          >{/* Placeholder for your gaming visual - replace with your own image */}
            <div className="relative w-full max-w-lg aspect-square animate-float">
              <div className="absolute inset-0 gaming-gradient rounded-full opacity-10 blur-2xl" /><div className="relative bg-gradient-to-br from-zinc-800/95 to-zinc-700/95 backdrop-blur-sm border border-white/15 rounded-2xl p-8 w-full h-full flex items-center justify-center shadow-lg">                <Image 
                  src="/gaming-plus-kfupm-logo.png" 
                  alt="Gaming Plus KFUPM" 
                  width={400}
                  height={400}
                  className="object-contain"
                  priority
                />
              </div>
            </div>          </motion.div>
        </div>
        
        {/* Scroll prompt */}
        <motion.div 
          className="absolute bottom-s left-0 right-0 flex justify-center"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 1,
            delay: 1,
            repeat: Infinity,
            repeatType: "reverse"
          }}
        >
          <div className="flex flex-col items-center cursor-pointer" onClick={() => window.scrollTo({top: window.innerHeight, behavior: 'smooth'})}>
            <span className="text-sm text-gray-400 mb-2"></span>
            <svg className="w-6 h-6 text-paradise animate-bounce" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
            </svg>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
