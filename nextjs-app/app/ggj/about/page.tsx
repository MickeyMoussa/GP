"use client";

import { useEffect, useState } from "react";
import BackgroundParticlesClient from "../../../components/BackgroundParticlesClient";
import MinimalNavBar from "../../../components/MinimalNavBar";
import { useLanguage, useTranslation } from "@/hooks/useLanguage";
import clsx from "clsx";
import Link from "next/link";

export default function GGJAboutPage() {
  const { language } = useLanguage();
  const { t } = useTranslation();
  const isArabic = language === 'ar';
  const [lowEffectMode, setLowEffectMode] = useState(false);

  const typographyClass = isArabic ? 'font-arabic' : 'font-sinter';
  const cardSurface = lowEffectMode
    ? 'bg-gray-900/80 border border-white/12 shadow-[0_10px_30px_-20px_rgba(0,0,0,0.6)]'
    : 'bg-gray-900/50 backdrop-blur-sm border border-primary-pink/20 shadow-[0_10px_40px_-30px_rgba(0,0,0,0.8)]';

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setLowEffectMode(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  return (
    <main className={`relative min-h-screen text-white bg-subtle-glow overflow-x-hidden ${typographyClass}`} dir={isArabic ? 'rtl' : 'ltr'}>
      <div className="fixed inset-0 bg-main-gradient z-0" />
      <MinimalNavBar />
      {!lowEffectMode && <BackgroundParticlesClient />}

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="mx-auto max-w-4xl space-y-12">
          {/* Hero Section */}
          <header className="space-y-6 text-center">
            <div className="flex justify-center">
              <span className="rounded-full bg-gradient-to-r from-primary-pink/20 to-purple-600/20 border border-primary-pink/30 px-6 py-2 font-semibold uppercase tracking-wide text-primary-pink">
                Global Game Jam 2026
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight bg-gradient-to-r from-white via-primary-pink to-purple-400 bg-clip-text text-transparent">
              {isArabic ? "أكبر حدث لتطوير الألعاب في العالم" : "The World's Largest Game Creation Event"}
            </h1>
            
            <p className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
              {isArabic 
                ? "انضم لأكثر من 100 دولة في تحدي تطوير ألعاب على مدار 48 ساعة. فكرة واحدة، آلاف الألعاب، مجتمع عالمي واحد."
                : "Join 100+ countries in a 48-hour game development challenge. One theme, thousands of games, one global community."}
            </p>
          </header>

          {/* Event Stats */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className={`${cardSurface} rounded-2xl p-6 text-center hover:border-primary-pink/40 transition-all duration-300`}>
              <div className="text-4xl font-bold bg-gradient-to-r from-primary-pink to-purple-500 bg-clip-text text-transparent">48</div>
              <div className="text-white/60 mt-1">{isArabic ? "ساعة من الإبداع" : "Hours of Creation"}</div>
            </div>
            <div className={`${cardSurface} rounded-2xl p-6 text-center hover:border-primary-pink/40 transition-all duration-300`}>
              <div className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">100+</div>
              <div className="text-white/60 mt-1">{isArabic ? "دولة مشاركة" : "Countries"}</div>
            </div>
            <div className={`${cardSurface} rounded-2xl p-6 text-center hover:border-primary-pink/40 transition-all duration-300`}>
              <div className="text-4xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">50K+</div>
              <div className="text-white/60 mt-1">{isArabic ? "مشارك سنوياً" : "Jammers Yearly"}</div>
            </div>
            <div className={`${cardSurface} rounded-2xl p-6 text-center hover:border-primary-pink/40 transition-all duration-300`}>
              <div className="text-4xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">10K+</div>
              <div className="text-white/60 mt-1">{isArabic ? "لعبة تُصنع" : "Games Created"}</div>
            </div>
          </div>

          {/* What is GGJ */}
          <section className={`${cardSurface} rounded-3xl p-8 sm:p-10 space-y-6`}>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-pink to-purple-600 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold">
                {isArabic ? "ما هو Global Game Jam؟" : "What is Global Game Jam?"}
              </h2>
            </div>
            
            <div className="space-y-4 text-white/80 leading-relaxed">
              <p>
                {isArabic 
                  ? "Global Game Jam (GGJ) هو أكبر حدث لتطوير الألعاب في العالم! يُقام سنوياً في نهاية شهر يناير، حيث يجتمع المشاركون في مواقع حول العالم لإنشاء ألعاب في 48 ساعة فقط."
                  : "Global Game Jam (GGJ) is the world's largest game creation event! Taking place annually at the end of January, participants gather at locations around the world to create games in just 48 hours."}
              </p>
              <p>
                {isArabic 
                  ? "يُعلن عن موضوع سري في بداية الحدث، ويتعاون المشاركون - من مبرمجين ومصممين وفنانين وموسيقيين وكتّاب - لتحويل أفكارهم إلى ألعاب قابلة للعب."
                  : "A secret theme is announced at the start, and participants - programmers, designers, artists, musicians, and writers - collaborate to turn their ideas into playable games."}
              </p>
            </div>
          </section>

          {/* Why Join */}
          <section className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-center">
              {isArabic ? "لماذا تشارك في GGJ؟" : "Why Join GGJ?"}
            </h2>
            
            <div className="grid gap-4 sm:grid-cols-2">
              <div className={`${cardSurface} rounded-2xl p-6 space-y-3 hover:border-cyan-500/40 transition-all duration-300`}>
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="font-semibold text-lg">{isArabic ? "تعلّم بالممارسة" : "Learn by Doing"}</h3>
                <p className="text-white/60 text-sm">
                  {isArabic 
                    ? "أفضل طريقة لتعلم تطوير الألعاب هي بصنع لعبة! ستكتسب خبرة عملية قيّمة."
                    : "The best way to learn game development is by making a game! Gain valuable hands-on experience."}
                </p>
              </div>

              <div className={`${cardSurface} rounded-2xl p-6 space-y-3 hover:border-green-500/40 transition-all duration-300`}>
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-lg">{isArabic ? "بناء العلاقات" : "Network & Connect"}</h3>
                <p className="text-white/60 text-sm">
                  {isArabic 
                    ? "تعرّف على مطورين ومصممين وفنانين يشاركونك الشغف. قد تجد شريكك المستقبلي!"
                    : "Meet developers, designers, and artists who share your passion. You might find your future collaborator!"}
                </p>
              </div>

              <div className={`${cardSurface} rounded-2xl p-6 space-y-3 hover:border-purple-500/40 transition-all duration-300`}>
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-lg">{isArabic ? "أطلق إبداعك" : "Unleash Creativity"}</h3>
                <p className="text-white/60 text-sm">
                  {isArabic 
                    ? "جرّب أفكاراً جديدة بدون ضغط. Game Jam هو المكان المثالي للتجربة والابتكار."
                    : "Experiment with new ideas without pressure. Game Jams are the perfect place to innovate."}
                </p>
              </div>

              <div className={`${cardSurface} rounded-2xl p-6 space-y-3 hover:border-orange-500/40 transition-all duration-300`}>
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>
                <h3 className="font-semibold text-lg">{isArabic ? "أضف لمعرض أعمالك" : "Build Your Portfolio"}</h3>
                <p className="text-white/60 text-sm">
                  {isArabic 
                    ? "اخرج بلعبة مكتملة يمكنك عرضها في سيرتك الذاتية ومعرض أعمالك."
                    : "Leave with a completed game you can showcase in your resume and portfolio."}
                </p>
              </div>
            </div>
          </section>

          {/* Event Details */}
          <section className={`${cardSurface} rounded-3xl p-8 sm:p-10 space-y-6`}>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold">
                {isArabic ? "تفاصيل الحدث في KFUPM" : "Event Details at KFUPM"}
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <div className="text-white/50 text-sm uppercase tracking-wide">{isArabic ? "التاريخ" : "Date"}</div>
                <div className="text-xl font-semibold">{isArabic ? "26 - 28 يناير 2026" : "January 26 - 28, 2026"}</div>
              </div>
              <div className="space-y-2">
                <div className="text-white/50 text-sm uppercase tracking-wide">{isArabic ? "الموقع" : "Location"}</div>
                <div className="text-xl font-semibold">{isArabic ? "جامعة الملك فهد للبترول والمعادن" : "King Fahd University of Petroleum and Minerals"}</div>
              </div>
              <div className="space-y-2">
                <div className="text-white/50 text-sm uppercase tracking-wide">{isArabic ? "المدة" : "Duration"}</div>
                <div className="text-xl font-semibold">{isArabic ? "48 ساعة متواصلة" : "48 Continuous Hours"}</div>
              </div>
              <div className="space-y-2">
                <div className="text-white/50 text-sm uppercase tracking-wide">{isArabic ? "المستوى" : "Level"}</div>
                <div className="text-xl font-semibold">{isArabic ? "جميع المستويات مرحب بها" : "All Skill Levels Welcome"}</div>
              </div>
            </div>
          </section>

          {/* Who Can Join */}
          <section className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-center">
              {isArabic ? "من يمكنه المشاركة؟" : "Who Can Join?"}
            </h2>
            
            <div className={`${cardSurface} rounded-3xl p-8 space-y-4`}>
              <p className="text-white/80 text-center text-lg">
                {isArabic 
                  ? "الجميع مرحب به! لا تحتاج خبرة سابقة في تطوير الألعاب."
                  : "Everyone is welcome! No prior game development experience required."}
              </p>
              
              <div className="flex flex-wrap justify-center gap-3">
                {[
                  isArabic ? "مبرمجون" : "Programmers",
                  isArabic ? "فنانون" : "Artists", 
                  isArabic ? "مصممون" : "Designers",
                  isArabic ? "موسيقيون" : "Musicians",
                  isArabic ? "كتّاب" : "Writers",
                  isArabic ? "مبتدئون" : "Beginners",
                  isArabic ? "طلاب" : "Students",
                  isArabic ? "هواة" : "Hobbyists",
                ].map((role, i) => (
                  <span key={i} className="px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm">
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold">
              {isArabic ? "جاهز للمشاركة؟" : "Ready to Join?"}
            </h2>
            <p className="text-white/70 max-w-xl mx-auto">
              {isArabic 
                ? "سجّل الآن وكن جزءاً من أكبر حدث لتطوير الألعاب في العالم!"
                : "Register now and be part of the world's largest game creation event!"}
            </p>
            <Link 
              href="/ggj"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-primary-pink to-purple-600 text-white font-semibold hover:opacity-90 transition-all duration-300 shadow-lg shadow-primary-pink/30"
            >
              {isArabic ? "سجّل الآن" : "Register Now"}
              <svg xmlns="http://www.w3.org/2000/svg" className={clsx("w-5 h-5", isArabic && "rotate-180")} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </section>

          {/* Official GGJ Link */}
          <div className="text-center pt-8 border-t border-white/10">
            <a 
              href="https://globalgamejam.org/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
              </svg>
              {isArabic ? "زيارة الموقع الرسمي لـ Global Game Jam" : "Visit Official Global Game Jam Website"}
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
