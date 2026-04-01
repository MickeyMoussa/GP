'use client';

import dynamic from 'next/dynamic';
import Hero from './Hero';
import DeferredRender from './DeferredRender';
import { useTranslation } from '../hooks/useLanguage';

const Header = dynamic(() => import('./Header'), {
  ssr: false,
  loading: () => <div className="h-24 w-full" aria-hidden="true" />,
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
    <div className="min-h-screen relative text-white overflow-x-clip">
      <div className="relative z-10 w-full">
        <Header />

        <main role="main" className="w-full">
          {/* Hero */}
          <section id="hero" className="h-screen w-full" aria-label="Hero Section">
            <Hero />
          </section>

          <section
            id="about"
            aria-label="About Gaming+"
            className="w-full pt-16 px-4 sm:px-8 lg:px-16"
          >
            <DeferredRender>
              <LandingInfo centerHeader />
            </DeferredRender>
          </section>

          <div className="w-full">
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
            <Footer showRegisterLink={false} />
          </DeferredRender>
        </footer>

        <DeferredRender timeoutMs={1600}>
          <ScrollToTop />
        </DeferredRender>
      </div>
    </div>
  );
}
