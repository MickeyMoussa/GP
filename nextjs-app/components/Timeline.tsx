import { useState } from 'react';
import { useTranslation } from '../hooks/useLanguage';
import { useSectionAnimation } from '../hooks/useSectionAnimation';

// Timeline Event Component
const TimelineEvent = ({ 
  time, 
  title, 
  description, 
  speaker, 
  track,
  delay = 0
}: { 
  time: string; 
  title: string; 
  description: string; 
  speaker?: string; 
  track: 'game-dev' | 'content' | 'general';
  delay?: number;
}) => {
  const { language } = useTranslation();
  
  // Determine track color
  const trackColor = 
    track === 'game-dev' ? 'border-game-dev bg-game-dev/10' : 
    track === 'content' ? 'border-content-blue bg-content-blue/10' : 
    'border-paradise bg-paradise/10';
    
  const trackTextColor = 
    track === 'game-dev' ? 'text-game-dev' : 
    track === 'content' ? 'text-content-blue' : 
    'text-paradise';
  
  return (
    <div 
      className={`border-r-4 ${trackColor} pr-8 py-6 relative text-right opacity-0 animate-fade-in-up`}
      style={{ animationDelay: `${delay}s`, animationFillMode: 'forwards' }}
    >
      {/* Circle marker on timeline */}
      <div className={`absolute right-[-11px] top-7 w-[18px] h-[18px] rounded-full ${track === 'game-dev' ? 'bg-game-dev' : track === 'content' ? 'bg-content-blue' : 'bg-paradise'}`}>
        <div className={`absolute inset-0 ${track === 'game-dev' ? 'bg-game-dev' : track === 'content' ? 'bg-content-blue' : 'bg-paradise'} rounded-full animate-ping opacity-20`} style={{ animationDuration: '12s' }}></div>
      </div>
      
      <span className={`font-mono font-bold ${trackTextColor}`}>{time}</span>
      <h3 className={`text-xl font-bold text-white mt-2 mb-1 ${
        language === 'ar' ? 'font-mokhtar' : 'font-sinter'
      }`}>{title}</h3>
      {speaker && <p className={`${trackTextColor} mb-2 ${
        language === 'ar' ? 'font-mokhtar' : 'font-sinter'
      }`}>{speaker}</p>}
      <p className={`text-gray-400 ${
        language === 'ar' ? 'font-mokhtar' : 'font-sinter'
      }`}>{description}</p>
    </div>
  );
};

// Day Tab component
const DayTab = ({ day, active, onClick }: { day: string; active: boolean; onClick: () => void }) => {
  const { language } = useTranslation();
  
  return (
    <button
      className={`py-2 px-6 rounded-full text-lg transition-all ${
        active ? 'bg-paradise text-white' : 'bg-dark-bg/50 text-gray-400 hover:text-white'
      } ${language === 'ar' ? 'font-mokhtar' : 'font-sinter'}`}
      onClick={onClick}
    >
      {day}
    </button>
  );
};

export default function Timeline() {
  const { language } = useTranslation();
  const [activeDay, setActiveDay] = useState(0);
  const sectionRef = useSectionAnimation();
  
  // Event schedule data
  const days = [
    {
      name: "اليوم الأول",
      events: [
        {
          time: "09:00 - 10:00",
          title: "تسجيل الحضور والإفطار",
          description: "استقبال وتسجيل المشاركين مع إفطار ترحيبي",
          track: "general" as const
        },
        {
          time: "10:00 - 11:00",
          title: "الكلمة الافتتاحية",
          description: "افتتاح الحدث والتعريف بالمسارات والفعاليات",
          speaker: "عبدالله القحطاني",
          track: "general" as const
        },
        {
          time: "11:15 - 12:30",
          title: "أساسيات تطوير الألعاب بمحرك Unity",
          description: "مقدمة لتطوير الألعاب باستخدام محرك Unity مع تطبيقات عملية",
          speaker: "أحمد الغامدي",
          track: "game-dev" as const
        },
        {
          time: "11:15 - 12:30",
          title: "بناء المحتوى الجاذب لجمهور الألعاب",
          description: "استراتيجيات إنشاء محتوى فعال وجذاب لمتابعي الألعاب الإلكترونية",
          speaker: "محمد السعيد",
          track: "content" as const
        },
        {
          time: "12:30 - 13:30",
          title: "استراحة الغداء",
          description: "وجبة غداء ووقت للتواصل",
          track: "general" as const
        },
      ]
    },
    {
      name: "اليوم الثاني",
      events: [
        {
          time: "09:30 - 10:00",
          title: "استقبال المشاركين",
          description: "القهوة الصباحية والاستقبال",
          track: "general" as const
        },
        {
          time: "10:00 - 11:30",
          title: "تصميم شخصيات الألعاب",
          description: "ورشة عمل في تصميم وتطوير شخصيات ألعاب جذابة",
          speaker: "لمى الدوسري",
          track: "game-dev" as const
        },
        {
          time: "10:00 - 11:30",
          title: "استراتيجيات التسويق للألعاب المستقلة",
          description: "كيفية تسويق الألعاب المستقلة بميزانيات محدودة",
          speaker: "نوف الشمري",
          track: "content" as const
        },
        {
          time: "11:45 - 13:00",
          title: "تجربة المستخدم في الألعاب",
          description: "تحسين تجربة اللاعبين وتصميم واجهات مستخدم فعالة",
          speaker: "سارة العتيبي",
          track: "game-dev" as const
        },
      ]
    },
  ];
  
  return (
    <section ref={sectionRef} className="py-24 bg-dark-bg relative overflow-hidden section-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('/grid.svg')] bg-repeat opacity-10" />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div 
          className="text-center mb-12 opacity-0 animate-fade-in-up"
          style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}
        >
          <h2 className={`text-4xl md:text-5xl font-bold text-white mb-4 ${
            language === 'ar' ? 'font-mokhtar' : 'font-sinter'
          }`}>
            جدول الفعاليات
          </h2>
          <p className={`text-xl text-gray-400 max-w-2xl mx-auto ${
            language === 'ar' ? 'font-mokhtar' : 'font-sinter'
          }`}>
            تعرف على برنامج الفعاليات والمواعيد
          </p>
        </div>
        
        {/* Day selector */}
        <div className="flex justify-center gap-4 mb-12">
          {days.map((day, index) => (
            <DayTab
              key={index}
              day={day.name}
              active={activeDay === index}
              onClick={() => setActiveDay(index)}
            />
          ))}
        </div>
        
        {/* Timeline */}
        <div className="max-w-3xl mx-auto">
          {days[activeDay].events.map((event, index) => (
            <TimelineEvent
              key={index}
              time={event.time}
              title={event.title}
              description={event.description}
              speaker={event.speaker}
              track={event.track}
              delay={0.3 + index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
