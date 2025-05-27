import React from 'react';
import { motion } from 'framer-motion';
import { FaGamepad, FaVideo, FaTrophy, FaUsers, FaLightbulb, FaLandmark, FaChartLine } from 'react-icons/fa';

// Feature Card Component
const FeatureCard = ({ 
  title, 
  description, 
  icon, 
  color, 
  delay = 0 
}: { 
  title: string; 
  description: string; 
  icon: React.ReactNode; 
  color: string; 
  delay?: number;
})=> (  <motion.div 
    className="bg-gradient-to-br from-zinc-800/95 to-zinc-700/95 backdrop-blur-md border border-white/15 rounded-2xl p-6 flex flex-col items-center md:items-start shadow-lg hover:shadow-xl transition-all duration-300"
    initial={{ y: 50, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.5, delay }}
    viewport={{ once: false, amount: 0.2 }}
  >
    <div className={`w-16 h-16 ${color} rounded-full flex items-center justify-center shadow-md shadow-black/20`}>
      {icon}
    </div>    <div className="w-full">
      <div className="stats-card-container text-center md:text-right">
        <h3 className="text-2xl font-cairo font-bold mb-2 text-paradise">{title}</h3>
        <div className="stats-card-underline"></div>
      </div>
      <p className="text-gray-300 text-center md:text-right font-cairo mt-3">{description}</p>
    </div>
  </motion.div>
);

export default function Features() {
  const features = [
    {
      title: "تطوير الألعاب",
      description: "يهدف هذا المسار إلى زيادة الوعي وتسليط الضوء على أهمية تطوير الألعاب في المملكة، من خلال دعم المطورين المحليين في مجالي ألعاب الفيديو وألعاب الطاولة، وتحسين مهاراتهم لتمكينهم من المنافسة على المستوى العالمي.",
      icon: <FaGamepad size={28} className="text-game-dev" />,
      color: "bg-game-dev/20",
      id: "game-dev"
    },
    {      title: "الرياضة الإلكترونية",
      description: "يركز هذا المسار على تعزيز روح التحدي والتنافس من خلال تنظيم بطولات احترافية تشمل ألعاب الفيديو وألعاب الطاولة، بهدف تطوير قدرات اللاعبين المحليين وتهيئتهم للمشاركة في المحافل الإقليمية والعالمية.",
      icon: <FaTrophy size={28} className="text-content-blue" />,
      color: "bg-content-blue/20",
      id: "esports"
    },
    {
      title: "صناعة المحتوى",
      description: "يسعى هذا المسار إلى تمكين المبدعين من تطوير مهاراتهم في مجالات البث المباشر، الفيديو، البودكاست، والتوثيق، مع توفير فرص للقاء الجماهيري والمشاركة في مسابقات لأفضل محتوى مرئي وإعلامي ومسموع مرتبط بالألعاب.",
      icon: <FaVideo size={28} className="text-paradise" />,
      color: "bg-paradise/20",
      id: "content"
    },{
      title: "البحث والابتكار",
      description: "يُعنى هذا المسار بتسليط الضوء على أحدث الأبحاث والتقنيات المؤثرة في صناعة الألعاب، من خلال معارض علمية، جلسات حوارية، وهاكاثون ابتكاري يشجع على تطوير حلول جديدة.",
      icon: <FaLightbulb size={28} className="text-game-dev" />,
      color: "bg-game-dev/20",
      id: "research"
    },
    {
      title: "التراث الثقافي",
      description: "يركز هذا المسار على استكشاف عناصر ثقافية متنوعة كالحكايات الشعبية، الموسيقى، الألعاب التقليدية، والأزياء، بهدف إلهام المشاركين لتحويلها إلى أفكار مبتكرة لألعاب.",
      icon: <FaLandmark size={28} className="text-content-blue" />,
      color: "bg-content-blue/20",
      id: "heritage"
    },
    {
      title: "ريادة الأعمال",
      description: "يدعم هذا المسار رواد الأعمال في مجالات الألعاب من خلال مسابقات تطوير المشاريع، فرص عرض أمام المستثمرين، وجلسات تدريبية تساعد على تحويل الأفكار إلى منتجات.",
      icon: <FaChartLine size={28} className="text-paradise" />,
      color: "bg-paradise/20",
      id: "entrepreneurship"
    }
  ];  return (
    <section id="game-dev" className="py-24 bg-gradient-to-b from-dark-bg to-dark-bg/90 relative mb-20">
      <div className="pt-16 mt-[-4rem] invisible"></div> {/* Reduced spacing for smaller navbar */}
      <div id="content" className="pt-16 mt-[-4rem] invisible"></div>
      <div className="container mx-auto px-4">        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-paradise mb-4 font-cairo">
            المسارات الاحترافية
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto font-cairo">
            انضم إلى المسارات التعليمية المتخصصة وطور مهاراتك مع نخبة من الخبراء في صناعة الألعاب
          </p>
        </motion.div>        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index}>
              <FeatureCard
                title={feature.title}
                description={feature.description}
                icon={feature.icon}
                color={feature.color}
                delay={index * 0.1}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}