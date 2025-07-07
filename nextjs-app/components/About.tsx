import { FaQuoteLeft, FaQuoteRight } from 'react-icons/fa';
import { useTranslation } from '../hooks/useLanguage';
import { useSectionAnimation } from '../hooks/useSectionAnimation';
import { useSubsectionAnimation } from '../hooks/useSubsectionAnimation';

export default function About() {
  const { t } = useTranslation();
  const sectionRef = useSectionAnimation();
  
  // Individual animation refs for each subsection
  const aboutTitleRef = useSubsectionAnimation('fade-in-scale');
  const gamingPlusRef = useSubsectionAnimation('slide-in-left');
  const visionRef = useSubsectionAnimation('slide-in-right');
  const whyGamingRef = useSubsectionAnimation('bounce-in');
  const whyKFUPMRef = useSubsectionAnimation('bounce-in'); // Changed to match Why Gaming+
  const eventGoalsRef = useSubsectionAnimation('fade-in-scale');
  
  return (
    <section ref={sectionRef} className="py-24 relative overflow-hidden bg-gradient-to-b from-dark-bg via-paradise/5 to-dark-bg/95 section-hidden">
      <div className="pt-16 mt-[-4rem] invisible"></div>
      
      {/* Background elements */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-dark-bg via-paradise/5 to-dark-bg">
        <div className="absolute inset-0 opacity-15 animate-pulse-slow bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-paradise/10 via-paradise/5 to-transparent"></div>
        <div className="absolute inset-0 opacity-8 animate-pulse-slow bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-game-dev/5 via-transparent to-transparent" style={{ animationDelay: '6s' }}></div>
        <div className="absolute inset-0 opacity-8 animate-pulse-slow bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-content-blue/5 via-transparent to-transparent" style={{ animationDelay: '12s' }}></div>
        <div className="absolute top-[30%] left-[20%] w-80 h-80 rounded-full bg-paradise/8 blur-[120px] animate-breathe" />
        <div className="absolute bottom-[10%] right-[10%] w-80 h-80 rounded-full bg-paradise/6 blur-[120px] animate-breathe" style={{ animationDelay: '8s' }} />
        <div className="absolute top-[60%] right-[25%] w-96 h-96 rounded-full bg-paradise/5 blur-[150px] animate-breathe" style={{ animationDelay: '16s' }} />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div 
          ref={aboutTitleRef}
          id='about'
          className="text-center mb-32 opacity-0"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-paradise mb-4 font-cairo">
            {t('about.title')}
          </h2>
          <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto font-cairo">
            {t('about.subtitle')}
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12">
          {/* About KFUPM Gaming+ */}
          <div 
            ref={gamingPlusRef}
            className="bg-gradient-to-br from-zinc-800/95 to-zinc-700/95 backdrop-blur-md border border-paradise/20 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 opacity-0"
          >
            <div className="flex justify-end mb-4">
              <FaQuoteRight className="text-paradise text-3xl" />
            </div>
            <div className="stats-card-container text-right">
              <h3 className="text-3xl font-cairo font-bold mb-2 text-paradise text-right">{t('about.gamingPlusTitle')}</h3>
              <div className="stats-card-underline"></div>
            </div>
            <p className="text-gray-300 mt-4 mb-4 text-right font-cairo leading-relaxed text-base md:text-lg">
              {t('about.gamingPlusDescription')}
            </p>
            <div className="flex justify-start">
              <FaQuoteLeft className="text-paradise text-3xl" />
            </div>
          </div>

          {/* KFUPM Gaming+ Vision */}
          <div 
            ref={visionRef}
            className="bg-gradient-to-bl from-zinc-800/95 to-zinc-700/95 backdrop-blur-md border border-paradise/20 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 opacity-0"
          >
            <div className="flex justify-end mb-4">
              <FaQuoteRight className="text-content-blue text-3xl" />
            </div>
            <div className="stats-card-container text-right">
              <h3 className="text-3xl font-cairo font-bold mb-2 text-paradise text-right">{t('about.visionTitle')}</h3>
              <div className="stats-card-underline"></div>
            </div>
            <p className="text-gray-300 mt-4 mb-4 text-right font-cairo leading-relaxed text-base md:text-lg">
              {t('about.visionDescription')}
            </p>
            <div className="flex justify-start">
              <FaQuoteLeft className="text-content-blue text-3xl" />
            </div>
          </div>
        </div>

        {/* Why Gaming+ Section */}
        <div 
          ref={whyGamingRef}
          id="why-gaming"
          className="mt-16 bg-gradient-to-tr from-zinc-800/95 to-zinc-700/95 backdrop-blur-md border border-paradise/20 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 opacity-0"
        >
          <div className="flex justify-end mb-4">
            <FaQuoteRight className="text-paradise text-3xl" />
          </div>          <div className="stats-card-container text-right">
            <h3 className="text-3xl font-cairo font-bold mb-2 text-paradise text-right">{t('about.whyGamingTitle')}</h3>
            <div className="stats-card-underline"></div>
          </div>          <h4 className="text-3xl font-cairo font-bold mt-4 mb-3 text-white text-right">{t('about.gamingSectorTitle')}</h4>
          
          <div className="space-y-6 text-right">
            <div>
              <h5 className="text-xl font-cairo font-bold text-white mb-2">{t('about.vision2030Title')}</h5>              <p className="text-gray-300 font-cairo leading-relaxed text-base md:text-lg">
                {t('about.vision2030Description')}
              </p>
            </div>
            
            <div>
              <h5 className="text-xl font-cairo font-bold text-white mb-2">{t('about.growingMarketTitle')}</h5>              <p className="text-gray-300 font-cairo leading-relaxed text-base md:text-lg">
                {t('about.growingMarketDescription')}
              </p>
            </div>
            
            <div>
              <h5 className="text-xl font-cairo font-bold text-white mb-2">{t('about.youthParticipationTitle')}</h5>              <p className="text-gray-300 font-cairo leading-relaxed text-base md:text-lg">
                {t('about.youthParticipationDescription')}
              </p>
            </div>
            
            <div>
              <h5 className="text-xl font-cairo font-bold text-white mb-2">{t('about.esportsWorldCupTitle')}</h5>              <p className="text-gray-300 font-cairo leading-relaxed text-base md:text-lg">
                {t('about.esportsWorldCupDescription')}
              </p>
            </div>
          </div>
          
            <div className="flex justify-start mt-4">
          </div>
            <div className="flex justify-start mt-4">
            <FaQuoteLeft className="text-paradise text-3xl" />
          </div>
        </div>        {/* Event Goals Section */}        <div 
          ref={whyKFUPMRef}
          id='why-KFUPM'
          className="mt-16 bg-gradient-to-tl from-zinc-800/95 to-zinc-700/95 backdrop-blur-md border border-paradise/20 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 opacity-0"
        >
          <div className="flex justify-end mb-4">
            <FaQuoteRight className="text-paradise text-3xl" />
          </div>          <div className="stats-card-container text-right">
            <h3 className="text-3xl font-cairo font-bold mb-2 text-paradise text-right">{t('about.whyKFUPMTitle')}</h3>
            <div className="stats-card-underline mb-2"></div>
          </div>
          <div className="space-y-6 text-right">            <div>
              <h5 className=" text-xl font-cairo font-bold text-content-blue mb-2">{t('about.innovationTitle')}</h5>              <p className="text-gray-300 font-cairo leading-relaxed text-base md:text-lg">
                {t('about.innovationDescription')}
              </p>
            </div>
            
            <div>
              <h5 className="text-xl font-cairo font-bold text-content-blue mb-2">{t('about.empowermentTitle')}</h5>              <p className="text-gray-300 font-cairo leading-relaxed text-base md:text-lg">
                {t('about.empowermentDescription')}
              </p>
            </div>
            
            <div>
              <h5 className="text-xl font-cairo font-bold text-content-blue mb-2">{t('about.newProgramsTitle')}</h5>              <p className="text-gray-300 font-cairo leading-relaxed text-base md:text-lg">
                {t('about.newProgramsDescription')}
              </p>
            </div>
            
            <div>
              <h5 className="text-xl font-cairo font-bold text-content-blue mb-2">{t('about.regionalLeadershipTitle')}</h5>              <p className="text-gray-300 font-cairo leading-relaxed text-base md:text-lg">
                {t('about.regionalLeadershipDescription')}
              </p>
            </div>
          </div>
          
          <div className="flex justify-start mt-4">
            <FaQuoteLeft className="text-paradise text-3xl" />
          </div>
        </div>
        
        {/* Event Goals Section - keeping as is */}
        <div 
          ref={eventGoalsRef}
          id='event-goals'
          className="mt-16 bg-gradient-to-tl from-zinc-800/95 to-zinc-700/95 backdrop-blur-md border border-paradise/20 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 opacity-0"
        >
          <div className="flex justify-end mb-4">
            <FaQuoteRight className="text-paradise text-3xl" />
          </div>          <div className="stats-card-container text-right">
            <h3 className="text-3xl font-cairo font-bold mb-2 text-paradise text-right">{t('about.eventGoalsTitle')}</h3>
            <div className="stats-card-underline mb-2"></div>
          </div>
            <div className="space-y-8 text-right">            <div>
              <h4 className="text-xl font-cairo font-bold mb-3 text-content-blue text-right">
                {t('about.goal1Title')}
              </h4>              <p className="text-gray-300 font-cairo leading-relaxed text-base md:text-lg">
                {t('about.goal1Description')}
              </p>
            </div>
            
            <div>
              <h4 className="text-xl font-cairo font-bold mb-3 text-content-blue text-right">
                {t('about.goal2Title')}
              </h4>              <p className="text-gray-300 font-cairo leading-relaxed text-base md:text-lg">
                {t('about.goal2Description')}
              </p>
            </div>
            
            <div>              <h4 className="text-xl font-cairo font-bold mb-3 text-content-blue text-right">
                {t('about.goal3Title')}
              </h4>              <p className="text-gray-300 font-cairo leading-relaxed text-base md:text-lg">
                {t('about.goal3Description')}
              </p>
            </div>
            
            <div>              <h4 className="text-xl font-cairo font-bold mb-3 text-content-blue text-right">
                {t('about.goal4Title')}
              </h4>              <p className="text-gray-300 font-cairo leading-relaxed text-base md:text-lg">
                {t('about.goal4Description')}
              </p>
            </div>

            <div>              <h4 className="text-xl font-cairo font-bold mb-3 text-content-blue text-right">
                {t('about.goal5Title')}
              </h4>              <p className="text-gray-300 font-cairo leading-relaxed text-base md:text-lg">
                {t('about.goal5Description')}
              </p>
            </div>

            <div>              <h4 className="text-xl font-cairo font-bold mb-3 text-content-blue text-right">
                {t('about.goal6Title')}
              </h4>              <p className="text-gray-300 font-cairo leading-relaxed text-base md:text-lg">
                {t('about.goal6Description')}
              </p>
            </div>

            <div>              <h4 className="text-xl font-cairo font-bold mb-3 text-content-blue text-right">
                {t('about.goal7Title')}
              </h4>              <p className="text-gray-300 font-cairo leading-relaxed text-base md:text-lg">
                {t('about.goal7Description')}
              </p>
            </div>

            <div>              <h4 className="text-xl font-cairo font-bold mb-3 text-content-blue text-right">
                {t('about.goal8Title')}
              </h4>              <p className="text-gray-300 font-cairo leading-relaxed text-base md:text-lg">
                {t('about.goal8Description')}
              </p>
            </div>
          </div>
          
          <div className="flex justify-start mt-4">
            <FaQuoteLeft className="text-paradise text-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
