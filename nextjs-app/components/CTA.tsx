import { motion } from 'framer-motion';
import { useTranslation } from '../hooks/useLanguage';

export default function CTA() {
  const { t } = useTranslation();
  
  return(
    <section id="register" className="py-24 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-dark-bg/90" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-paradise/20 blur-[100px]" />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="max-w-4xl mx-auto text-center"          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false, amount: 0.3 }}
        >          <div className="stats-card-container">
            <h2 className="text-4xl md:text-5xl font-bold mb-3 text-white font-cairo">
              {t('cta.title')}
            </h2>
            <div className="stats-card-underline"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
