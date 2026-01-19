'use client';

import Image from 'next/image';
import { useTranslation } from '../hooks/useLanguage';
import { ExternalLink, Calendar, Clock, MapPin, Sparkles } from 'lucide-react';

export default function SavvyMasterclass() {
  const { language } = useTranslation();
  const isRTL = language === 'ar';

  const content = {
    ar: {
      title: 'Savvy Masterclass',
      speaker: 'محمد الشيخ',
      speakerTitle: 'الرئيس التنفيذي لشركة Games Ventures',
      date: '29 يناير',
      time: '4 مساءً - 6 مساءً',
      location: 'جامعة الملك فهد للبترول والمعادن - الظهران',
      online: 'بث مباشر متاح عبر الإنترنت',
      description: 'اكتشف لماذا الألعاب الجيدة تُسلّي — والألعاب الرائعة تُحقق الأرباح. انضم إلينا في جلسة تفاعلية تستكشف التوازن الدقيق بين المتعة والنجاح المالي، وكيف يمكن لنماذج تحقيق الدخل الاستراتيجية أن تطيل عمر اللعبة وتمكّن الاستوديوهات من الاستمرار في الإبداع.',
      highlights: [
        'قصص نجاح حقيقية من صناعة الألعاب',
        'سيكولوجية واستراتيجية الألعاب المربحة',
        'تصميم تجارب تجعل اللاعبين يعودون',
      ],
      audience: 'للمطورين والمصممين والمنتجين والمستثمرين',
      cta: 'سجل الآن مجاناً',
      free: 'مجاني',
    },
    en: {
      title: 'Savvy Masterclass',
      speaker: 'Mohamed El Sheakh',
      speakerTitle: 'CEO of Games Ventures',
      date: 'January 29th',
      time: '4 PM - 6 PM',
      location: 'KFUPM, Dhahran',
      online: 'Also streamed live online',
      description: 'Discover why good games entertain—great games monetize. Join us for a thought-provoking session exploring the delicate balance between fun and financial success, and how strategic monetization models can extend a game\'s lifespan and empower studios to keep creating.',
      highlights: [
        'Real-world success stories from the industry',
        'Psychology & strategy behind profitable games',
        'Design experiences that keep players coming back',
      ],
      audience: 'For developers, designers, producers & investors',
      cta: 'Register Now - Free',
      free: 'Free',
    },
  };

  const t = content[language as 'ar' | 'en'];

  return (
    <div className="container mx-auto px-4 sm:px-6">
      <div className="max-w-5xl mx-auto relative">
        <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-[#2b1322]/96 via-[#180b15]/98 to-[#0f070d]/98 p-5 sm:p-8 md:p-12 shadow-[0_38px_90px_-50px_rgba(236,1,68,0.35)]">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ec0144]/70 via-[#cb01b6]/60 to-transparent" />
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_20%_18%,rgba(236,1,68,0.22),transparent_55%)]" />
          <div className="relative z-10">
            {/* Free Badge - Floating */}
            <div className={`absolute top-0 ${isRTL ? 'left-0' : 'right-0'} -mt-3 sm:-mt-4 ${isRTL ? '-ml-1 sm:-ml-2' : '-mr-1 sm:-mr-2'}`}>
              <span className="inline-flex items-center gap-1 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#ec0144] to-[#cb01b6] rounded-full shadow-lg shadow-[#ec0144]/50">
                <Sparkles className="w-3 h-3 sm:w-4 sm:h-4" />
                {t.free}
              </span>
            </div>

            {/* Title & Speaker */}
            <div className="mb-6 sm:mb-8">
              <h3 className={`text-2xl sm:text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-[#ec0144] via-[#cb01b6] to-[#ec0144] leading-tight ${isRTL ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
                {t.title}
              </h3>
              <div className={`flex flex-col sm:flex-row items-center gap-4 sm:gap-6 ${isRTL ? 'sm:flex-row-reverse' : ''}`}>
                <div className="relative h-28 w-28 sm:h-32 sm:w-32 md:h-40 md:w-40 overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                  <Image
                    src="/Mohamed-El-Sheakh-Headshot.png"
                    alt={t.speaker}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 112px, (max-width: 1024px) 128px, 160px"
                  />
                </div>
                <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
                  <p className={`text-xl sm:text-2xl md:text-3xl text-white font-bold mb-1 ${isRTL ? 'font-mokhtar' : 'font-sinter'}`}>
                    {t.speaker}
                  </p>
                  <p className={`text-sm sm:text-base md:text-lg text-[#03E0DE] font-medium ${isRTL ? 'font-mokhtar' : 'font-sinter'}`}>
                    {t.speakerTitle}
                  </p>
                </div>
              </div>
            </div>

            {/* Event Details - Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-6 sm:mb-8">
              <div className={`flex items-center gap-2 sm:gap-3 bg-white/5 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 border border-white/10 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="w-8 h-8 sm:w-10 sm:h-10 flex-shrink-0 rounded-lg bg-[#ec0144]/20 flex items-center justify-center">
                  <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-[#ec0144]" />
                </div>
                <span className={`text-sm sm:text-base text-white font-medium ${isRTL ? 'font-mokhtar' : 'font-sinter'}`}>{t.date}</span>
              </div>
              <div className={`flex items-center gap-2 sm:gap-3 bg-white/5 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 border border-white/10 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="w-8 h-8 sm:w-10 sm:h-10 flex-shrink-0 rounded-lg bg-[#cb01b6]/20 flex items-center justify-center">
                  <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-[#cb01b6]" />
                </div>
                <span className={`text-sm sm:text-base text-white font-medium ${isRTL ? 'font-mokhtar' : 'font-sinter'}`}>{t.time}</span>
              </div>
              <div className={`flex items-center gap-2 sm:gap-3 bg-white/5 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 border border-white/10 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="w-8 h-8 sm:w-10 sm:h-10 flex-shrink-0 rounded-lg bg-[#03E0DE]/20 flex items-center justify-center">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-[#03E0DE]" />
                </div>
                <span className={`text-sm sm:text-base text-white font-medium truncate ${isRTL ? 'font-mokhtar' : 'font-sinter'}`}>{t.location}</span>
              </div>
            </div>

            {/* Online badge */}
            <p className={`inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-[#03E0DE]/10 border border-[#03E0DE]/30 rounded-full text-xs sm:text-sm text-[#03E0DE] mb-6 sm:mb-8 ${isRTL ? 'font-mokhtar' : 'font-sinter'}`}>
              🌐 {t.online}
            </p>

            {/* Description */}
            <p className={`text-gray-300 leading-relaxed text-sm sm:text-lg md:text-xl mb-6 sm:mb-8 ${isRTL ? 'text-right font-mokhtar' : 'text-left font-sinter'}`}>
              {t.description}
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 mb-6 sm:mb-8">
              {t.highlights.map((item, index) => (
                <div 
                  key={index} 
                  className={`flex items-start gap-2 sm:gap-3 p-3 sm:p-4 bg-gradient-to-br from-white/5 to-transparent rounded-lg sm:rounded-xl border border-white/5 ${isRTL ? 'flex-row-reverse text-right' : 'text-left'}`}
                >
                  <span className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-r from-[#ec0144] to-[#cb01b6] flex items-center justify-center text-white text-xs font-bold">
                    ✓
                  </span>
                  <span className={`text-sm sm:text-base text-gray-200 ${isRTL ? 'font-mokhtar' : 'font-sinter'}`}>{item}</span>
                </div>
              ))}
            </div>

            {/* Audience & CTA */}
            <div className={`flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 pt-5 sm:pt-6 border-t border-white/10 ${isRTL ? 'sm:flex-row-reverse' : ''}`}>
              <p className={`text-sm sm:text-base text-gray-400 text-center sm:text-left ${isRTL ? 'sm:text-right font-mokhtar' : 'font-sinter'}`}>
                {t.audience}
              </p>
              
              {/* CTA Button */}
              <a
                href="https://savvyacademy.sa/savvy-masterclass/"
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative inline-flex items-center justify-center gap-2 sm:gap-3 w-full sm:w-auto px-6 sm:px-10 py-4 sm:py-5 rounded-full font-bold text-white text-base sm:text-lg overflow-hidden hover:opacity-90 transition-opacity ${isRTL ? 'flex-row-reverse font-mokhtar' : 'font-sinter'}`}
              >
                {/* Button glow */}
                <span className="absolute inset-0 bg-gradient-to-r from-[#ec0144] via-[#cb01b6] to-[#ec0144]" />
                <span className={`relative flex items-center gap-2 sm:gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  {t.cta}
                  <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
