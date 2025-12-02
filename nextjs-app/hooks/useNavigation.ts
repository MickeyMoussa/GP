"use client";

import { useState, useEffect } from 'react';
import { useTranslation } from './useLanguage';

export const useNavigation = () => {
  const { t } = useTranslation();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("hero");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Main navigation links used for the header
  const navLinks = [
    { title: t('nav.home'), href: "/", id: "hero" },
    { title: t('nav.about'), href: "#about", id: "about" },
    { title: t('nav.whyGaming'), href: "#why-gaming", id: "why-gaming" },
    { title: t('nav.eventGoals'), href: "#event-goals", id: "event-goals" },
    { title: t('nav.tracks'), href: "#game-dev", id: "game-dev" },
    { title: t('nav.contact'), href: "#contact", id: "contact" },
    { title: t('nav.sponsors'), href: "#sponsors", id: "sponsors" },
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
  
  // Function to toggle the mobile menu
  const toggleMenu = (isOpen?: boolean) => {
    setIsMenuOpen(isOpen !== undefined ? isOpen : !isMenuOpen);
  };
  
  return {
    navLinks,
    activeSection,
    scrollProgress,
    isMenuOpen,
    toggleMenu
  };
};
