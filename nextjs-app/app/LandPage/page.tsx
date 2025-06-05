'use client';

import { useState, useEffect } from 'react';
import Header from '../../components/Header';
import Hero from '../../components/Hero';
import Features from '../../components/Features';
import About from '../../components/About';
import Stats from '../../components/Stats';
import CTA from '../../components/CTA';
import Footer from '../../components/Footer';
import ScrollToTop from '../../components/ScrollToTop';
import BackgroundParticles from '../../components/BackgroundParticles';
import { LanguageProvider } from '../../hooks/useLanguage';

export default function LandingPage() {
  const [scrollPosition, setScrollPosition] = useState(0);
  const [showContent, setShowContent] = useState(false);
  const heroHeight = 100; // 100vh

  // Handle scroll position and show content after hero section
  useEffect(() => {
    const handleScroll = () => {
      const position = window.scrollY;
      setScrollPosition(position);
      
      // If scrolled past hero section (minus some threshold to trigger earlier)
      if (position > window.innerHeight * 0.7) {
        setShowContent(true);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scrolling for anchor links
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchorLink = target.closest('a');
      
      if (!anchorLink) return;
      
      const href = anchorLink.getAttribute('href');
      if (!href?.startsWith('#')) return;
      
      e.preventDefault();
      const targetElement = document.querySelector(href);
      if (!targetElement) {
        console.warn(`Target element not found for ${href}`);
        return;
      }
      
      // Get the offset position of the target element
      const offsetTop = targetElement.getBoundingClientRect().top + window.scrollY;
        // Scroll with a fixed offset to account for fixed header
      window.scrollTo({
        top: offsetTop - 50, // Reduced to account for smaller navbar
        behavior: 'smooth'
      });
      
      // If clicking to view content, ensure it's visible
      if (href !== '#hero') {
        setShowContent(true);
      }
    };
    
    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);  }, []);

  return (
    <LanguageProvider>
      <div className="min-h-screen relative text-white bg-subtle-glow">
        {/* Gradient background */}
        <div className="fixed inset-0 bg-main-gradient z-0"></div>
        <BackgroundParticles />
        
        {/* Content */}
        <div className="relative z-10">
          <Header />
          <main>
            {/* Hero section with full height */}
            <div id="hero" className="h-screen">
              <Hero />
            </div>
            
            {/* Animated content sections that appear on scroll */}
            <div 
              className={`transition-all duration-1000 ${
                showContent 
                  ? 'opacity-100 transform translate-y-0' 
                  : 'opacity-0 transform translate-y-20'
              }`}
            >
              <About />
              <Features />
              <Stats />
              <CTA />
              <Footer />
            </div>
          </main>
          <ScrollToTop />
        </div>
      </div>
    </LanguageProvider>
  );
}