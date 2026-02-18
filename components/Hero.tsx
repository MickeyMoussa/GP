"use client";

import Image from 'next/image';
import { useTranslation } from '../hooks/useLanguage';
import { useSectionAnimation } from '../hooks/useSectionAnimation';

export default function Hero() {
  const { t, language } = useTranslation();
  
  const sectionRef = useSectionAnimation();
  
  return(
    <section
      ref={sectionRef}
      id="hero"
      className="min-h-screen flex flex-col justify-center relative overflow-hidden py-8 sm:py-0"
    >
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center animate-fade-in">
          {/* Text content */}
          <div
            className={`${language === 'ar' ? 'text-center md:text-right' : 'text-center md:text-left'} order-2 md:order-1 animate-fade-up`}
            style={{ animationDelay: '0.1s' }}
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

          </div>
          
          {/* Image */}
          <div
            className="order-1 md:order-2 flex flex-col items-center gap-6 sm:gap-8 -mt-14 animate-fade-up"
            style={{ animationDelay: '0.2s' }}
          >
            <div className="flex flex-col items-center gap-6 sm:gap-8 animate-float">
              <div className="relative w-full max-w-[320px] sm:max-w-[380px] md:max-w-[460px] lg:max-w-[520px] flex items-center justify-center">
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
              <a
                href="#about"
                aria-label={t('hero.discoverMore')}
                className="group flex flex-col items-center gap-2 sm:gap-3 cursor-pointer"
              >
                <div
                  className={`relative inline-block text-white/80 text-center transition-colors duration-200 group-hover:text-white transition-transform ${
                    language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                  } group-hover:scale-[1.02] group-hover:-translate-y-0.5 active:scale-[0.98]`}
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
                    <svg
                      className="absolute left-1/2 bottom-[-6px] h-5 w-5 sm:h-6 sm:w-6 -translate-x-1/2"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      stroke="url(#discoverMoreArrowGradient)"
                    >
                      <defs>
                        <linearGradient id="discoverMoreArrowGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#ff00b9" />
                          <stop offset="100%" stopColor="#ec0144" />
                        </linearGradient>
                      </defs>
                      <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
                    </svg>
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
