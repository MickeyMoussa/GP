import { motion } from 'framer-motion';
import Image from 'next/image';
import { FaTwitter, FaLinkedin, FaGlobe } from 'react-icons/fa';

// Speaker Card Component
const SpeakerCard = ({ 
  name, 
  title, 
  image, 
  track,
  social,
  delay = 0 
}: { 
  name: string; 
  title: string; 
  image?: string; 
  track: 'game-dev' | 'content' | 'general';
  social: { twitter?: string; linkedin?: string; website?: string; };
  delay?: number;
}) => {
  // Determine track color
  const trackColor = 
    track === 'game-dev' ? 'bg-game-dev' : 
    track === 'content' ? 'bg-content-blue' : 
    'bg-paradise';
    
  return (    <motion.div 
      className="bg-gradient-to-br from-zinc-800/95 to-zinc-700/95 backdrop-blur-md border border-white/15 rounded-2xl p-8 flex flex-col items-center text-center shadow-lg hover:shadow-xl transition-all duration-300 hw-accelerate"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.6, 
        delay, 
        ease: "easeOut",
        type: "spring",
        damping: 25,
        stiffness: 120
      }}
      viewport={{ once: true, amount: 0.2 }}
      style={{ 
        transformOrigin: "center center",
        backfaceVisibility: "hidden"
      }}
    >
      <div className="relative aspect-[4/3] overflow-hidden w-full rounded-lg">
        {/* Placeholder gradient if no image is provided */}
        {!image && (
          <div className="absolute inset-0 gaming-gradient opacity-50" />
        )}
        
        {/* Speaker image */}
        {image && (
          <Image 
            src={image} 
            alt={name}
            fill
            className="object-cover"
          />
        )}
        
        {/* Track badge */}
        <div className={`absolute top-4 left-4 ${trackColor} text-white text-xs font-bold py-1 px-3 rounded-full`}>
          {track === 'game-dev' ? 'تطوير الألعاب' : 
           track === 'content' ? 'صناعة المحتوى' : 
           'متحدث رئيسي'}
        </div>
      </div>
        <div className="mt-4">
        <div className="stats-card-container">
          <h3 className="text-xl font-cairo font-bold text-white text-right mb-1">{name}</h3>
          <div className="stats-card-underline"></div>
        </div>
        <p className="text-gray-400 text-right font-cairo mt-3 mb-4">{title}</p>
        
        {/* Social icons */}
        <div className="flex gap-3 justify-center">
          {social.twitter && (
            <a 
              href={social.twitter} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-paradise transition-colors"
            >
              <FaTwitter size={18} />
            </a>
          )}
          {social.linkedin && (
            <a 
              href={social.linkedin} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-paradise transition-colors"
            >
              <FaLinkedin size={18} />
            </a>
          )}
          {social.website && (
            <a 
              href={social.website} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-paradise transition-colors"
            >
              <FaGlobe size={18} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default function Speakers() {
  // Dummy speaker data - replace with real speakers later
  const speakers = [
    {
      name: "أحمد الغامدي",
      title: "مطور ألعاب رئيسي",
      image: "", // Add image path when available
      track: "game-dev" as const,
      social: {
        twitter: "https://twitter.com/",
        linkedin: "https://linkedin.com/",
      }
    },
    {
      name: "سارة العتيبي",
      title: "خبيرة تصميم تجربة اللاعب",
      image: "", // Add image path when available
      track: "game-dev" as const,
      social: {
        linkedin: "https://linkedin.com/",
        website: "https://example.com",
      }
    },
    {
      name: "محمد السعيد",
      title: "صانع محتوى ومؤثر",
      image: "", // Add image path when available
      track: "content" as const,
      social: {
        twitter: "https://twitter.com/",
        website: "https://example.com",
      }
    },
    {
      name: "نوف الشمري",
      title: "استراتيجية التسويق الرقمي",
      image: "", // Add image path when available
      track: "content" as const,
      social: {
        twitter: "https://twitter.com/",
        linkedin: "https://linkedin.com/",
      }
    },
    {
      name: "عبدالله القحطاني",
      title: "الرئيس التنفيذي، استوديو ألعاب",
      image: "", // Add image path when available
      track: "general" as const,
      social: {
        linkedin: "https://linkedin.com/",
        website: "https://example.com",
      }
    },
    {
      name: "لمى الدوسري",
      title: "فنانة رسومات ألعاب",
      image: "", // Add image path when available
      track: "game-dev" as const,
      social: {
        twitter: "https://twitter.com/",
        website: "https://example.com",
      }
    },
  ];

  return (
    <section className="py-24 bg-dark-bg relative">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[5%] right-[5%] w-64 h-64 rounded-full bg-paradise/20 blur-[120px]" />
        <div className="absolute bottom-[5%] left-[5%] w-64 h-64 rounded-full bg-content-blue/20 blur-[120px]" />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 font-cairo">
            المتحدثون
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto font-cairo">
            نخبة من الخبراء والمتخصصين في مجال صناعة وتطوير الألعاب
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {speakers.map((speaker, index) => (
            <SpeakerCard key={speaker.name} {...speaker} delay={index * 0.08} />
          ))}
        </div>

       
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <a 
            href="#" 
            className="text-paradise border border-paradise hover:bg-paradise/10 font-cairo py-3 px-6 rounded-full transition-colors inline-block"
          >
            عرض جميع المتحدثين
          </a>
        </motion.div>
      </div>
    </section>
  );
}
