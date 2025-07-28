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
import Head from 'next/head';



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

  // Add structured data for the event
  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Event",
      "name": "Gaming+ | الحدث الاحترافي الأول للألعاب",
      "description": "الحدث الاحترافي الأول من نوعه للألعاب الإلكترونية في المملكة العربية السعودية",
      "startDate": "2025-12-01T09:00:00+03:00",
      "endDate": "2025-12-03T18:00:00+03:00",
      "eventStatus": "https://schema.org/EventScheduled",
      "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
      "location": {
        "@type": "Place",
        "name": "جامعة الملك فهد للبترول والمعادن",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "KFUPM",
          "addressLocality": "الظهران",
          "addressRegion": "المنطقة الشرقية",
          "postalCode": "31261",
          "addressCountry": "SA"
        }
      },
      "image": [
        "https://gamingplus.gg/gaming-plus-kfupm-logo.png"
      ],
      "organizer": {
        "@type": "Organization",
        "name": "Gaming+ KFUPM",
        "url": "https://gamingplus.gg"
      },
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "SAR",
        "availability": "https://schema.org/InStock",
        "url": "https://gamingplus.gg/LandPage"
      }
    });
    document.head.appendChild(script);
    
    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return (
    <><Head>
      <title>Gaming+ - Landing Page</title>
      <meta
        name='description'
        content='انضم إلى Gaming+ - اكتشف البطولات، ورش العمل، والمؤتمرات في صناعة الألعاب الإلكترونية.' />
      <link rel='canonical' href='https://gamingplus.gg/LandPage' />
      <meta name="google-site-verification" content="_HAgSjl-gFJy7c_SbQhH-zZfjBZ3eKO5YHq2hcWkQ2w" />
      <meta property='og:title' content='Gaming+ - Landing Page' />
      <meta
        property='og:description'
        content='اكتشف فعاليات Gaming+، البطولات وورش العمل.' />
      <meta property='og:url' content='https://gamingplus.gg/LandPage' />
      <meta property='og:image' content='/gaming-plus-kfupm-logo.png' />
      <meta name='twitter:card' content='summary_large_image' />
      <meta name='twitter:title' content='Gaming+ - Landing Page' />
      <meta
        name='twitter:description'
        content='انضم إلى Gaming+ - اكتشف الفعاليات والبطولات وورش العمل.' />
      <meta name='twitter:image' content='/gaming-plus-kfupm-logo.png' />
    </Head>
    <LanguageProvider>
        <div className="min-h-screen relative text-white bg-subtle-glow">
          {/* SEO-friendly page structure with semantic HTML */}
          <header>
            <div className="fixed inset-0 bg-main-gradient z-0"></div>
            <BackgroundParticles />
          </header>

          {/* Content */}
          <div className="relative z-10">
            <Header />
            <main role="main">
              {/* Hero section with full height */}
              <section id="hero" className="h-screen" aria-label="Hero Section">
                <Hero />
              </section>

              {/* Animated content sections that appear on scroll */}
              <div
                className={`transition-all duration-1000 ${showContent
                    ? 'opacity-100 transform translate-y-0'
                    : 'opacity-0 transform translate-y-20'}`}
              >
                <section id="about" aria-label="About Gaming+">
                  <About />
                </section>
                <section id="features" aria-label="Event Features">
                  <Features />
                </section>
                <section id="stats" aria-label="Gaming Statistics">
                  <Stats />
                </section>
                <section id="cta" aria-label="Call to Action">
                  <CTA />
                </section>
              </div>
            </main>
            <footer>
              <Footer />
            </footer>
            <ScrollToTop />
          </div>
        </div>
      </LanguageProvider></>
  );
}