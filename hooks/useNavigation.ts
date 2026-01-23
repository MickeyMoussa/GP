"use client";

import { useEffect, useMemo, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useTranslation } from './useLanguage';

const normalizePath = (path: string) => {
  if (!path) return '/';
  if (path.length > 1 && path.endsWith('/')) {
    return path.slice(0, -1);
  }
  return path;
};

export const useNavigation = () => {
  const { t } = useTranslation();
  const pathname = usePathname();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("hero");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Main navigation links used for the header
  const navLinks = useMemo(
    () => [
      { title: t('nav.home') || 'Home', href: "/", id: "hero" },
      { title: t('nav.leaderboard') || 'Leaderboard', href: "/leaderboard", id: "leaderboard" },
      { title: t('nav.store') || 'Store', href: "/store", id: "store" },
      { title: t('nav.info') || 'Info', href: "/info", id: "info" },
      { title: t('nav.speakers') || 'Speakers', href: "/speakers", id: "speakers" },
      { title: t('nav.sponsors') || 'Sponsors', href: "/sponsers", id: "sponsors" },
      { title: t('nav.members') || 'Members', href: "/Members", id: "members" },
    ],
    [t]
  );

  useEffect(() => {
    if (!pathname) return;
    const normalizedPath = normalizePath(pathname);
    const matchedLink = navLinks.find((link) => {
      if (link.href.startsWith('#')) {
        return false;
      }
      const normalizedHref = normalizePath(link.href);
      if (normalizedHref === '/' || normalizedHref === '/LandPage') {
        return normalizedPath === '/' || normalizedPath === '/LandPage';
      }
      return normalizedPath === normalizedHref || normalizedPath.startsWith(`${normalizedHref}/`);
    });

    setActiveSection(matchedLink ? matchedLink.id : 'hero');
  }, [pathname, navLinks]);

  // Enhanced scroll event handler to update progress only
  useEffect(() => {
    // Make sure we're running in the browser environment only
    if (typeof window === 'undefined') return;
    
    const handleScroll = () => {
      // Calculate scroll progress
      const scrollTop = window.scrollY;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = Math.max(0, Math.min(100, (scrollTop / scrollHeight) * 100));
      setScrollProgress(progress);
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
    const timeoutId = setTimeout(handleScroll, 100);
    
    // Clean up
    return () => {
      window.removeEventListener('scroll', throttledScroll);
      clearTimeout(timeoutId);
    };
  }, []);
  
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
