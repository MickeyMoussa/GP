'use client';

import Link from 'next/link';
import dynamic from 'next/dynamic';

import Header from './Header';
import Hero from './Hero';
import FlipCountdown from './FlipCountdown';
import BackgroundParticlesClient from './BackgroundParticlesClient';
import DeferredRender from './DeferredRender';
import { useTranslation, translations } from '../hooks/useLanguage';

const SavvyMasterclass = dynamic(() => import('./SavvyMasterclass'), {
  loading: () => <div className="min-h-[160px]" aria-hidden="true" />,
});
const EventTournaments = dynamic(() => import('./EventTournaments'), {
  loading: () => <div className="min-h-[160px]" aria-hidden="true" />,
});
const LandingInfo = dynamic(() => import('./LandingInfo'), {
  loading: () => <div className="min-h-[160px]" aria-hidden="true" />,
});
const Features = dynamic(() => import('./Features'), {
  loading: () => <div className="min-h-[160px]" aria-hidden="true" />,
});
const Stats = dynamic(() => import('./Stats'), {
  loading: () => <div className="min-h-[160px]" aria-hidden="true" />,
});
const CTA = dynamic(() => import('./CTA'), {
  loading: () => <div className="min-h-[160px]" aria-hidden="true" />,
});
const Footer = dynamic(() => import('./Footer'), {
  loading: () => <div className="min-h-[120px]" aria-hidden="true" />,
});
const ScrollToTop = dynamic(() => import('./ScrollToTop'), { ssr: false });

export default function LandingPageClient() {
  const { t, language } = useTranslation();
  const fontClass = language === 'ar' ? 'font-mokhtar' : 'font-sinter';

  return (
    <div className="min-h-screen relative text-white bg-subtle-glow overflow-x-clip">
      <header>
        <div className="fixed inset-0 bg-main-gradient z-0" />
        <DeferredRender timeoutMs={1400}>
          <BackgroundParticlesClient />
        </DeferredRender>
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
            <DeferredRender>
              <SavvyMasterclass />
            </DeferredRender>
          </section>

          {/* Event tournaments */}
          <section
            id="event-tournaments"
            className="w-full py-16 px-4 sm:px-8 lg:px-16"
            aria-label="Event Tournaments"
          >
            <DeferredRender>
              <EventTournaments />
            </DeferredRender>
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

          {/* Global Game Jam highlight */}
          <section
            id="global-game-jam"
            aria-label="Global Game Jam"
            className={`w-full px-4 sm:px-8 lg:px-16 pb-16 ${fontClass}`}
          >
            <div className="relative max-w-5xl mx-auto overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-[#2b1322]/96 via-[#180b15]/98 to-[#0f070d]/98 p-5 sm:p-8 md:p-12 shadow-[0_38px_90px_-50px_rgba(236,1,68,0.35)]">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ec0144]/70 via-[#cb01b6]/60 to-transparent" />
              <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_18%_18%,rgba(236,1,68,0.22),transparent_55%)]" />
              <div className="relative z-10 space-y-8">
                <div className="space-y-3 text-center">
                  <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-white/60">
                    <span className="h-px w-8 bg-white/30" />
                    {t('ggj.badge')}
                    <span className="h-px w-8 bg-white/30" />
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                    {t('ggj.title')}
                  </h2>
                  <p className="text-base sm:text-lg text-white/75 max-w-4xl mx-auto leading-relaxed">
                    {t('ggj.subtitle')}
                  </p>
                </div>

                <div className="grid gap-4 md:grid-cols-4">
                  {[
                    { label: t('ggj.date'), value: t('ggj.dateValue') },
                    { label: t('ggj.location'), value: t('ggj.locationValue') },
                    { label: t('ggj.duration'), value: t('ggj.durationValue') },
                    { label: t('ggj.focus'), value: t('ggj.focusValue') },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-white/10 bg-white/5 px-5 py-6 text-center"
                    >
                      <p className="text-xs uppercase tracking-wider text-white/55">
                        {item.label}
                      </p>
                      <p className="mt-2 text-base font-semibold text-white">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex justify-center">
                  <Link
                    href="/ggj"
                    className="inline-flex h-14 min-w-[240px] items-center justify-center rounded-full bg-gradient-to-r from-[#ec0144] via-[#cb01b6] to-[#ec0144] text-base font-semibold text-white shadow-lg shadow-primary-pink/40 hover:opacity-95 transition px-8"
                  >
                    {t('ggj.register')}
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* Sections - no animation */}
          <div className="w-full">
            <section id="about" aria-label="About Gaming+" className="w-full">
              <DeferredRender>
                <LandingInfo centerHeader />
              </DeferredRender>
            </section>

            <section id="features" aria-label="Event Features" className="w-full">
              <DeferredRender>
                <Features />
              </DeferredRender>
            </section>

            <section id="stats" aria-label="Gaming Statistics" className="w-full">
              <DeferredRender>
                <Stats />
              </DeferredRender>
            </section>

            <section id="cta" aria-label="Call to Action" className="w-full">
              <DeferredRender>
                <CTA />
              </DeferredRender>
            </section>
          </div>
        </main>

        <footer className="w-full">
          <DeferredRender>
            <Footer />
          </DeferredRender>
        </footer>

        <DeferredRender timeoutMs={1600}>
          <ScrollToTop />
        </DeferredRender>
      </div>
    </div>
  );
}
