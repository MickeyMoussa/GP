"use client";

import Link from 'next/link';
import { FaBars } from 'react-icons/fa';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Logo component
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
          className="fixed inset-0 z-40 bg-dark-bg/80 backdrop-blur-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Decorative backgrounds */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
            <div className="absolute top-[-10%] right-[-10%] w-96 h-96 rounded-full bg-paradise/5 blur-[120px]" />
            <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-content-blue/5 blur-[150px]" />
          </div>
          
          {/* Close button */}
          <motion.button
            className="absolute top-6 right-6 text-white p-3 rounded-full bg-gray-800/50 backdrop-blur-sm border border-white/10 shadow-lg hover:bg-paradise/20 transition-all duration-300 z-50"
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
            className="absolute top-6 left-6" 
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
            {/* Menu content with staggered animation - ensuring all options are shown */}
          <div className="h-full flex flex-col pt-24 pb-16 px-4 sm:px-8 overflow-y-auto">            {/* Category heading */}
            <motion.h3
              className="text-sm uppercase tracking-wider text-gray-400 mb-2 mx-1 font-cairo"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              التنقل الرئيسي
            </motion.h3>
            
            <motion.div 
              className="w-full max-w-md mx-auto flex flex-col gap-2"
              initial="closed"
              animate="open"
              variants={{
                open: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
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
                      onClick={() => closeOnLinkClick(link.href)}
                      className={`block px-5 py-3 rounded-xl text-lg font-cairo backdrop-blur-sm transition-all duration-300 border ${
                        isActive 
                          ? 'bg-paradise/15 border-paradise/30 text-white shadow-lg shadow-paradise/10' 
                          : 'bg-gray-800/20 border-white/10 text-gray-100 hover:bg-gray-700/30 hover:border-white/20'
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
                        <motion.div 
                          layoutId="mobileActiveIndicator" 
                          className="absolute right-0 top-0 h-full w-1 bg-paradise rounded-l-full"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.3 }}
                          style={{ boxShadow: "0 0 10px rgba(239, 58, 93, 0.7)" }}
                        />
                      )}
                    </motion.a>
                  </motion.div>
                );
              })}
            </motion.div>
              {/* Quick Links Section */}
            
            
            
            
            {/* Social links at bottom */}            {/* Contact info */}
            <motion.h3
              className="text-sm uppercase tracking-wider text-gray-400 mt-4 mb-2 mx-1 font-cairo text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              تواصل معنا
            </motion.h3>
            
            <motion.div
              className="mt-auto flex justify-center gap-3 pt-2 flex-wrap"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <a href="https://x.com/KFUPMGaming" className="p-2.5 rounded-full bg-gray-800/30 backdrop-blur-sm border border-white/10 hover:bg-paradise/20 transition-all duration-300" aria-label="Twitter">
                <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor" className="text-gray-400" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="#" className="p-2.5 rounded-full bg-gray-800/30 backdrop-blur-sm border border-white/10 hover:bg-paradise/20 transition-all duration-300" aria-label="Instagram">
                <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor" className="text-gray-400" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a href="#" className="p-2.5 rounded-full bg-gray-800/30 backdrop-blur-sm border border-white/10 hover:bg-paradise/20 transition-all duration-300" aria-label="Discord">
                <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor" className="text-gray-400" aria-hidden="true">
                  <path d="M20.317 4.492c-1.53-.69-3.17-1.2-4.885-1.49a.075.075 0 0 0-.079.036c-.21.39-.444.898-.608 1.297a19.82 19.82 0 0 0-5.974 0 12.733 12.733 0 0 0-.617-1.297.077.077 0 0 0-.079-.036c-1.714.29-3.354.8-4.885 1.491a.07.07 0 0 0-.032.027C.533 9.093-.32 13.555.099 17.961a.08.08 0 0 0 .031.055 20.03 20.03 0 0 0 5.993 2.98.078.078 0 0 0 .084-.026 13.83 13.83 0 0 0 1.226-1.963.074.074 0 0 0-.041-.104 13.201 13.201 0 0 1-1.872-.878.075.075 0 0 1-.008-.125c.126-.093.252-.19.372-.287a.075.075 0 0 1 .078-.01c3.927 1.764 8.18 1.764 12.061 0a.075.075 0 0 1 .079.009c.12.098.245.195.372.288a.075.075 0 0 1-.006.125c-.598.344-1.22.635-1.873.877a.075.075 0 0 0-.041.105c.36.687.772 1.341 1.225 1.962a.077.077 0 0 0 .084.028 19.963 19.963 0 0 0 6-2.981.076.076 0 0 0 .032-.055c.5-5.094-.838-9.52-3.549-13.442a.06.06 0 0 0-.031-.028zM8.02 15.278c-1.182 0-2.157-1.069-2.157-2.38 0-1.312.956-2.38 2.157-2.38 1.21 0 2.176 1.077 2.157 2.38 0 1.312-.956 2.38-2.157 2.38zm7.975 0c-1.183 0-2.157-1.069-2.157-2.38 0-1.312.955-2.38 2.157-2.38 1.21 0 2.176 1.077 2.157 2.38 0 1.312-.946 2.38-2.157 2.38z"/>
                </svg>
              </a>
              <a href="#" className="p-2.5 rounded-full bg-gray-800/30 backdrop-blur-sm border border-white/10 hover:bg-paradise/20 transition-all duration-300" aria-label="YouTube">
                <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor" className="text-gray-400" aria-hidden="true">
                  <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
                </svg>
              </a>
              <a href="mailto:contact@gamingplus.sa" className="p-2.5 rounded-full bg-gray-800/30 backdrop-blur-sm border border-white/10 hover:bg-paradise/20 transition-all duration-300" aria-label="Email">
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
              © {new Date().getFullYear()} قيمنق+ KFUPM. جميع الحقوق محفوظة
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Main Header component
export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("hero");
  
  // Function to toggle the mobile menu
  const toggleMenu = (isOpen?: boolean) => {
    setIsMenuOpen(isOpen !== undefined ? isOpen : !isMenuOpen);
  };
    const navLinks = [
    { title: "الرئيسية", href: "/", id: "hero" },
    { title: "من نحن", href: "#about", id: "about" },
    { title: "لماذا قيمنق+ ؟", href: "#why-gaming", id: "why-gaming" },
    { title: "أهداف الحدث", href: "#event-goals", id: "event-goals" },
    { title: "المسارات", href: "#game-dev", id: "game-dev" },
    { title: "تواصل", href: "#contact", id: "contact" },
  ];
  // Enhanced scroll event handler to update progress and active section
  useEffect(() => {
    // Make sure we're running in the browser environment only
    if (typeof window === 'undefined') return;
    
    // Define a more accurate threshold for section detection
    const SECTION_THRESHOLD = 100; // pixels from top of viewport
    const SECTION_VISIBILITY_THRESHOLD = 0.3; // 30% of section height must be visible
    
    // Function to calculate which section is most visible in the viewport
    const calculateMostVisibleSection = () => {
      const sections = navLinks.map(link => link.id);
      let maxVisibility = -1;
      let mostVisibleSection = null;
      
      sections.forEach(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          const windowHeight = window.innerHeight;
          
          // Calculate how much of the section is visible in the viewport
          const visibleTop = Math.max(0, rect.top);
          const visibleBottom = Math.min(windowHeight, rect.bottom);
          const visibleHeight = Math.max(0, visibleBottom - visibleTop);
          const sectionHeight = rect.height;
          
          // Calculate visibility ratio (0 to 1)
          const visibilityRatio = sectionHeight > 0 ? visibleHeight / sectionHeight : 0;
          
          // Consider sections near the top more important
          const topProximityBonus = rect.top <= SECTION_THRESHOLD ? 0.3 : 0;
          const adjustedVisibility = visibilityRatio + topProximityBonus;
          
          if (adjustedVisibility > maxVisibility) {
            maxVisibility = adjustedVisibility;
            mostVisibleSection = section;
          }
        }
      });
      
      return mostVisibleSection;
    };
    
    const handleScroll = () => {
      // Calculate scroll progress
      const scrollTop = window.scrollY;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = Math.max(0, Math.min(100, (scrollTop / scrollHeight) * 100));
      setScrollProgress(progress);
      
      // Handle edge cases first
      if (scrollTop < 50) {
        // At the top of the page
        setActiveSection("hero");
        return;
      }
      
      if (scrollTop + window.innerHeight >= document.documentElement.scrollHeight - 50) {
        // At the bottom of the page
        setActiveSection(navLinks[navLinks.length - 1].id);
        return;
      }
      
      // Find the most visible section
      const visibleSection = calculateMostVisibleSection();
      if (visibleSection) {
        setActiveSection(visibleSection);
      }
    };
    
    // Add scroll listener with throttling for better performance
    let lastScrollTime = 0;
    const throttledScroll = () => {
      const now = Date.now();
      if (now - lastScrollTime > 100) { // 100ms throttling
        lastScrollTime = now;
        handleScroll();
      }
    };
    
    window.addEventListener('scroll', throttledScroll, { passive: true });
    
    // Initial call to set initial values after a brief delay to ensure DOM is ready
    const timeoutId = setTimeout(() => {
      handleScroll();
    }, 100);
    
    // Clean up
    return () => {
      window.removeEventListener('scroll', throttledScroll);
      clearTimeout(timeoutId);
    };
  }, [navLinks]);
  return (    <header className="fixed w-full top-0 z-50 bg-dark-bg/90 backdrop-blur-md shadow-md shadow-paradise/10">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Logo />        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-3 lg:gap-5">
          {navLinks.map((link, index) => {
            const isActive = activeSection === link.id;
            return (
              <Link 
                key={index}
                href={link.href}
                className={`font-cairo text-sm relative px-2 py-1 rounded-md transition-all duration-300 ${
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
                
                {/* Background glow for active item */}                {isActive && (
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
        </nav>{/* Mobile Menu Button */}        <motion.button 
          className="md:hidden flex items-center justify-center w-10 h-10 rounded-full bg-gray-800/60 text-white border border-white/10 backdrop-blur-sm shadow-lg hover:bg-paradise/20 hover:border-paradise/30 hover:text-white transition-all duration-300 relative overflow-hidden group"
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
            <FaBars size={16} />
          </motion.div>
        </motion.button></div>      {/* No progress tracker - removed as requested */}        {/* Mobile Navigation - pass the actual activeSection and close handler */}
      <MobileMenu 
        isOpen={isMenuOpen} 
        links={navLinks} 
        activeSection={activeSection} 
        onClose={() => toggleMenu(false)} 
      />
    </header>
  );
}
