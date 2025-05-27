import { motion } from 'framer-motion';
import Image from 'next/image';

// Sponsor Card Component
const SponsorCard = ({ 
  name, 
  logo, 
  website, 
  tier = "bronze",
  delay = 0
}: { 
  name: string; 
  logo: string; 
  website: string;
  tier: "platinum" | "gold" | "silver" | "bronze";
  delay?: number;
}) => {
  // Determine size based on tier
  const sizes = {
    platinum: "col-span-2 md:col-span-4 row-span-2",
    gold: "col-span-2 row-span-2",
    silver: "col-span-1 md:col-span-2 row-span-1",
    bronze: "col-span-1 row-span-1"
  };
  
  return (
    <motion.a 
      href={website}
      target="_blank"
      rel="noopener noreferrer"
      className={`${sizes[tier]} bg-gradient-to-br from-zinc-800/95 to-zinc-700/95 backdrop-blur-md border border-white/15 rounded-xl p-4 flex items-center justify-center transition-all hover:border-paradise/50 shadow-md`}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay }}
      viewport={{ once: true }}
    >
      {/* If no logo provided, show sponsor name */}
      {!logo ? (
        <span className="text-lg font-bold text-white">{name}</span>
      ) : (
        <div className="relative w-full h-full">
          <Image
            src={logo}
            alt={name}
            fill
            className="object-contain p-3"
          />
        </div>
      )}
    </motion.a>
  );
};

export default function Sponsors() {
  // Placeholder sponsors data - replace with actual sponsors
  const sponsors = [
    {
      name: "الراعي البلاتيني",
      logo: "", // Add logo path when available
      website: "https://example.com",
      tier: "platinum" as const
    },
    {
      name: "الراعي الذهبي الأول",
      logo: "", // Add logo path when available
      website: "https://example.com",
      tier: "gold" as const
    },
    {
      name: "الراعي الذهبي الثاني",
      logo: "", // Add logo path when available
      website: "https://example.com",
      tier: "gold" as const
    },
    {
      name: "راعي فضي 1",
      logo: "", // Add logo path when available
      website: "https://example.com",
      tier: "silver" as const
    },
    {
      name: "راعي فضي 2",
      logo: "", // Add logo path when available
      website: "https://example.com",
      tier: "silver" as const
    },
    {
      name: "راعي برونزي 1",
      logo: "", // Add logo path when available
      website: "https://example.com",
      tier: "bronze" as const
    },
    {
      name: "راعي برونزي 2",
      logo: "", // Add logo path when available
      website: "https://example.com",
      tier: "bronze" as const
    },
    {
      name: "راعي برونزي 3",
      logo: "", // Add logo path when available
      website: "https://example.com",
      tier: "bronze" as const
    },
    {
      name: "راعي برونزي 4",
      logo: "", // Add logo path when available
      website: "https://example.com",
      tier: "bronze" as const
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-dark-bg to-dark-bg/95 relative">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 font-cairo">
            الرعاة والشركاء
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto font-cairo">
            نشكر شركاءنا على دعمهم لهذا الحدث المميز
          </p>
        </motion.div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-5xl mx-auto">
          {sponsors.map((sponsor, index) => (
            <SponsorCard 
              key={index}
              name={sponsor.name}
              logo={sponsor.logo}
              website={sponsor.website}
              tier={sponsor.tier}
              delay={index * 0.05}
            />
          ))}
        </div>
        
        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <a 
            href="#" 
            className="text-paradise border border-paradise hover:bg-paradise/10 font-cairo py-3 px-6 rounded-full transition-colors inline-block"
          >
            كن راعياً للحدث
          </a>
        </motion.div>
      </div>
    </section>
  );
}
