"use client";

import Image from 'next/image';
import { useTranslation } from '../hooks/useLanguage';
import { useSectionAnimation } from '../hooks/useSectionAnimation';

export default function Hero() {
  const { t, language } = useTranslation();
  const sectionRef = useSectionAnimation();
  
  return(
    <section ref={sectionRef} id="hero" className="h-screen flex flex-col justify-center bg-dark-bg relative overflow-hidden section-hidden">
      {/* Background abstract shapes with NEW colors */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 z-0">
        <div className="absolute top-[15%] left-[10%] w-64 h-64 rounded-full bg-primary-pink blur-[120px]" />
        <div className="absolute bottom-[20%] right-[15%] w-96 h-96 rounded-full bg-accent-cyan blur-[140px]" />
        <div className="absolute top-[60%] left-[70%] w-80 h-80 rounded-full bg-secondary-purple blur-[130px]" />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content with NEW fonts */}
          <div 
            className="text-center md:text-right order-2 md:order-1 opacity-0 animate-fade-in-up"
            style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-white">
              <div className="title-underline-container">
                <span className={`  bg-clip-text text-transparent bg-gradient-to-r from-[#cb01b6] to-[#ec0144] mb-3 ${
                  language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                }`} >{t('hero.title')}</span>
                <div className="title-underline"></div>
              </div>
              <span className={`block text-3xl md:text-4xl mt-2 ${
                'font-sinter'
              }`}>{t('hero.subtitle')}</span>
            </h1>
            
            <p className={`text-xl md:text-2xl mb-8 text-gray-300 ${
              language === 'ar' ? 'font-mokhtar' : 'font-sinter'
            }`}>
              {t('hero.description')}
            </p>

            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <a 
                href="#about" 
                className={`group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-primary-pink/30 bg-dark-bg/80 px-8 py-3 text-lg text-white backdrop-blur-sm transition-all duration-300 hover:scale-105 active:scale-95 ${
                  language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                }`}
              >
                {/* Animated gradient background with NEW colors */}
                <span className="absolute inset-0 z-0 translate-y-full bg-gradient-to-t from-primary-pink to-secondary-purple opacity-60 transition-transform duration-300 group-hover:translate-y-0"></span>
                
                {/* Button text */}
                <span className="z-10 flex items-center justify-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform transition-transform duration-300 group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  <span className="relative">{t('hero.discoverMore')}</span>
                </span>
                
                {/* Subtle glow effect with NEW colors */}
                <span className="absolute -right-5 top-0 -z-10 h-20 w-20 rounded-full bg-primary-pink/20 blur-xl transition-all duration-500 group-hover:w-32 group-hover:bg-primary-pink/30"></span>
                <span className="absolute -bottom-2 -left-4 -z-10 h-16 w-16 rounded-full bg-accent-cyan/10 blur-xl transition-all duration-500 group-hover:w-28 group-hover:bg-accent-cyan/20"></span>
              </a>
            </div>

            {/* Scroll prompt */}
            <div 
              className="flex justify-center mt-8 opacity-0 animate-fade-in-up"
              style={{ animationDelay: '1s', animationFillMode: 'forwards' }}
            >
              <div className="flex flex-col items-center cursor-pointer" onClick={() => window.scrollTo({top: window.innerHeight, behavior: 'smooth'})}>
                <span className="text-lg text-gray-400 mb-2"></span>
                <svg className="w-6 h-6 text-primary-pink animate-bounce" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor" style={{ animationDuration: '3s' }}>
                  <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
                </svg>
              </div>
            </div>
          </div>
          
          {/* Image/Visual */}
          <div 
            className="order-1 md:order-2 flex justify-center opacity-0 animate-fade-in-right"
            style={{ animationDelay: '0.5s', animationFillMode: 'forwards' }}
          >
            <div className="relative w-full max-w-lg aspect-square animate-float">
              {/* Background with NEW gradient colors */}
              <div className="absolute inset-0 rounded-full opacity-10 blur-2xl" style={{ background: 'linear-gradient(135deg, #fcfcfc, #e0e0e0)' }} />
              <div className="relative backdrop-blur-sm border border-primary-pink/15 rounded-2xl p-8 w-full h-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform duration-300" style={{ background: 'linear-gradient(135deg, #161616, #161616)' }}>
                <Image 
                  src="/Secondary logo.png" 
                  alt="Gaming Plus KFUPM" 
                  width={400}
                  height={400}
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
