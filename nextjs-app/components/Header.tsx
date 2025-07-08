"use client";

import Link from 'next/link';
import { FaBars } from 'react-icons/fa';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LanguageSwitcher from './LanguageSwitcher';
import { useTranslation } from '../hooks/useLanguage';

// Logo component - smaller size
const Logo = () => (
  <Link href="/" className="flex items-center group">
    <motion.img 
      src="/gaming-plus-kfupm-logo.png" 
      alt="Gaming Plus KFUPM Logo" 
      className="h-12 w-auto drop-shadow-[0_0_3px_rgba(239,58,93,0.3)] group-hover:drop-shadow-[0_0_8px_rgba(239,58,93,0.5)] transition-all duration-300" 
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 300, damping: 10 }}
    />
  </Link>
);

// Modern mobile navigation menu
const MobileMenu = ({ 
  isOpen, 
  links, 
  activeSection,
  onClose
}: { 
  isOpen: boolean, 
  links: { title: string, href: string, id: string }[],
  activeSection: string,
  onClose: () => void
}) => {
  const { t } = useTranslation();
  // Use a ref for handling click events on links to close menu
  const closeOnLinkClick = (href: string) => {
    // Close the mobile menu
    onClose();
    
    // Handle smooth scrolling for anchor links
    if (href.startsWith('#') && typeof window !== 'undefined') {
      // Add a small timeout to allow the menu to close first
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
          {/* Dark overlay to completely block page content */}
          <div className="absolute inset-0 bg-dark-bg opacity-98 z-0"></div>
          
          {/* Decorative backgrounds */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
            <div className="absolute top-[-10%] right-[-10%] w-96 h-96 rounded-full bg-paradise/5 blur-[120px]" />
            <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-content-blue/5 blur-[150px]" />
          </div>
          
          {/* Close button - fixed position to stay visible during scroll */}
          <motion.button
            className="fixed top-6 right-6 text-white p-3 rounded-full bg-gray-700/70 border border-white/15 shadow-lg hover:bg-paradise/30 transition-all duration-300 z-50"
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
          
          {/* Logo at the top - fixed position */}
          <motion.div
            className="fixed top-6 left-6 z-20" 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <img 
              src="/gaming-plus-kfupm-logo.png" 
              alt="Gaming Plus KFUPM Logo" 
              className="h-10 w-auto"
            />
          </motion.div>
          
          {/* Menu content with scrollable container */}
          <div className="w-full h-full flex flex-col pt-24 pb-20 px-4 sm:px-8 relative z-10 overflow-y-auto overscroll-contain">
            {/* Category heading */}
            <motion.h3
              className="text-base uppercase tracking-wider text-white mb-4 mx-1 font-cairo text-center font-bold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              {t('nav.mainNavigation')}
            </motion.h3><motion.div 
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
                return (
                  <motion.div
                    key={index}
                    variants={{
                      open: { opacity: 1, y: 0 },
                      closed: { opacity: 0, y: 20 }
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 40 }}
                    className="relative"
                  >                    <motion.a 
                      href={link.href}
                      onClick={() => closeOnLinkClick(link.href)}                      className={`block px-5 py-3 rounded-xl text-lg font-cairo transition-all duration-300 border ${
                        isActive 
                          ? 'bg-paradise/20 border-paradise/40 text-white shadow-lg shadow-paradise/15' 
                          : 'bg-gray-800/30 border-white/15 text-white hover:bg-gray-700/40 hover:border-white/25'
                      }`}
                      whileHover={{ x: 5, transition: { type: "spring", stiffness: 400 } }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="flex items-center justify-between">
                        <span>{link.title}</span>
                        
                        {/* Chevron icon */}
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
                      
                      {/* Active indicator - glowing bar */}
                      {isActive && (
                        <motion.div                          layoutId="mobileActiveIndicator" 
                          className="absolute right-0 top-0 h-full w-2 bg-paradise rounded-l-full"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.3 }}
                          style={{ boxShadow: "0 0 15px rgba(239, 58, 93, 0.8)" }}
                        />
                      )}
                    </motion.a>
                  </motion.div>
                );
              })}            </motion.div>
              {/* Quick Links Section */}
              {/* Mobile Language Switcher */}
            <motion.div
              className="w-full max-w-md mx-auto mt-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <LanguageSwitcher mobile={true} />
            </motion.div>
            
            
            
            {/* Social links at bottom */}{/* Contact info */}
            <motion.h3
              className="text-sm uppercase tracking-wider text-gray-300 mt-4 mb-2 mx-1 font-cairo text-center font-bold"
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
                    <path d="M9 12.15v-1.09c-.33-.08-.68-.12-1.05-.12-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5c0-.1-.01-.2-.02-.3v-7.66h2.61c.27 1.3 1.33 2.31 2.66 2.55v-2.52c-1.28 0-2.37-.94-2.55-2.21h-2.72v10.86c0 2.76-2.24 5-5 5s-5-2.24-5-5c0-2.65 2.07-4.81 4.68-4.96v2.43c-1.3.14-2.32 1.24-2.32 2.58 0 1.43 1.16 2.59 2.59 2.59s2.59-1.16 2.59-2.59c-.01-.26-.05-.51-.12-.76z"/>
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
              {/* Copyright */}
            <motion.div 
              className="text-center text-xs text-gray-500 mt-4"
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

// Main Header component
export default function Header() {
  const { navLinks, activeSection, isMenuOpen, toggleMenu } = useNavigation();
  
  return (
    <>
      {/* Desktop Header with smaller navbar */}
      <header className="hidden lg:block fixed w-full top-0 z-50 bg-dark-bg/90 backdrop-blur-md shadow-md shadow-paradise/10">
        <div className="container mx-auto px-4 py-2 flex justify-between items-center">
          <Logo />
          
          {/* Desktop Navigation with smaller text */}
          <nav className="flex items-center gap-2 xl:gap-3">
            {navLinks.map((link, index) => {
              const isActive = activeSection === link.id;
              return (
                <Link 
                  key={index}
                  href={link.href}
                  className={`font-cairo text-xs relative px-2 py-1 rounded-md transition-all duration-300 ${
                    isActive 
                      ? 'text-white bg-paradise/20 font-semibold' 
                      : 'text-white hover:text-paradise hover:bg-gray-800/50'
                  }`}
                >
                  <span className="relative z-10">{link.title}</span>
                  
                  {/* Active indicator */}
                  {isActive && (
                    <motion.span 
                      layoutId="activeNavIndicator"
                      className="absolute bottom-[-3px] left-0 w-full h-[2px] bg-paradise rounded-full"
                      style={{
                        boxShadow: '0 0 8px rgba(239, 58, 93, 0.7)'
                      }}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  
                  {/* Background glow for active item */}
                  {isActive && (
                    <motion.span
                      className="absolute inset-0 rounded-md bg-paradise/10"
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
            
            {/* Desktop Language Switcher */}
            <LanguageSwitcher />
          </nav>
        </div>
      </header>

      {/* Mobile Header - Smaller hamburger button */}
      <div className="lg:hidden fixed top-3 right-3 z-50">
        <motion.button 
          className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-900/80 text-white border border-white/20 backdrop-blur-sm shadow-lg hover:bg-paradise/20 hover:border-paradise/30 hover:text-white transition-all duration-300 relative overflow-hidden group"
          onClick={() => toggleMenu()}
          aria-label="Toggle Menu"
          whileTap={{ scale: 0.9 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
          {/* Background glow effect */}
          <span className="absolute inset-0 bg-gradient-to-tr from-paradise/0 via-paradise/0 to-paradise/0 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
          
          {/* Menu icon */}
          <motion.div
            initial={{ rotate: 0 }}
            whileHover={{ rotate: 180 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            <FaBars size={18} />
          </motion.div>
        </motion.button>
      </div>

      {/* Mobile Navigation */}
      <MobileMenu 
        isOpen={isMenuOpen} 
        links={navLinks} 
        activeSection={activeSection} 
        onClose={() => toggleMenu(false)} 
      />
    </>
  );
}
