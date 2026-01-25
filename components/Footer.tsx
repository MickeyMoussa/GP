'use client';

import Link from 'next/link';
import Image from 'next/image';
import { FaInstagram, FaLinkedin } from 'react-icons/fa';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslation, useLanguage } from '../hooks/useLanguage';
import RegistrationOptions from './RegistrationOptions';

export default function Footer() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const router = useRouter();
  const [showRegistrationModal, setShowRegistrationModal] = useState(false);
  const currentYear = new Date().getFullYear();
  const isRTL = language === 'ar';
  const brandOrder = isRTL ? 'md:order-3' : 'md:order-1';
  const linksOrder = 'md:order-2';
  const contactOrder = isRTL ? 'md:order-1' : 'md:order-3';
  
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
      id="contact" 
      className="bg-dark-bg py-16 relative overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-pink/30 to-transparent"></div>
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-primary-pink/5 blur-[100px]"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-secondary-purple/5 blur-[100px]"></div>
      
      <div className="pt-16 mt-[-4rem] invisible"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Main content */}
        <div className="grid gap-10 md:grid-cols-3 md:gap-12">
          {/* Brand */}
          <div className={`${brandOrder} ${isRTL ? 'text-center md:text-right' : 'text-center md:text-left'}`}>
            <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-br from-[#2b1322]/96 via-[#180b15]/98 to-[#0f070d]/98 p-6 shadow-[0_38px_90px_-50px_rgba(236,1,68,0.35)] transition-all duration-300 group hover:shadow-[0_45px_110px_-60px_rgba(236,1,68,0.5)]">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ff2491]/70 via-[#cb01b6]/60 to-transparent" />
              <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_80%_20%,rgba(236,1,68,0.22),transparent_55%)]" />
              <div className={`stats-card-container relative z-10 text-center ${isRTL ? 'md:text-right' : 'md:text-left'}`}>
                <div className={`flex justify-center ${isRTL ? 'md:justify-end' : 'md:justify-start'}`}>
                  <Image
                    src="/Secondary logo.png"
                    alt={t('footer.gamingPlusTitle')}
                    width={1000}
                    height={40}
                    className="h-8 md:h-9 w-auto drop-shadow-[0_0_10px_rgba(236,1,68,0.35)]"
                    priority={false}
                    loading="lazy"
                  />
                </div>
              </div>
              <p className={`relative z-10 text-gray-300 group-hover:text-white leading-relaxed mt-4 transition-colors duration-300 ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}>
                {t('footer.gamingPlusDescription')}
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className={`${linksOrder} text-center ${isRTL ? 'md:text-right' : 'md:text-left'}`}>
            <div className="relative mb-8">
              <h3 className={`text-white text-xl font-bold relative inline-block ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}>
                {t('footer.quickLinks')}
              </h3>
              <div
                className={`absolute -bottom-2 flex ${
                  isRTL
                    ? 'left-1/2 -translate-x-1/2 md:left-auto md:right-0 md:translate-x-0'
                    : 'left-1/2 -translate-x-1/2 md:left-0 md:translate-x-0'
                }`}
              >
                <span className="h-1 w-10 bg-gradient-to-r from-[#cb01b6] to-[#ec0144] rounded-full shadow-sm shadow-primary-pink/40"></span>
              </div>
            </div>
            
            <ul className="space-y-4">
              <li>
                <Link 
                  href="/" 
                  className={`text-gray-300 hover:text-primary-pink transition-colors duration-300 flex items-center gap-2 group ${
                    isRTL ? 'flex-row-reverse justify-center md:justify-end' : 'justify-center md:justify-start'
                  } ${
                    language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                  }`}
                >
                  <span className="inline-flex w-0 h-0.5 bg-gradient-to-r from-[#cb01b6] to-[#ec0144] group-hover:w-5 transition-all duration-300 rounded-full"></span>
                  <span>{t('nav.home')}</span>
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setShowRegistrationModal(true)}
                  className={`text-gray-300 hover:text-primary-pink transition-colors duration-300 flex items-center gap-2 group ${
                    isRTL ? 'flex-row-reverse justify-center md:justify-end' : 'justify-center md:justify-start'
                  } ${
                    language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                  }`}
                >
                  <span className="inline-flex w-0 h-0.5 bg-gradient-to-r from-[#cb01b6] to-[#ec0144] group-hover:w-5 transition-all duration-300 rounded-full"></span>
                  <span>{t('nav.register')}</span>
                </button>
              </li>
              <li>
                <Link 
                  href="/speakers" 
                  className={`text-gray-300 hover:text-primary-pink transition-colors duration-300 flex items-center gap-2 group ${
                    isRTL ? 'flex-row-reverse justify-center md:justify-end' : 'justify-center md:justify-start'
                  } ${
                    language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                  }`}
                >
                  <span className="inline-flex w-0 h-0.5 bg-gradient-to-r from-[#cb01b6] to-[#ec0144] group-hover:w-5 transition-all duration-300 rounded-full"></span>
                  <span>{t('nav.speakers')}</span>
                </Link>
              </li>
              <li>
                <Link 
                  href="/sponsers" 
                  className={`text-gray-300 hover:text-primary-pink transition-colors duration-300 flex items-center gap-2 group ${
                    isRTL ? 'flex-row-reverse justify-center md:justify-end' : 'justify-center md:justify-start'
                  } ${
                    language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                  }`}
                >
                  <span className="inline-block w-0 h-0.5 bg-gradient-to-r from-[#cb01b6] to-[#ec0144] group-hover:w-4 transition-all duration-300"></span>
                  <span>{t('nav.sponsors')}</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Media & Contact */}
          <div className={`${contactOrder} text-center ${isRTL ? 'md:text-right' : 'md:text-left'}`}>
            <div className="relative mb-8">
              <h3 className={`text-white text-xl font-bold relative inline-block ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}>
                {t('footer.contactUs')}
              </h3>
              <div
                className={`absolute -bottom-2 flex ${
                  isRTL
                    ? 'left-1/2 -translate-x-1/2 md:left-auto md:right-0 md:translate-x-0'
                    : 'left-1/2 -translate-x-1/2 md:left-0 md:translate-x-0'
                }`}
              >
                <span className="h-1 w-10 bg-gradient-to-r from-[#cb01b6] to-[#ec0144] rounded-full shadow-sm shadow-primary-pink/40"></span>
              </div>
            </div>
            
            <div className={`flex flex-col w-full gap-6 mt-6 ${isRTL ? 'items-center md:items-end' : 'items-center md:items-start'}`}>
              {/* Social Media */}
              <div
                className={`flex w-full flex-wrap gap-4 ${
                  isRTL ? 'flex-row-reverse justify-center md:justify-end' : 'justify-center md:justify-start'
                }`}
              >
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="group relative flex items-center justify-center w-11 h-11 rounded-full border border-white/10 bg-gradient-to-br from-[#2b1322]/96 via-[#180b15]/98 to-[#0f070d]/98 shadow-[0_20px_55px_-35px_rgba(236,1,68,0.35)] transition-all duration-300 overflow-hidden hover:shadow-[0_28px_70px_-45px_rgba(236,1,68,0.45)] hover:scale-110"
                    aria-label={social.label}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ff2491]/70 via-[#cb01b6]/60 to-transparent" />
                    <span className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_70%_25%,rgba(236,1,68,0.22),transparent_55%)]" />
                    <span className="absolute inset-0 bg-gradient-to-tr from-primary-pink/0 via-primary-pink/10 to-primary-pink/15 opacity-0 group-hover:opacity-50 transition-opacity duration-300" />
                    <div className="text-gray-300 group-hover:text-primary-pink transition-colors duration-300 relative z-10">
                      {social.icon}
                    </div>
                  </a>
                ))}
              </div>

              {/* Email */}
              <div className="relative overflow-hidden w-full max-w-[280px] sm:w-56 sm:max-w-none h-11 rounded-full border border-white/10 bg-gradient-to-br from-[#24101c]/95 via-[#140a12]/98 to-[#0c070c]/98 shadow-[0_18px_45px_-30px_rgba(236,1,68,0.4)] flex items-center justify-center transition-all duration-300 group hover:shadow-[0_28px_60px_-40px_rgba(236,1,68,0.45)] mx-auto md:mx-0">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ff2491]/60 via-[#cb01b6]/50 to-transparent" />
                <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_20%_50%,rgba(236,1,68,0.2),transparent_65%)]" />
                <div className={`relative z-10 flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-primary-pink/90">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" className="text-white">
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
                  </span>
                  <a href="mailto:info@gamingplus.gg" className={`text-xs sm:text-sm font-medium text-white/80 group-hover:text-white transition-colors duration-300 whitespace-nowrap ${
                    language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                  }`}>
                    info@gamingplus.gg
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative divider */}
        <div className="relative mt-16 mb-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full h-px bg-gradient-to-r from-transparent via-primary-pink/20 to-transparent"></div>
          </div>
          <div className="relative flex justify-center" />
        </div>
        
        {/* Copyright */}
        <div className="mt-8 text-center">
          <p className={`text-gray-500 py-2 ${
            language === 'ar' ? 'font-mokhtar' : 'font-sinter'
          }`}>
            {t('footer.copyright', { year: currentYear })}
          </p>
        </div>
      </div>

      {showRegistrationModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md overflow-y-auto">
          <div className="absolute inset-0" onClick={() => setShowRegistrationModal(false)} />

          <div className="relative z-10 w-full max-w-5xl my-auto overflow-y-auto max-h-[90vh] rounded-[28px] border border-white/12 bg-gradient-to-br from-[#13060c]/98 via-[#0c0509]/98 to-black/98 p-6 sm:p-10 shadow-[0_38px_110px_-48px_rgba(236,1,68,0.65)]">
            <div
              className="absolute inset-0 opacity-70"
              aria-hidden
              style={{
                background:
                  'radial-gradient(circle at 20% 18%, rgba(236,1,68,0.18), transparent 40%), radial-gradient(circle at 82% 10%, rgba(203,1,182,0.16), transparent 38%), radial-gradient(circle at 50% 88%, rgba(236,1,68,0.12), transparent 36%)'
              }}
            />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" aria-hidden />

            <button
              onClick={() => setShowRegistrationModal(false)}
              className="absolute top-4 right-4 rounded-full p-2 text-white/70 transition hover:bg-white/10 hover:text-white"
              aria-label="Close modal"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M6 18L18 6" />
              </svg>
            </button>

            <div className="relative text-center space-y-3 mb-10">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white">
                {language === 'ar' ? 'اختر وجهتك التالية' : 'Choose your next step'}
              </h2>
              <p className="text-sm sm:text-base text-white/70">
                {language === 'ar' ? 'اختر المسار الذي يناسبك للمتابعة' : 'Pick the experience you want to join.'}
              </p>
            </div>

            <RegistrationOptions
              language={language}
              router={router as any}
              closeModal={() => setShowRegistrationModal(false)}
            />
          </div>
        </div>
      )}
    </footer>
  );
}
