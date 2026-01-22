'use client';

import { useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';

import Header from './Header';
import Hero from './Hero';
import FlipCountdown from './FlipCountdown';
import BackgroundParticlesClient from './BackgroundParticlesClient';
import DeferredRender from './DeferredRender';
import RegistrationOptions from './RegistrationOptions';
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
  const [showRegistrationModal, setShowRegistrationModal] = useState(false);
  const router = useRouter();

  return (
    <div className="min-h-screen relative text-white bg-subtle-glow overflow-x-clip">
      <header>
        <div className="fixed inset-0 bg-main-gradient z-0" />
      </header>

      <div className="relative z-10 w-full">
        <Header onRegisterClick={() => setShowRegistrationModal(true)} />

        <main role="main" className="w-full">
          {/* Hero */}
          <section id="hero" className="h-screen w-full" aria-label="Hero Section">
            <Hero />
          </section>

          {/* Countdown between Hero and About */}
          <section
            id="event-countdown"
            className={`w-full py-14 px-4 flex flex-col items-center min-h-[400px] ${fontClass}`}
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

          <section
            id="savvy-masterclass"
            className="w-full pt-16 px-4 sm:px-8 lg:px-16"
            aria-label="Savvy Masterclass"
          >
            {/* Registration CTA */}
            <section className="mb-16 w-full min-h-[300px]">
              <div className="max-w-5xl mx-auto relative">
                <div className="relative">
                  <div className="absolute -inset-12 bg-gradient-to-r from-[#ec0144]/30 via-[#cb01b6]/30 to-[#ec0144]/30 rounded-full blur-[120px] opacity-80" />
                  <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1a0a12]/98 via-[#0d0508]/98 to-black/98 border border-white/12 shadow-2xl">
                    <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#ec0144]/50 via-transparent to-[#cb01b6]/30 opacity-40 blur-xl" />
                    <div className="absolute inset-[1px] rounded-3xl bg-gradient-to-br from-[#1a0a12] via-[#0d0508] to-black" />
                    <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_15%_20%,rgba(236,1,68,0.25),transparent_40%),radial-gradient(circle_at_85%_15%,rgba(203,1,182,0.2),transparent_35%)]" />
                    
                    <div className="relative z-10 px-6 py-8 sm:px-10 sm:py-10 md:px-12 md:py-12">
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-[#ec0144]/60 to-transparent" />
                      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-52 h-52 bg-gradient-to-b from-[#ec0144]/40 via-[#cb01b6]/30 to-transparent rounded-full blur-[100px]" />
                      
                      <div className="relative text-center space-y-4 sm:space-y-5">
                        <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500/15 to-emerald-500/10 border border-emerald-400/40 px-4 py-1.5 backdrop-blur-sm shadow-lg shadow-emerald-500/20">
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
                          </span>
                          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-emerald-300 drop-shadow-[0_0_8px_rgba(52,211,153,0.6)]">
                            {t('countdown.registrationOpen')}
                          </span>
                        </div>
                        
                        <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-white leading-[1.1] tracking-tight">
                          {t('countdown.registerDesc')}
                        </h3>
                        
                        <div className="pt-1 sm:pt-2">
                          <button
                            onClick={() => setShowRegistrationModal(true)}
                            className="group relative inline-flex items-center justify-center gap-2.5 px-8 py-3.5 sm:px-10 sm:py-4 rounded-full font-bold text-sm sm:text-base text-white overflow-hidden transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                          >
                            <div className="absolute inset-0 bg-gradient-to-r from-[#ec0144] via-[#ff1a5c] to-[#cb01b6] transition-all duration-300" />
                            <div className="absolute inset-0 bg-gradient-to-r from-[#ff3370] to-[#e01bd1] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12" />
                            <div className="absolute -inset-1 bg-gradient-to-r from-[#ec0144] via-[#cb01b6] to-[#ec0144] rounded-full blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
                            
                            <span className="relative z-10 font-extrabold drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                              {t('countdown.registerNow')}
                            </span>
                            <svg
                              className={`relative z-10 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] ${language === 'ar' ? 'rotate-180' : ''}`}
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={3}
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <DeferredRender>
              <SavvyMasterclass />
            </DeferredRender>
          </section>

          <section
            id="event-tournaments"
            className="w-full py-16 px-4 sm:px-8 lg:px-16"
            aria-label="Event Tournaments"
          >
            <DeferredRender>
              <EventTournaments />
            </DeferredRender>
          </section>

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

        {showRegistrationModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md overflow-y-auto">
            <div className="absolute inset-0" onClick={() => setShowRegistrationModal(false)} />

            <div className="relative z-10 w-full max-w-5xl my-auto overflow-y-auto max-h-[90vh] rounded-[28px] border border-white/12 bg-gradient-to-br from-[#13060c]/98 via-[#0c0509]/98 to-black/98 p-6 sm:p-10 shadow-[0_38px_110px_-48px_rgba(236,1,68,0.65)]">
              <div
                className="absolute inset-0 opacity-70"
                aria-hidden
                style={{
                  background:
                    'radial-gradient(circle at 20% 18%, rgba(236,1,68,0.18), transparent 40%), radial-gradient(circle at 82% 10%, rgba(203,1,182,0.16), transparent 38%), radial-gradient(circle at 50% 88%, rgba(236,1,68,0.12), transparent 36%)',
                }}
              />
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" aria-hidden />

              <button
                onClick={() => setShowRegistrationModal(false)}
                className="absolute top-4 right-4 rounded-full p-2 text-white/70 transition hover:bg-white/10 hover:text-white"
                aria-label={language === 'ar' ? 'إغلاق النافذة' : 'Close modal'}
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M6 18L18 6" />
                </svg>
              </button>

              <div className="relative text-center space-y-3 mb-10">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white">
                  {language === 'ar' ? 'اختر وجهتك التالية' : 'Choose your next step'}
                </h2>
                <p className="text-sm sm:text-base text-white/70">
                  {language === 'ar'
                    ? 'اختر المسار الذي يناسبك للمتابعة'
                    : 'Pick the experience you want to join.'}
                </p>
              </div>

              <RegistrationOptions
                language={language}
                router={router}
                closeModal={() => setShowRegistrationModal(false)}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
