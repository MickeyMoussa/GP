import { motion } from 'framer-motion';
import { FaQuoteLeft, FaQuoteRight } from 'react-icons/fa';
import { useTranslation } from '../hooks/useLanguage';

export default function About() {
  const { t } = useTranslation();
  
  return (
    <section className="py-24 relative overflow-hidden bg-gradient-to-b from-dark-bg via-paradise/5 to-dark-bg/95">
      <div className="pt-16 mt-[-4rem] invisible"></div> {/* Reduced spacing for smaller navbar */}
      {/* Background elements */}<div className="absolute inset-0 z-0 bg-gradient-to-b from-dark-bg via-paradise/10 to-dark-bg">
        {/* Main brand color gradient overlay */}
        <div className="absolute inset-0 opacity-40 animate-pulse-slow bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-paradise/30 via-paradise/15 to-transparent"></div>
        
        {/* Subtle secondary color gradients */}
        <div className="absolute inset-0 opacity-20 animate-pulse-slow bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-game-dev/10 via-transparent to-transparent" style={{ animationDelay: '2s' }}></div>
        <div className="absolute inset-0 opacity-20 animate-pulse-slow bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-content-blue/10 via-transparent to-transparent" style={{ animationDelay: '4s' }}></div>
        
        {/* Glowing orbs - primarily using paradise (main brand color) */}
        <div className="absolute top-[30%] left-[20%] w-80 h-80 rounded-full bg-paradise/30 blur-[120px] animate-breathe" />
        <div className="absolute bottom-[10%] right-[10%] w-80 h-80 rounded-full bg-paradise/25 blur-[120px] animate-breathe" style={{ animationDelay: '3s' }} />
        <div className="absolute top-[60%] right-[25%] w-96 h-96 rounded-full bg-paradise/20 blur-[150px] animate-breathe" style={{ animationDelay: '6s' }} />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">        <motion.div 
          id='about'
          className="text-center mb-32"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: false, amount: 0.3 }}
        >          <h2 className="text-4xl md:text-5xl font-bold text-paradise mb-4 font-cairo">
            {t('about.title')}
          </h2><p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto font-cairo">
            {t('about.subtitle')}
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-12">          {/* About KFUPM Gaming+ */}          <motion.div 
            className="bg-gradient-to-br from-zinc-800/95 to-zinc-700/95 backdrop-blur-md border border-paradise/20 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: false, amount: 0.2 }}
          >            <div className="flex justify-end mb-4">
              <FaQuoteRight className="text-paradise text-3xl" />
            </div>            <div className="stats-card-container text-right">
              <h3 className="text-3xl font-cairo font-bold mb-2 text-paradise text-right">{t('about.gamingPlusTitle')}</h3>
              <div className="stats-card-underline"></div>
            </div>
            <p className="text-gray-300 mt-4 mb-4 text-right font-cairo leading-relaxed text-base md:text-lg">
              {t('about.gamingPlusDescription')}
            </p>
            <div className="flex justify-start">
              <FaQuoteLeft className="text-paradise text-3xl" />
            </div>
          </motion.div>            {/* KFUPM Gaming+ Vision */}          <motion.div 
            className="bg-gradient-to-bl from-zinc-800/95 to-zinc-700/95 backdrop-blur-md border border-paradise/20 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: false, amount: 0.2 }}
          >            <div className="flex justify-end mb-4">
              <FaQuoteRight className="text-content-blue text-3xl" />
            </div>            <div className="stats-card-container text-right">
              <h3 className="text-3xl font-cairo font-bold mb-2 text-paradise text-right">{t('about.visionTitle')}</h3>
              <div className="stats-card-underline"></div>
            </div>
            <p className="text-gray-300 mt-4 mb-4 text-right font-cairo leading-relaxed text-base md:text-lg">
              {t('about.visionDescription')}
            </p>
            <div className="flex justify-start">
              <FaQuoteLeft className="text-content-blue text-3xl" />
            </div>
          </motion.div>
        </div>        {/* Why Gaming+ Section */}        <motion.div 
          id="why-gaming"
          className="mt-16 bg-gradient-to-tr from-zinc-800/95 to-zinc-700/95 backdrop-blur-md border border-paradise/20 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: false, amount: 0.2 }}
        >          <div className="flex justify-end mb-4">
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
        </motion.div>        {/* Event Goals Section */}        <motion.div 
          id='why-KFUPM'
          className="mt-16 bg-gradient-to-tl from-zinc-800/95 to-zinc-700/95 backdrop-blur-md border border-paradise/20 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: false, amount: 0.2 }}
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
        </motion.div>
        
        <motion.div 
          id='event-goals'
          className="mt-16 bg-gradient-to-tl from-zinc-800/95 to-zinc-700/95 backdrop-blur-md border border-paradise/20 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: false, amount: 0.2 }}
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
        </motion.div>
      </div>
      
      
    </section>
  );
}
