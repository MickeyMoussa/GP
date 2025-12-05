'use client';

import Link from 'next/link';
import { FaInstagram, FaLinkedin } from 'react-icons/fa';
import { useTranslation, useLanguage } from '../hooks/useLanguage';
import { useSectionAnimation } from '../hooks/useSectionAnimation';
import { useSubsectionAnimation } from '../hooks/useSubsectionAnimation';
import { motion } from 'framer-motion';

export default function Footer() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const currentYear = new Date().getFullYear();
  const isRTL = language === 'ar';
  
  // Animation refs
  const sectionRef = useSectionAnimation();
  const brandRef = useSubsectionAnimation('slide-in-left');
  const quickLinksRef = useSubsectionAnimation('fade-in-scale');
  const contactRef = useSubsectionAnimation('slide-in-right');
  const copyrightRef = useSubsectionAnimation('fade-in-up');
  
  const socialLinks = [
    {
      href: "https://x.com/KFUPMGaming",
      label: "X (Twitter)",
      icon: (
        <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      )
    },
    {
      href: "https://www.instagram.com/kfupmgaming/",
      label: "Instagram",
      icon: <FaInstagram size={20} />
    },
    {
      href: "https://www.linkedin.com/company/kfupmgamingplus/",
      label: "LinkedIn",
      icon: <FaLinkedin size={20} />
    },
    {
      href: "https://www.tiktok.com/@kfupmgaming",
      label: "TikTok",
      icon: (
        <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M16.5 3a1 1 0 0 0-1 1v9.5a3.5 3.5 0 1 1-3.5-3.5 1 1 0 1 0 0-2 5.5 5.5 0 1 0 5.5 5.5V8.3a5.7 5.7 0 0 0 3 0V6.8a3.7 3.7 0 0 1-3-3.7V4a1 1 0 0 0-1-1z"/>
        </svg>
      )
    }
  ];
  
  return (
    <footer 
      ref={sectionRef}
      id="contact" 
      className="bg-dark-bg py-16 relative overflow-hidden section-hidden"
    >
      {/* Decorative elements with NEW colors */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-pink/30 to-transparent"></div>
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-primary-pink/5 blur-[100px]"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-secondary-purple/5 blur-[100px]"></div>
      
      <div className="pt-16 mt-[-4rem] invisible"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Main content */}
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand with NEW colors and fonts */}
          <div 
            ref={brandRef}
            className={`text-center ${isRTL ? 'md:text-right' : 'md:text-left'} opacity-0`}
          >
            <Link href="/" className="inline-block mb-6 group">
              <motion.img 
                src="/gaming-plus-kfupm-logo.png" 
                alt="Gaming Plus KFUPM Logo" 
                className="h-20 w-auto drop-shadow-[0_0_8px_rgba(236,1,68,0.3)] group-hover:drop-shadow-[0_0_12px_rgba(236,1,68,0.5)] transition-all duration-300"
                whileHover={{ 
                  scale: 1.1,
                  rotate: [0, -5, 5, -3, 3, 0],
                  filter: "brightness(1.2) saturate(1.3)"
                }}
                transition={{ 
                  type: 'spring', 
                  stiffness: 300, 
                  damping: 15,
                  rotate: {
                    duration: 0.6,
                    ease: "easeInOut"
                  }
                }}
              />
            </Link>
            
            <div className="bg-gray-900/50 backdrop-blur-sm border border-primary-pink/20 rounded-2xl p-6 shadow-lg hover:shadow-xl hover:border-primary-pink/40 transition-all duration-300 group" >
              <div className={`stats-card-container text-center ${isRTL ? 'md:text-right' : 'md:text-left'}`}>
                <h3 className={`text-2xl font-bold mb-1 bg-clip-text text-transparent bg-gradient-to-r from-[#cb01b6] to-[#ec0144] leading-tight ${
                  language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                }`}>
                  {t('footer.gamingPlusTitle')}
                </h3>
                <div className="stats-card-underline"></div>
              </div>
              <p className={`text-gray-300 group-hover:text-white leading-relaxed mt-4 transition-colors duration-300 ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}>
                {t('footer.gamingPlusDescription')}
              </p>
            </div>
          </div>

          {/* Quick Links with NEW fonts */}
          <div 
            ref={quickLinksRef}
            className={`text-center ${isRTL ? 'md:text-right' : 'md:text-left'} opacity-0`}
          >
            <div className="relative mb-8">
              <h3 className={`text-white text-xl font-bold relative inline-block ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}>
                {t('footer.quickLinks')}
              </h3>
              <div className={`absolute -bottom-2 ${isRTL ? 'right-0' : 'left-0'} flex`}>
                <span className="h-1 w-10 bg-gradient-to-r from-[#cb01b6] to-[#ec0144]  rounded-full shadow-sm shadow-primary-pink/40"></span>
              </div>
            </div>
            
            <ul className="space-y-4">
              <li className="animate-fade-in-up" style={{ animationDelay: '0.2s', animationFillMode: 'forwards', opacity: 0 }}>
                <Link 
                  href="/" 
                  className={`text-gray-300 hover:text-primary-pink transition-all duration-300 flex items-center justify-start gap-2 group ${
                    language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                  }`}
                >
                  <span className="inline-flex w-0 h-0.5 bg-gradient-to-r from-[#cb01b6] to-[#ec0144]  group-hover:w-5 transition-all duration-300 rounded-full shadow-glow"></span>
                  <span className="relative">
                    {t('nav.home')}
                    <span className="absolute bottom-0 left-0 w-0 h-px bg-primary-pink/40 group-hover:w-full transition-all duration-500 delay-150"></span>
                  </span>
                </Link>
              </li>
              <li className="animate-fade-in-up" style={{ animationDelay: '0.3s', animationFillMode: 'forwards', opacity: 0 }}>
                <Link 
                  href="#game-dev" 
                  className={`text-gray-300 hover:text-primary-pink transition-all duration-300 flex items-center justify-start gap-2 group ${
                    language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                  }`}
                >
                  <span className="inline-flex w-0 h-0.5 bg-gradient-to-r from-[#cb01b6] to-[#ec0144] group-hover:w-5 transition-all duration-300 rounded-full shadow-glow"></span>
                  <span className="relative">
                    {t('nav.tracks')}
                    <span className="absolute bottom-0 left-0 w-0 h-px bg-primary-pink/40 group-hover:w-full transition-all duration-500 delay-150"></span>
                  </span>
                </Link>
              </li>
              <li className="animate-fade-in-up" style={{ animationDelay: '0.4s', animationFillMode: 'forwards', opacity: 0 }}>
                <Link 
                  href="#content" 
                  className={`text-gray-300 hover:text-primary-pink transition-all duration-300 flex items-center justify-start gap-2 group ${
                    language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                  }`}
                >
                  <span className="inline-flex w-0 h-0.5 bg-gradient-to-r from-[#cb01b6] to-[#ec0144]  group-hover:w-5 transition-all duration-300 rounded-full shadow-glow"></span>
                  <span className="relative">
                    {t('features.contentCreation.title')}
                    <span className="absolute bottom-0 left-0 w-0 h-px bg-primary-pink/40 group-hover:w-full transition-all duration-500 delay-150"></span>
                  </span>
                </Link>
              </li>
              <li className="animate-fade-in-up" style={{ animationDelay: '0.5s', animationFillMode: 'forwards', opacity: 0 }}>
                <Link 
                  href="#about" 
                  className={`text-gray-300 hover:text-primary-pink transition-all duration-300 flex items-center justify-start gap-2 group ${
                    language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                  }`}
                >
                  <span className="inline-block w-0 h-0.5 bg-gradient-to-r from-[#cb01b6] to-[#ec0144]  group-hover:w-4 transition-all duration-300"></span>
                  {t('nav.about')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Media & Contact with NEW colors */}
          <div 
            ref={contactRef}
            className="text-center md:text-right opacity-0"
          >
            <div className="relative mb-8">
              <h3 className={`text-white text-xl font-bold relative inline-block ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}>
                {t('footer.contactUs')}
              </h3>
              <div className="absolute -bottom-2 right-0 flex">
                <span className="h-1 w-10 bg-gradient-to-r from-[#cb01b6] to-[#ec0144] rounded-full shadow-sm shadow-primary-pink/40"></span>
              </div>
            </div>
            
            {/* Social Media with consistent card styling */}
            <div className="flex gap-4 justify-center md:justify-end mt-6">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="group flex items-center justify-center w-11 h-11 rounded-full bg-gray-900/50 backdrop-blur-sm border border-primary-pink/20 shadow-lg hover:border-primary-pink/40 transition-all duration-300 relative overflow-hidden hover:scale-110 hover:-translate-y-1 hover:shadow-xl animate-bounce-in" 
                  style={{ animationDelay: `${0.3 + index * 0.1}s`, animationFillMode: 'forwards', opacity: 0 }}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {/* Enhanced background glow effect with NEW colors */}
                  <span className="absolute inset-0 bg-gradient-to-tr from-primary-pink/0 via-primary-pink/5 to-primary-pink/10 opacity-0 group-hover:opacity-40 transition-all duration-300"></span>
                  <span className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(236,1,68,0.1)_0%,_transparent_70%)] opacity-0 group-hover:opacity-60 transition-all duration-300"></span>
                  
                  <div className="text-gray-400 group-hover:text-primary-pink group-hover:scale-110 transition-all duration-300 relative z-10">
                    {social.icon}
                  </div>
                </a>
              ))}
            </div>

            {/* Email with NEW colors */}
            <div className="mt-8 py-4 px-6 bg-gray-900/50 backdrop-blur-sm border border-primary-pink/20 rounded-2xl shadow-lg flex items-center justify-center md:justify-end gap-4 hover:shadow-xl transition-all duration-300 group relative overflow-hidden hover:shadow-primary-pink/20 hover:-translate-y-1 hover:border-primary-pink/40 animate-rotate-in" style={{ animationDelay: '0.7s', animationFillMode: 'forwards', opacity: 0 }} > 
              <span className="absolute inset-0 bg-gradient-to-tr from-primary-pink/0 via-primary-pink/2 to-primary-pink/5 opacity-0 group-hover:opacity-40 transition-all duration-300"></span>
              
              <div className="bg-primary-pink/15 p-2.5 rounded-full shadow-inner transform group-hover:scale-110 transition-all duration-300 border border-primary-pink/20 group-hover:border-primary-pink/30">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" className="text-white">
                <defs>
                <linearGradient id="emailGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#cb01b6" />
                  <stop offset="100%" stopColor="#ec0144" />
                </linearGradient>
                </defs>
                <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={1.5} 
                stroke="url(#emailGradient)"
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" 
                />
              </svg>
              </div>
              <a href="mailto:info@gamingplus.gg" className={`text-gray-300 hover:text-primary-pink transition-all duration-300 relative z-10 ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}>
                info@gamingplus.gg
              </a>
            </div>
          </div>
        </div>

        {/* Decorative divider with NEW colors */}
        <div className="relative mt-16 mb-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full h-px bg-gradient-to-r from-transparent via-primary-pink/20 to-transparent"></div>
          </div>
          <div className="relative flex justify-center">
            <span className="px-4 bg-dark-bg text-[#cb01b6]">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="opacity-30">
                <path d="M12 2L1 21h22L12 2zm0 4.6l7.1 12.4H4.9L12 6.6z"/>
              </svg>
            </span>
          </div>
        </div>
        
        {/* Copyright with NEW font */}
        <div 
          ref={copyrightRef}
          className="mt-8 text-center opacity-0"
        >
          <p className={`text-gray-500 py-2 ${
            language === 'ar' ? 'font-mokhtar' : 'font-sinter'
          }`}>
            {t('footer.copyright', { year: currentYear })}
          </p>
        </div>
      </div>
    </footer>
  );
}
