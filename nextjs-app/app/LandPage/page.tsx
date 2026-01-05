'use client';

import { useEffect, useState } from 'react';
import Head from 'next/head';
import Script from 'next/script';
import Link from 'next/link';
import { motion, type Variants } from 'framer-motion';

import Header from '../../components/Header';
import Hero from '../../components/Hero';
import Features from '../../components/Features';
import About from '../../components/About';
import Stats from '../../components/Stats';
import CTA from '../../components/CTA';
import Footer from '../../components/Footer';
import ScrollToTop from '../../components/ScrollToTop';
import BackgroundParticlesClient from '../../components/BackgroundParticlesClient';

import FlipCountdown from '../../components/FlipCountdown';
import SavvyMasterclass from '../../components/SavvyMasterclass';
import { useTranslation, translations } from '../../hooks/useLanguage';

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export default function LandingPage() {
  const [showContent, setShowContent] = useState(false);
  const { t, language } = useTranslation(); // "ar" | "en" from your toggle
  const fontClass = language === 'ar' ? 'font-mokhtar' : 'font-sinter';
  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: easeOutCubic },
    },
  };

  // Reveal content after passing hero
  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > window.innerHeight * 0.7) setShowContent(true);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Smooth in-page anchors
  useEffect(() => {
    const onAnchorClick = (e: any) => {
      const el = (e.target as HTMLElement).closest('a');
      if (!el) return;
      const href = el.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (!target) return;
      const top = target.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top - 50, behavior: 'smooth' });
      if (href !== '#hero') setShowContent(true);
    };
    document.addEventListener('click', onAnchorClick);
    return () => document.removeEventListener('click', onAnchorClick);
  }, []);

  return (
    <>
      <Head>
        <title>Gaming+ - Landing Page</title>
        <meta
          name="description"
          content="انضم إلى Gaming+ - اكتشف البطولات، ورش العمل، والمؤتمرات في صناعة الألعاب الإلكترونية."
        />
        <link rel="canonical" href="https://gamingplus.gg/LandPage" />
        <meta name="google-site-verification" content="_HAgSjl-gFJy7c_SbQhH-zZfjBZ3eKO5YHq2hcWkQ2w" />
      </Head>

      {/* JSON-LD with Next <Script> (no TS cleanup issues) */}
      <Script id="event-jsonld" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Event',
          name: 'Gaming+',
          description:
            'الحدث الاحترافي الأول من نوعه للألعاب الإلكترونية في المملكة العربية السعودية',
          startDate: '2025-12-01T09:00:00+03:00',
          endDate: '2025-12-03T18:00:00+03:00',
          eventStatus: 'https://schema.org/EventScheduled',
          eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
          location: {
            '@type': 'Place',
            name: 'جامعة الملك فهد للبترول والمعادن',
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'KFUPM',
              addressLocality: 'الظهران',
              addressRegion: 'المنطقة الشرقية',
              postalCode: '31261',
              addressCountry: 'SA',
            },
          },
          image: ['https://gamingplus.gg/gaming-plus-kfupm-logo-bg.png'],
          organizer: { '@type': 'Organization', name: 'Gaming+ KFUPM', url: 'https://gamingplus.gg' },
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'SAR',
            availability: 'https://schema.org/InStock',
            url: 'https://gamingplus.gg/LandPage',
          },
        })}
      </Script>

      <div className="min-h-screen relative text-white bg-subtle-glow overflow-x-hidden">
        <header>
          <div className="fixed inset-0 bg-main-gradient z-0" />
          <BackgroundParticlesClient />
        </header>

        <div className="relative z-10 w-full">
          <Header />

          <main role="main" className="w-full overflow-x-hidden">
            {/* Hero */}
            <section id="hero" className="h-screen w-full" aria-label="Hero Section">
              <Hero />
            </section>

            {/* Countdown between Hero and About */}
            <section
              id="event-countdown"
              className={`w-full py-14 px-4 flex flex-col items-center ${fontClass}`}
              aria-label="Countdown"
              translate="no"
            >
              <h2 className="text-3xl md:text-4xl font-extrabold mb-8 gradient-title">
                {t('countdown.title')}
              </h2>

              <FlipCountdown
                size="sm"
                lang={language}
                target={new Date('2026-01-28T00:00:00+03:00')}
                labels={{
                  ar: {
                    days: translations['countdown.days'].ar,
                    hours: translations['countdown.hours'].ar,
                    minutes: translations['countdown.mins'].ar,
                  },
                  en: {
                    days: translations['countdown.days'].en,
                    hours: translations['countdown.hours'].en,
                    minutes: translations['countdown.mins'].en,
                  },
                }}
              />
            </section>

            {/* Savvy Masterclass - separate section under timer */}
            <section
              id="savvy-masterclass"
              className="w-full pt-32 px-4 sm:px-8 lg:px-16"
              aria-label="Savvy Masterclass"
            >
              <motion.div
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
              >
                <SavvyMasterclass />
              </motion.div>
            </section>

            {/* Hackathon Brief highlight */}
            <section
              id="hackathon-brief"
              aria-label="Hackathon Brief"
              className={`w-full overflow-x-hidden px-4 sm:px-8 lg:px-16 py-16 ${fontClass}`}
            >
              <motion.div
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className="relative bg-gray-900/50 backdrop-blur-sm border border-primary-pink/20 rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-12 hover:border-primary-pink/40 transition-all duration-300 space-y-8 shadow-[0_25px_80px_-50px_rgba(0,0,0,0.7)]"
              >
                <div className="space-y-3 text-center">
                  <p className="text-xs uppercase text-white/55">
                    {t('hackathonIntro.briefTitle')}
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                    {t('hackathonBrief.title')}
                  </h2>
                  <p className="text-base sm:text-lg text-white/75 max-w-4xl mx-auto leading-relaxed">
                    {t('hackathonIntro.briefBody')}
                  </p>
                </div>

                <div className="grid gap-4 md:grid-cols-4">
                  {[t('hackathonBrief.stats.days'), t('hackathon.locationValue'), t('hackathonBrief.stats.experts'), t('hackathonBrief.stats.teams')].map(
                    (stat) => (
                      <div
                        key={stat}
                        className="rounded-2xl border border-white/10 bg-white/5 px-5 py-6 text-center text-sm font-semibold text-white/85"
                      >
                        {stat}
                      </div>
                    )
                  )}
                </div>

                <div className="flex justify-center mt-8">
                  <Link
                    href="/hackathon/brief"
                    className="inline-flex h-14 min-w-[240px] items-center justify-center rounded-full bg-gradient-to-r from-[#ec0144] via-[#cb01b6] to-[#ec0144] text-base font-semibold text-white shadow-lg shadow-primary-pink/40 hover:opacity-95 transition px-8"
                  >
                    {t('hackathonIntro.briefButton')}
                  </Link>
                </div>
              </motion.div>
            </section>

            {/* Sections that fade in after scroll */}
            <div
              className={`transition-all duration-1000 w-full ${
                showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
              }`}
            >
              <section id="about" aria-label="About Gaming+" className="w-full overflow-x-hidden">
                <About />
              </section>

              <section id="features" aria-label="Event Features" className="w-full overflow-x-hidden">
                <Features />
              </section>

              <section id="stats" aria-label="Gaming Statistics" className="w-full overflow-x-hidden">
                <Stats />
              </section>

              <section id="cta" aria-label="Call to Action" className="w-full overflow-x-hidden">
                <CTA />
              </section>
            </div>
          </main>

          <footer className="w-full overflow-x-hidden">
            <Footer />
          </footer>

          <ScrollToTop />
        </div>
      </div>
    </>
  );
}
