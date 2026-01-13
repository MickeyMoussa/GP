"use client";

import Link from 'next/link';
import { FaBars } from 'react-icons/fa';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';
import LanguageSwitcher from './LanguageSwitcher';
import { useTranslation, useLanguage } from '../hooks/useLanguage';

// Logo component - smaller size
const Logo = () => (
  <Link href="/" className="flex items-center group h-fit w-fit ">
    <div className="w-fit h-fit overflow-hidden">
  <motion.img 
    src="/gaming-plus-kfupm-logo.png" 
    alt="Gaming Plus KFUPM Logo" 
    className="h-16 w-auto object-contain max-w-none drop-shadow-[0_0_3px_rgba(236,1,68,0.3)] group-hover:drop-shadow-[0_0_8px_rgba(236,1,68,0.5)] transition-all duration-300" 
    whileHover={{ scale: 1.05 }}
    transition={{ type: 'spring', stiffness: 300, damping: 10 }}
  />
</div>
  </Link>
);

const AccountMenu = ({ className = '' }: { className?: string }) => {
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const accountLabel = language === 'ar' ? 'الحساب' : 'Account';
  const profileLabel = language === 'ar' ? 'الملف الشخصي' : 'Profile';
  const buttonLabel = language === 'ar' ? 'قائمة الحساب' : 'Account menu';

  return (
    <div ref={menuRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-label={buttonLabel}
        className="flex items-center justify-center text-white transition-transform duration-200 hover:scale-105"
      >
        <img src="/icons8-account-48.png" alt="" className="h-10 w-10" aria-hidden="true" />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="absolute right-0 mt-3 w-44 rounded-xl border border-white/10 bg-dark-bg/95 shadow-lg shadow-primary-pink/20 backdrop-blur-md z-50 overflow-hidden divide-y divide-white/10"
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className={`w-full px-4 py-3 text-left text-sm text-white hover:bg-gray-800/60 transition-all duration-200 ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}
            >
              {accountLabel}
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className={`w-full px-4 py-3 text-left text-sm text-white hover:bg-gray-800/60 transition-all duration-200 ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}
            >
              {profileLabel}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Modern mobile navigation menu with NEW colors and Arabic font support
const MobileMenu = ({ 
  isOpen, 
  links, 
  activeSection,
  onClose,
  pathname
}: { 
  isOpen: boolean, 
  links: { title: string, href: string, id: string }[],
  activeSection: string,
  onClose: () => void,
  pathname: string
}) => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  
  const closeOnLinkClick = (href: string) => {
    onClose();
    
    if (href.startsWith('#') && typeof window !== 'undefined') {
      setTimeout(() => {
        const element = document.getElementById(href.substring(1));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 300);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed top-0 left-0 right-0 bottom-0 w-full h-screen z-50 bg-black bg-opacity-95"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="absolute inset-0 bg-dark-bg opacity-98 z-0"></div>
          
          {/* Decorative backgrounds with NEW colors */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
            <div className="absolute top-[-10%] right-[-10%] w-96 h-96 rounded-full bg-primary-pink/5 blur-[120px]" />
            <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-accent-cyan/5 blur-[150px]" />
            <div className="absolute top-[40%] left-[60%] w-80 h-80 rounded-full bg-secondary-purple/5 blur-[130px]" />
          </div>
          
          {/* Close button */}
          <motion.button
            className="fixed top-6 right-6 text-white p-3 rounded-full bg-gray-700/70 border border-white/15 shadow-lg hover:bg-primary-pink/30 transition-all duration-300 z-50"
            onClick={onClose}
            whileTap={{ scale: 0.9 }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </motion.button>
          
          {/* Logo at the top */}
          <motion.div
            className="fixed top-6 left-6 z-20" 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <img 
              src="/gaming-plus-kfupm-logo.png"
              alt="Gaming Plus KFUPM Logo" 
              className="h-10 "
            />
          </motion.div>
          
          {/* Menu content with Arabic font support */}
          <div className="w-full h-full flex flex-col pt-24 pb-20 px-4 sm:px-8 relative z-10 overflow-y-auto overscroll-contain">
            <motion.h3
              className={`text-base uppercase tracking-wider text-white mb-4 mx-1 text-center font-bold ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              {t('nav.mainNavigation')}
            </motion.h3>

            <motion.div 
              className="w-full max-w-md mx-auto flex flex-col gap-4 mt-4"
              initial="closed"
              animate="open"
              variants={{
                open: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } },
                closed: {}
              }}
            >
              {links.map((link, index) => {
                const isActive = activeSection === link.id;
                const resolvedHref = resolveNavLink(link.href, pathname);
                return (
                  <motion.div
                    key={index}
                    variants={{
                      open: { opacity: 1, y: 0 },
                      closed: { opacity: 0, y: 20 }
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 40 }}
                    className="relative"
                  >
                    <motion.a 
                      href={resolvedHref}
                      onClick={() => closeOnLinkClick(resolvedHref)}
                      className={`block px-5 py-3 rounded-xl text-lg transition-all duration-300 border ${
                        language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                      } ${
                        isActive 
                          ? 'bg-primary-pink/20 border-primary-pink/40 text-white shadow-lg shadow-primary-pink/15' 
                          : 'bg-gray-800/30 border-white/15 text-white hover:bg-gray-700/40 hover:border-white/25'
                      }`}
                      whileHover={{ x: 5, transition: { type: "spring", stiffness: 400 } }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="flex items-center justify-between">
                        <span>{link.title}</span>
                        
                        <motion.svg
                          xmlns="http://www.w3.org/2000/svg" 
                          className={`h-5 w-5 transition-all duration-300 ${isActive ? 'opacity-100' : 'opacity-50'}`} 
                          fill="none" 
                          viewBox="0 0 24 24" 
                          stroke="currentColor"
                          animate={{ x: isActive ? 5 : 0 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </motion.svg>
                      </div>
                      
                      {isActive && (
                        <motion.div
                          layoutId="mobileActiveIndicator" 
                          className="absolute right-0 top-0 h-full w-2 bg-gradient-to-r from-[#cb01b6] to-[#ec0144] rounded-l-full"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.3 }}
                          style={{ boxShadow: "0 0 15px rgba(236, 1, 68, 0.8)" }}
                        />
                      )}
                    </motion.a>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Register Button for Mobile */}
            <motion.div
              className="w-full max-w-md mx-auto mt-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/hackathon"
                  onClick={() => onClose()}
                  className={`block w-full px-6 py-4 text-white text-center text-lg font-bold rounded-2xl shadow-lg shadow-primary-pink/25 transition-all duration-300 ${
                    language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                  }`}
                  style={{
                    background: 'linear-gradient(135deg, #cb01b6 0%, #ec0144 100%)'
                  }}
                >
                  {language === 'ar' ? 'تسجيل' : 'Register'}
                </Link>
              </motion.div>
            </motion.div>

            {/* Mobile Language Switcher */}
            <motion.div
              className="w-full max-w-md mx-auto mt-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <LanguageSwitcher mobile={true} />
            </motion.div>
            
            {/* Contact info with Arabic font support */}
            <motion.h3
              className={`text-sm uppercase tracking-wider text-gray-300 mt-4 mb-2 mx-1 text-center font-bold ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              {t('footer.contactUs')}
            </motion.h3>
              
            <motion.div
              className="flex justify-center gap-3 mt-8 pt-4 flex-wrap"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >            <a href="https://x.com/KFUPMGaming" className="p-2.5 rounded-full bg-gray-800/30 backdrop-blur-sm border border-white/10 hover:bg-paradise/20 transition-all duration-300" aria-label="Twitter" target="_blank" rel="noopener noreferrer">
                <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor" className="text-gray-400" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
            </a>
            <a href="https://www.instagram.com/kfupmgaming/" className="p-2.5 rounded-full bg-gray-800/30 backdrop-blur-sm border border-white/10 hover:bg-paradise/20 transition-all duration-300" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor" className="text-gray-400" aria-hidden="true">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
            </a>
            <a href="https://www.tiktok.com/@kfupmgaming" className="p-2.5 rounded-full bg-gray-800/30 backdrop-blur-sm border border-white/10 hover:bg-paradise/20 transition-all duration-300" aria-label="TikTok" target="_blank" rel="noopener noreferrer">
                <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor" className="text-gray-400" aria-hidden="true">
                    <path d="M12.525.005h3.007a6.46 6.46 0 0 0 1.527 3.398 6.473 6.473 0 0 0 3.101 1.952v3.2a9.7 9.7 0 0 1-3.9-.958v6.364a6.005 6.005 0 1 1-5.874-5.998v3.227a2.767 2.767 0 1 0 2.747 2.747V.005Z"/>
                </svg>
            </a>
            <a href="https://www.linkedin.com/company/kfupmgaming" className="p-2.5 rounded-full bg-gray-800/30 backdrop-blur-sm border border-white/10 hover:bg-paradise/20 transition-all duration-300" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
                <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor" className="text-gray-400" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                </svg>
            </a>
            <a href="mailto:info@gamingplus.gg" className="p-2.5 rounded-full bg-gray-800/30 backdrop-blur-sm border border-white/10 hover:bg-paradise/20 transition-all duration-300" aria-label="Email">
                <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400" aria-hidden="true">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
            </a>
            </motion.div>
              {/* Copyright with Arabic font support */}
            <motion.div 
              className={`text-center text-xs text-gray-500 mt-4 ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              {t('footer.copyright')}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

import { useNavigation } from '../hooks/useNavigation';

// Helper function to resolve navigation links based on current page
const resolveNavLink = (href: string, pathname: string): string => {
  // If it's an anchor link and we're not on the landing page, prepend landing page path
  if (href.startsWith('#')) {
    const isLandingPage = pathname === '/' || pathname === '' || pathname === '/LandPage';
    return isLandingPage ? href : `/LandPage${href}`;
  }
  return href;
};

// Main Header component with NEW colors and Arabic font support
export default function Header() {
  const { navLinks, activeSection, isMenuOpen, toggleMenu } = useNavigation();
  const { language } = useLanguage();
  const pathname = usePathname();
  
  return (
    <>
      {/* Desktop Header */}
      <header className="hidden lg:block fixed w-full top-0 z-50 bg-dark-bg/90 backdrop-blur-md shadow-md shadow-primary-pink/10">
        <div className="container mx-auto px-4 py-2 flex items-center justify-between relative">
          <Logo />
          
          {/* Desktop Navigation with Arabic font support */}
          <nav className="absolute left-1/2 -translate-x-1/2 inset-y-0 flex items-center gap-2 xl:gap-3">
            {navLinks.map((link, index) => {
              const isActive = activeSection === link.id;
              const resolvedHref = resolveNavLink(link.href, pathname);
              return (
                <Link 
                  key={index}
                  href={resolvedHref}
                  className={`text-xs relative px-2 py-1 rounded-md transition-all duration-300 ${
                    language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                  } ${
                    isActive 
                      ? 'text-white bg-primary-pink/20' 
                      : 'text-white hover:text-primary-pink hover:bg-gray-800/50'
                  }`}
                >
                  <span className="relative z-10">{link.title}</span>
                  
                  {isActive && (
                    <motion.span 
                      layoutId="activeNavIndicator"
                      className="absolute bottom-[-3px] left-0 w-full h-[2px] bg-gradient-to-r from-[#cb01b6] to-[#ec0144] rounded-full"
                      style={{
                        boxShadow: '0 0 8px rgba(236, 1, 68, 0.7)'
                      }}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  
                  {isActive && (
                    <motion.span
                      className="absolute inset-0 rounded-md bg-primary-pink/10"
                      initial={{ opacity: 0 }}
                      animate={{ 
                        opacity: 0.5
                      }}
                      transition={{
                        repeat: Infinity,
                        repeatType: "mirror",
                        duration: 1,
                        ease: "easeInOut"
                      }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 xl:gap-3">
            <AccountMenu />
            {/* Register Button */}
            <motion.div
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              <Link
                href="/hackathon"
                className={`px-4 py-3 rounded-full text-sm font-semibold text-white shadow-lg shadow-primary-pink/30 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-pink/60 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent ${
                  language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                }`}
                style={{
                  background: 'linear-gradient(135deg, #cb01b6 0%, #ec0144 100%)'
                }}
              >
                {language === 'ar' ? 'تسجيل' : 'Register'}
              </Link>
            </motion.div>
            <LanguageSwitcher />
          </div>
        </div>
      </header>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-3 right-3 z-50 flex items-center gap-2">
        <AccountMenu />
        <motion.button 
          className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-900/80 text-white border border-white/20 backdrop-blur-sm shadow-lg hover:bg-primary-pink/20 hover:border-primary-pink/30 hover:text-white transition-all duration-300 relative overflow-hidden group"
          onClick={() => toggleMenu()}
          aria-label="Toggle Menu"
          whileTap={{ scale: 0.9 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
          <span className="absolute inset-0 bg-gradient-to-tr from-primary-pink/0 via-primary-pink/0 to-primary-pink/0 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
          
          <motion.div
            initial={{ rotate: 0 }}
            whileHover={{ rotate: 180 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            <FaBars size={18} />
          </motion.div>
        </motion.button>
      </div>

      <MobileMenu 
        isOpen={isMenuOpen} 
        links={navLinks} 
        activeSection={activeSection} 
        onClose={() => toggleMenu(false)}
        pathname={pathname}
      />
    </>
  );
}
