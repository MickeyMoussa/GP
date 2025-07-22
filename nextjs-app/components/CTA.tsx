import { useTranslation } from '../hooks/useLanguage';
import { useSectionAnimation } from '../hooks/useSectionAnimation';

export default function CTA() {
  const { t } = useTranslation();
  const sectionRef = useSectionAnimation();
  const {  language } = useTranslation();
  
  return(
    <section ref={sectionRef} id="register" className="py-24 relative overflow-hidden section-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-dark-bg/90" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-paradise/20 blur-[100px]" />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div 
          className="max-w-4xl mx-auto text-center opacity-0 animate-fade-in-up"
          style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}
        >
          <div className="stats-card-container">
            <h2 className={`text-4xl md:text-5xl font-bold mb-3 text-white leading-[1.4] ${
            language === 'ar' ? 'font-mokhtar' : 'font-sinter'
          }`} >

              {t('cta.title')}
            </h2>
            <div className="stats-card-underline"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
