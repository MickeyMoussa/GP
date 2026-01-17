'use client';

import Head from 'next/head';
import Script from 'next/script';
import Link from 'next/link';

import Header from '../../components/Header';
import Hero from '../../components/Hero';
import Features from '../../components/Features';
import InfoContent from '../../components/InfoContent';
import Stats from '../../components/Stats';
import CTA from '../../components/CTA';
import Footer from '../../components/Footer';
import ScrollToTop from '../../components/ScrollToTop';
import BackgroundParticlesClient from '../../components/BackgroundParticlesClient';

import FlipCountdown from '../../components/FlipCountdown';
import SavvyMasterclass from '../../components/SavvyMasterclass';
import EventTournaments from '../../components/EventTournaments';
import { useTranslation, translations } from '../../hooks/useLanguage';

export default function LandingPage() {
  const { t, language } = useTranslation();
  const fontClass = language === 'ar' ? 'font-mokhtar' : 'font-sinter';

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

      <div className="min-h-screen relative text-white bg-subtle-glow overflow-x-clip">
        <header>
          <div className="fixed inset-0 bg-main-gradient z-0" />
          <BackgroundParticlesClient />
        </header>

        <div className="relative z-10 w-full">
          <Header />

          <main role="main" className="w-full">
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
              <SavvyMasterclass />
            </section>

            {/* Event tournaments */}
            <section
              id="event-tournaments"
              className="w-full py-16 px-4 sm:px-8 lg:px-16"
              aria-label="Event Tournaments"
            >
              <EventTournaments />
            </section>

            {/* Hackathon Brief highlight */}
            <section
              id="hackathon-brief"
              aria-label="Hackathon Brief"
              className={`w-full px-4 sm:px-8 lg:px-16 py-16 ${fontClass}`}
            >
              <div className="relative max-w-5xl mx-auto overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-[#2b1322]/96 via-[#180b15]/98 to-[#0f070d]/98 p-5 sm:p-8 md:p-12 shadow-[0_38px_90px_-50px_rgba(236,1,68,0.35)]">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ec0144]/70 via-[#cb01b6]/60 to-transparent" />
                <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_18%_18%,rgba(236,1,68,0.22),transparent_55%)]" />
                <div className="relative z-10 space-y-8">
                  <div className="space-y-3 text-center">
                  <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                    {t('hackathonIntro.briefTitle')}
                  </h2>
                  <p className="text-base sm:text-lg text-white/75 max-w-4xl mx-auto leading-relaxed">
                    {t('hackathonIntro.briefBody')}
                  </p>
                </div>

                {/* Three focus points */}
                  <div className="grid gap-4 md:grid-cols-3">
                    {[t('hackathonBrief.focus1'), t('hackathonBrief.focus2'), t('hackathonBrief.focus3')].map(
                      (point, idx) => (
                        <div
                          key={idx}
                          className="rounded-2xl border border-white/10 bg-white/5 px-5 py-6 text-center text-sm font-semibold text-white/85"
                        >
                          {point}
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
                </div>
              </div>
            </section>

            {/* Sections - no animation */}
            <div className="w-full">
              <section id="about" aria-label="About Gaming+" className="w-full">
                <InfoContent centerHeader variant="summary" />
              </section>

              <section id="features" aria-label="Event Features" className="w-full">
                <Features />
              </section>

              <section id="stats" aria-label="Gaming Statistics" className="w-full">
                <Stats />
              </section>

              <section id="cta" aria-label="Call to Action" className="w-full">
                <CTA />
              </section>
            </div>
          </main>

          <footer className="w-full">
            <Footer />
          </footer>

          <ScrollToTop />
        </div>
      </div>
    </>
  );
}
