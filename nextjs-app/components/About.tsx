import { FaQuoteLeft, FaQuoteRight } from 'react-icons/fa';
import { useTranslation } from '../hooks/useLanguage';
import { useSectionAnimation } from '../hooks/useSectionAnimation';
import { useSubsectionAnimation } from '../hooks/useSubsectionAnimation';

export default function About() {
  const { t, language } = useTranslation();
  const sectionRef = useSectionAnimation();
  
  // Individual animation refs for each subsection
  const aboutTitleRef = useSubsectionAnimation('fade-in-scale');
  const gamingPlusRef = useSubsectionAnimation('slide-in-left');
  const visionRef = useSubsectionAnimation('slide-in-right');
  const whyGamingRef = useSubsectionAnimation('bounce-in');
  const whyKFUPMRef = useSubsectionAnimation('bounce-in');
  const eventGoalsRef = useSubsectionAnimation('fade-in-scale');
  
  return (
    <section ref={sectionRef} className="py-24 relative overflow-hidden bg-gradient-to-b from-dark-bg via-primary-pink/5 to-dark-bg/95 section-hidden">
      <div className="pt-16 mt-[-4rem] invisible"></div>
      
      {/* Background elements with NEW colors */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-dark-bg via-primary-pink/5 to-dark-bg">
        <div className="absolute inset-0 opacity-15 animate-pulse-slow bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-pink/10 via-primary-pink/5 to-transparent"></div>
        <div className="absolute inset-0 opacity-8 animate-pulse-slow bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-accent-green/5 via-transparent to-transparent" style={{ animationDelay: '6s' }}></div>
        <div className="absolute inset-0 opacity-8 animate-pulse-slow bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-accent-cyan/5 via-transparent to-transparent" style={{ animationDelay: '12s' }}></div>
        <div className="absolute top-[30%] left-[20%] w-80 h-80 rounded-full bg-primary-pink/8 blur-[120px] animate-breathe" />
        <div className="absolute bottom-[10%] right-[10%] w-80 h-80 rounded-full bg-secondary-purple/6 blur-[120px] animate-breathe" style={{ animationDelay: '8s' }} />
        <div className="absolute top-[60%] right-[25%] w-96 h-96 rounded-full bg-accent-cyan/5 blur-[150px] animate-breathe" style={{ animationDelay: '16s' }} />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div 
          ref={aboutTitleRef}
          id='about'
          className="text-center mb-32 opacity-0"
        >
          <h2 className={`text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#cb01b6] to-[#ec0144] leading-tight mb-4 ${
            language === 'ar' ? 'font-mokhtar' : 'font-sinter'
          }`}>
            {t('about.title')}
          </h2>
          <p className={`text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto ${
            language === 'ar' ? 'font-mokhtar' : 'font-sinter'
          }`}>
            {t('about.subtitle')}
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12">
          {/* About KFUPM Gaming+ with NEW colors */}
          <div 
            ref={gamingPlusRef}
            className=" backdrop-blur-md border border-primary-pink/20 rounded-2xl p-8 shadow-lg hover:shadow-xl hover:border-primary-pink/40 transition-all duration-300 opacity-0 group" style={{ background: 'linear-gradient(135deg, #161616, #161616)' }}
          >
            <div className="flex justify-end mb-4">
              <FaQuoteRight className="text-primary-pink text-3xl group-hover:scale-110 transition-transform duration-300" />
            </div>
            <div className="stats-card-container text-right">
              <h3 className={`text-3xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-[#cb01b6] to-[#ec0144] leading-tight text-right ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}>{t('about.gamingPlusTitle')}</h3>
              <div className="stats-card-underline"></div>
            </div>
            <p className={`text-gray-300 group-hover:text-white mt-4 mb-4 text-right leading-relaxed text-base md:text-lg transition-colors duration-300 ${
              language === 'ar' ? 'font-mokhtar' : 'font-sinter'
            }`}>
              {t('about.gamingPlusDescription')}
            </p>
            <div className="flex justify-start">
              <FaQuoteLeft className="text-primary-pink text-3xl group-hover:scale-110 transition-transform duration-300" />
            </div>
          </div>

          {/* KFUPM Gaming+ Vision with NEW colors */}
          <div 
            ref={visionRef}
            className=" backdrop-blur-md border border-accent-cyan/20 rounded-2xl p-8 shadow-lg hover:shadow-xl hover:border-accent-cyan/40 transition-all duration-300 opacity-0 group" style={{ background: 'linear-gradient(135deg, #161616, #161616)' }}
          >
            <div className="flex justify-end mb-4">
              <FaQuoteRight className="text-accent-cyan text-3xl group-hover:scale-110 transition-transform duration-300" />
            </div>
            <div className="stats-card-container text-right">
              <h3 className={`text-3xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-[#cb01b6] to-[#ec0144] leading-tight text-right ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}>{t('about.visionTitle')}</h3>
              <div className="stats-card-underline"></div>
            </div>
            <p className={`text-gray-300 group-hover:text-white mt-4 mb-4 text-right leading-relaxed text-base md:text-lg transition-colors duration-300 ${
              language === 'ar' ? 'font-mokhtar' : 'font-sinter'
            }`}>
              {t('about.visionDescription')}
            </p>
            <div className="flex justify-start">
              <FaQuoteLeft className="text-accent-cyan text-3xl group-hover:scale-110 transition-transform duration-300" />
            </div>
          </div>
        </div>

        {/* Why Gaming+ Section with NEW colors */}
        <div 
          ref={whyGamingRef}
          id="why-gaming"
          className="mt-16 backdrop-blur-md border border-accent-green/20 rounded-2xl p-8 shadow-lg hover:shadow-xl hover:border-accent-green/40 transition-all duration-300 opacity-0 group" style={{ background: 'linear-gradient(135deg, #161616, #161616)' }}
        >
          <div className="flex justify-end mb-4">
            <FaQuoteRight className="text-accent-green text-3xl group-hover:scale-110 transition-transform duration-300" />
          </div>
          
          <div className="stats-card-container text-right">
            <h3 className={`text-3xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-[#cb01b6] to-[#ec0144] leading-tight text-right ${
              language === 'ar' ? 'font-mokhtar' : 'font-sinter'
            }`}>{t('about.whyGamingTitle')}</h3>
            <div className="stats-card-underline"></div>
          </div>
          
          <h4 className={`text-xl font-bold mt-4 mb-3 text-white text-right ${
            language === 'ar' ? 'font-mokhtar' : 'font-sinter'
          }`}>{t('about.gamingSectorTitle')}</h4>
          
          <div className="space-y-6 text-right">
            <div>
              <h5 className={`text-xl font-bold text-[#ec0144] mb-2 ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}>{t('about.vision2030Title')}</h5>
              <p className={`text-gray-300 group-hover:text-white leading-relaxed text-base md:text-lg transition-colors duration-300 ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}>
                {t('about.vision2030Description')}
              </p>
            </div>
            
            <div>
              <h5 className={`text-xl font-bold text-[#ec0144] mb-2 ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}>{t('about.growingMarketTitle')}</h5>
              <p className={`text-gray-300 group-hover:text-white leading-relaxed text-base md:text-lg transition-colors duration-300 ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}>
                {t('about.growingMarketDescription')}
              </p>
            </div>
            
            <div>
              <h5 className={`text-xl font-bold text-[#ec0144] mb-2 ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}>{t('about.youthParticipationTitle')}</h5>
              <p className={`text-gray-300 group-hover:text-white leading-relaxed text-base md:text-lg transition-colors duration-300 ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}>
                {t('about.youthParticipationDescription')}
              </p>
            </div>
            
            <div>
              <h5 className={`text-xl font-bold text-[#ec0144] mb-2 ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}>{t('about.esportsWorldCupTitle')}</h5>
              <p className={`text-gray-300 group-hover:text-white leading-relaxed text-base md:text-lg transition-colors duration-300 ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}>
                {t('about.esportsWorldCupDescription')}
              </p>
            </div>
          </div>
          
          <div className="flex justify-start mt-4">
            <FaQuoteLeft className="text-accent-green text-3xl group-hover:scale-110 transition-transform duration-300" />
          </div>
        </div>

        {/* Why KFUPM Section with NEW colors */}
        <div 
          ref={whyKFUPMRef}
          id='why-KFUPM'
          className="mt-16  backdrop-blur-md border border-secondary-purple/20 rounded-2xl p-8 shadow-lg hover:shadow-xl hover:border-secondary-purple/40 transition-all duration-300 opacity-0 group" style={{ background: 'linear-gradient(135deg, #161616, #161616)' }}
        >
          <div className="flex justify-end mb-4">
            <FaQuoteRight className="text-secondary-purple text-3xl group-hover:scale-110 transition-transform duration-300" />
          </div>
          
          <div className="stats-card-container text-right">
            <h3 className={`text-3xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-[#cb01b6] to-[#ec0144] leading-tight text-right ${
              language === 'ar' ? 'font-mokhtar' : 'font-sinter'
            }`}>{t('about.whyKFUPMTitle')}</h3>
            <div className="stats-card-underline mb-2"></div>
          </div>
          
          <div className="space-y-6 text-right">
            <div>
              <h5 className={`text-xl font-bold text-[#ec0144] mb-2 ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}>{t('about.innovationTitle')}</h5>
              <p className={`text-gray-300 group-hover:text-white leading-relaxed text-base md:text-lg transition-colors duration-300 ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}>
                {t('about.innovationDescription')}
              </p>
            </div>
            
            <div>
              <h5 className={`text-xl font-bold text-[#ec0144] mb-2 ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}>{t('about.empowermentTitle')}</h5>
              <p className={`text-gray-300 group-hover:text-white leading-relaxed text-base md:text-lg transition-colors duration-300 ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}>
                {t('about.empowermentDescription')}
              </p>
            </div>
            
            <div>
              <h5 className={`text-xl font-bold text-[#ec0144] mb-2 ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}>{t('about.newProgramsTitle')}</h5>
              <p className={`text-gray-300 group-hover:text-white leading-relaxed text-base md:text-lg transition-colors duration-300 ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}>
                {t('about.newProgramsDescription')}
              </p>
            </div>
            
            <div>
              <h5 className={`text-xl font-bold text-[#ec0144] mb-2 ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}>{t('about.regionalLeadershipTitle')}</h5>
              <p className={`text-gray-300 group-hover:text-white leading-relaxed text-base md:text-lg transition-colors duration-300 ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}>
                {t('about.regionalLeadershipDescription')}
              </p>
            </div>
          </div>
          
          <div className="flex justify-start mt-4">
            <FaQuoteLeft className="text-secondary-purple text-3xl group-hover:scale-110 transition-transform duration-300" />
          </div>
        </div>
        
        {/* Event Goals Section with NEW colors */}
        <div 
          ref={eventGoalsRef}
          id='event-goals'
          className="mt-16 backdrop-blur-md border border-primary-pink/20 rounded-2xl p-8 shadow-lg hover:shadow-xl hover:border-primary-pink/40 transition-all duration-300 opacity-0 group" style={{ background: 'linear-gradient(135deg, #161616, #161616)' }}
        >
          {/* ...existing quote and title structure with updated colors... */}
          <div className="flex justify-end mb-4">
            <FaQuoteRight className="text-primary-pink text-3xl group-hover:scale-110 transition-transform duration-300" />
          </div>
          
          <div className="stats-card-container text-right">
            <h3 className={`text-3xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-[#cb01b6] to-[#ec0144] leading-tight text-right ${
              language === 'ar' ? 'font-mokhtar' : 'font-sinter'
            }`}>{t('about.eventGoalsTitle')}</h3>
            <div className="stats-card-underline mb-2"></div>
          </div>
          
          <div className="space-y-8 text-right">
            {/* All goal sections with updated fonts and colors */}
            {[1, 2, 3, 4, 5, 6, 7, 8].map((goalNum) => (
              <div key={goalNum}>
                <h4 className={`text-xl font-bold mb-3 text-[#ec0144] text-right ${
                  language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                }`}>
                  {t(`about.goal${goalNum}Title`)}
                </h4>
                <p className={`text-gray-300 group-hover:text-white leading-relaxed text-base md:text-lg transition-colors duration-300 ${
                  language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                }`}>
                  {t(`about.goal${goalNum}Description`)}
                </p>
              </div>
            ))}
          </div>
          
          <div className="flex justify-start mt-4">
            <FaQuoteLeft className="text-primary-pink text-3xl group-hover:scale-110 transition-transform duration-300" />
          </div>
        </div>
      </div>
    </section>
  );
}
