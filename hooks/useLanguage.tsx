'use client';

import React, {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from 'react';

export type Language = 'ar' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);
const LANGUAGE_STORAGE_KEY = 'language';
const LANGUAGE_EVENT = 'gamingplus-language-change';
let hydrationReady = false;

const getStoredLanguage = (): Language => {
  if (typeof window === 'undefined') return 'ar';
  if (!hydrationReady) return 'ar';
  const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY) as Language | null;
  return stored === 'ar' || stored === 'en' ? stored : 'ar';
};

const subscribeToLanguage = (callback: () => void) => {
  if (typeof window === 'undefined') return () => undefined;
  const handler = (event?: Event) => {
    if (event && 'key' in event && event.key && event.key !== LANGUAGE_STORAGE_KEY) {
      return;
    }
    callback();
  };
  window.addEventListener('storage', handler as EventListener);
  window.addEventListener(LANGUAGE_EVENT, handler as EventListener);
  return () => {
    window.removeEventListener('storage', handler as EventListener);
    window.removeEventListener(LANGUAGE_EVENT, handler as EventListener);
  };
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const language = useSyncExternalStore<Language>(
    subscribeToLanguage,
    getStoredLanguage,
    () => 'ar'
  );

  const setLanguage = (lang: Language) => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    window.dispatchEvent(new Event(LANGUAGE_EVENT));
  };

  useEffect(() => {
    if (typeof window === 'undefined' || hydrationReady) return;
    hydrationReady = true;
    window.dispatchEvent(new Event(LANGUAGE_EVENT));
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    // Update document direction
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    document.documentElement.setAttribute('translate', 'no');
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

// Translation types
interface Translations {
  [key: string]: {
    ar: string;
    en: string;
  };
}

// Comprehensive translation dictionary
export const translations: Translations = {  // Navigation
  'nav.mainNavigation': {
    ar: 'محتوانا الرئيسي',
    en: 'Main Navigation'
  },
  'nav.home': {
    ar: 'الرئيسية',
    en: 'Home'
  },
  'nav.quests': {
    ar: 'المهام',
    en: 'Quests'
  },
  'nav.leaderboard': {
    ar: 'لوحة الصدارة',
    en: 'Leaderboard'
  },
  'nav.store': {
    ar: 'المتجر',
    en: 'Store'
  },
  'nav.info': {
    ar: 'المعلومات',
    en: 'Info'
  },
  'nav.about': {
    ar: 'من نحن',
    en: 'About'
  },
  'nav.whyGaming': {
    ar: 'لماذا قيمنق+ ؟',
    en: 'Why Gaming+?'
  },
  'nav.eventGoals': {
    ar: 'أهداف الحدث',
    en: 'Event Goals'
  },
  'nav.tracks': {
    ar: 'المسارات',
    en: 'Tracks'
  },
  'nav.register': {
    ar: 'التسجيل',
    en: 'Register'
  },
  'nav.speakers': {
    ar: 'المتحدثون',
    en: 'Speakers'
  },
  'nav.contact': {
    ar: 'تواصل',
    en: 'Contact'
  },
  'nav.sponsors': { 
    ar: 'الرعاة والشركاء', 
    en: 'Sponsors' },
  'nav.members': {
    ar: 'الأعضاء',
    en: 'Members'
  },

  // Hero Section
  'hero.title': {
    ar: 'قيمنق+',
    en: 'Gaming Plus'
  },
  'hero.subtitle': {
    ar: 'حيث يولد الأساطير',
    en: 'Where Legends Spawn'
  },
  'hero.description': {
    ar: 'أقوى فعالية احترافية في السعودية لتطوير مهارات صناعة الألعاب',
    en: 'The premier professional event of its kind in the Kingdom for developing gaming industry skills'
  },
  'hero.discoverMore': {
    ar: 'اعرف أكثر',
    en: 'Discover More'
  },
  // About Section
  'about.title': {
    ar: 'من نحن',
    en: 'About Us'
  },
  'about.subtitle': {
    ar: 'نبذة عن قيمنق + في جامعة الملك فهد للبترول والمعادن',
    en: 'About Gaming+ at King Fahd University of Petroleum and Minerals'
  },
  'about.gamingPlusTitle': {
    ar: 'قيمنق+',
    en: 'Gaming+'
  },
  'about.gamingPlusDescription': {
    ar: 'هو الحدث الاحترافي الأبرز من نوعه في المملكة، ويُقام بمبادرة من طلاب جامعة الملك فهد للبترول والمعادن، بهدف تمكين المواهب الشابة والارتقاء بصناعة الألعاب في المملكة. يجمع الحدث تحت مظلته مسارات متنوعة تشمل تطوير الألعاب، الرياضات الإلكترونية، صناعة المحتوى، البحث والابتكار، التراث الثقافي، وريادة الأعمال في مجال الألعاب.',
    en: 'The premier professional event of its kind in the Kingdom, organized by students of King Fahd University of Petroleum and Minerals, aimed at empowering young talents and advancing the gaming industry in the Kingdom. The event brings together diverse tracks including game development, esports, content creation, research and innovation, cultural heritage, and gaming entrepreneurship.'
  },
  'about.visionTitle': {
    ar: 'الرؤية والرسالة',
    en: 'Vision & Mission'
  },
  'about.visionDescription': {
    ar: 'أن يكون قيمنق جامعة الملك فهد الحدث الجامعي الأبرز والأكثر تأثيرًا في مجال الألعاب من خلال منصة متكاملة تجمع بين الإبداع، التنافس، الابتكار، والثقافة. يهدف الحدث إلى تمكين المشاركين من تطوير مهاراتهم التقنية، الإبداعية، والثقافية عبر مسارات متخصصة.',
    en: 'To make KFUPM Gaming+ the premier and most impactful university event in gaming through an integrated platform that combines creativity, competition, innovation, and culture. The event aims to empower participants to develop their technical, creative, and cultural skills through specialized tracks.'
  },
  'info.about': { ar: 'معلومات عن', en: 'About' },
  'info.eventDetails': { ar: 'تفاصيل الحدث', en: 'Event Details' },
  'info.committees': { ar: 'لجان قيمنق+', en: 'Gaming+ Committees' },
  'info.goals': { ar: 'أهداف قيمنق+', en: 'Gaming+ Goals' },
  'info.seeAll': { ar: 'عرض كل المعلومات', en: 'See all info' },
  'info.committees.pmo': { ar: 'مكتب إدارة المشاريع (PMO)', en: 'Project Management Office (PMO)' },
  'info.committees.partnerships': { ar: 'الشراكات والعلاقات العامة', en: 'Partnerships & Public Relations' },
  'info.committees.marketing': { ar: 'التسويق والإعلام', en: 'Marketing & Media' },
  'info.committees.technology': { ar: 'التقنية', en: 'Technology' },
  'info.committees.competitions': { ar: 'المسابقات والمنصة', en: 'Competitions & Stage' },
  'info.committees.events': { ar: 'الفعاليات والمعارض', en: 'Events & Exhibitions' },
  'info.committees.operations': { ar: 'العمليات واللوجستيات', en: 'Operations & Logistics' },
  'info.event.locationLabel': { ar: 'الموقع', en: 'Location' },
  'info.event.locationValue': {
    ar: 'جامعة الملك فهد للبترول والمعادن، الظهران، المملكة العربية السعودية',
    en: 'King Fahd University of Petroleum & Minerals Dhahran, Saudi Arabia',
  },
  'info.event.dateLabel': { ar: 'التاريخ', en: 'Date' },
  'info.event.dateValue': { ar: '28 - 31 يناير 2026', en: 'January 28 - 31, 2026' },
  'info.event.timeLabel': { ar: 'الوقت', en: 'Time' },
  'info.event.timeValue': { ar: '04:00 مساءً - 10:30 مساءً', en: '04:00 PM - 10:30 PM' },
  'about.whyGamingTitle': {
    ar: 'لماذا قيمنق+ ؟',
    en: 'Why Gaming+?'
  },
  'about.gamingSectorTitle': {
    ar: 'قطاع الألعاب في المملكة العربية السعودية',
    en: 'Gaming Sector in Saudi Arabia'
  },
  'about.vision2030Title': {
    ar: 'رؤية 2030:',
    en: 'Vision 2030:'
  },
  'about.vision2030Description': {
    ar: 'تستثمر السعودية 142.5 مليار ريال سعودي لتنوّع اقتصادها ولتصبح مركزاً عالمياً للألعاب بحلول عام 2030 (CGCSaudi).',
    en: 'Saudi Arabia invests 142.5 billion Saudi Riyals to diversify its economy and become a global gaming hub by 2030 (CGCSaudi).'
  },
  'about.growingMarketTitle': {
    ar: 'السوق المتنامي:',
    en: 'Growing Market:'
  },
  'about.growingMarketDescription': {
    ar: 'من المتوقع أن ينمو سوق الألعاب السعودي من 3.75 مليار ريال سعودي في 2021 إلى 25.5 مليار ريال سعودي بحلول عام 2030 (Mastercard).',
    en: 'The Saudi gaming market is expected to grow from 3.75 billion Saudi Riyals in 2021 to 25.5 billion Saudi Riyals by 2030 (Mastercard).'
  },
  'about.youthParticipationTitle': {
    ar: 'مشاركة الشباب:',
    en: 'Youth Participation:'
  },
  'about.youthParticipationDescription': {
    ar: 'مع كون 67% من السكان من اللاعبين، يقود الشباب السعودي النمو السريع في قطاع الألعاب (Arab News).',
    en: 'With 67% of the population being gamers, Saudi youth are driving rapid growth in the gaming sector (Arab News).'
  },
  'about.esportsWorldCupTitle': {
    ar: 'كأس العالم للرياضات الإلكترونية:',
    en: 'Esports World Cup:'
  },
  'about.esportsWorldCupDescription': {
    ar: 'استضافت السعودية كأس العالم للرياضات الإلكترونية، بجوائز تتجاوز 225 مليون ريال سعودي، وجذبت 1,500 إعلامي من أنحاء العالم (Alarabiya).',
    en: 'Saudi Arabia hosted the Esports World Cup with prizes exceeding 225 million Saudi Riyals, attracting 1,500 media professionals from around the world (Alarabiya).'
  },  'about.whyKFUPMTitle': {
    ar: 'لماذا جامعة الملك فهد للبترول والمعادن؟',
    en: 'Why King Fahd University of Petroleum and Minerals?'
  },
  'about.innovationTitle': {
    ar: 'الابتكار:',
    en: 'Innovation:'
  },
  'about.innovationDescription': {
    ar: 'تعمل جامعة الملك فهد للبترول والمعادن حالياً على تطوير منهج يُعنى بثقافة الألعاب. كما تهدف إلى إنشاء 4 ألعاب مستقبلاً لجوانب عام 2028 (منصة ألعاب جامعة الملك فهد والرياضات الإلكترونية).',
    en: 'King Fahd University of Petroleum and Minerals is currently developing a curriculum focused on gaming culture. It also aims to create 4 games in the future for aspects of 2028 (KFUPMGamingandEsports).'
  },
  'about.empowermentTitle': {
    ar: 'التمكين:',
    en: 'Empowerment:'
  },
  'about.empowermentDescription': {
    ar: 'تسعى الجامعة لدعم نمو مطوري الألعاب في المملكة العربية السعودية من خلال معمل تطوير واختبار الألعاب الخاص بها الذي يتم إنشاؤه حالياً وفقاً لمواصفات AAA.',
    en: 'The university seeks to support the growth of game developers in Saudi Arabia through its game development and testing lab that is currently being established according to AAA specifications.'
  },
  'about.newProgramsTitle': {
    ar: 'برامج جديدة:',
    en: 'New Programs:'
  },
  'about.newProgramsDescription': {
    ar: 'استحداث مسارات دراسية جديدة متخصصة بالألعاب ضمن برامج البكالوريوس والماجستير.',
    en: 'Introducing new academic tracks specialized in gaming within undergraduate and graduate programs.'
  },
  'about.regionalLeadershipTitle': {
    ar: 'الريادة الإقليمية:',
    en: 'Regional Leadership:'
  },
  'about.regionalLeadershipDescription': {
    ar: 'تُعدّ جامعة الملك فهد للبترول والمعادن الأولى في المملكة ومنطقة الخليج والشرق الأوسط وشمال أفريقيا في عدد الأوراق العلمية المنشورة في الذكاء الاصطناعي (Aawsat).',
    en: 'King Fahd University of Petroleum and Minerals is ranked first in Saudi Arabia, the Gulf region, the Middle East, and North Africa in the number of published scientific papers in artificial intelligence (Aawsat).'
  },
  'about.eventGoalsTitle': {
    ar: 'أهداف الحدث',
    en: 'Event Goals'
  },
  'about.goal1Title': {
    ar: 'رفع الوعي المجتمعي بقطاع الألعاب والثقافة المرتبطة به',
    en: 'Raising community awareness of the gaming sector and its associated culture'
  },
  'about.goal1Description': {
    ar: 'الترويج للألعاب الرقمية وألعاب الطاولة، وصناعة المحتوى، والرياضات التنافسية، كمسارات مهنية مجدية، وتسليط الضوء على تأثيرها في الابتكار، التعليم، والحفاظ على الهوية الثقافية.',
    en: 'Promoting digital games, board games, content creation, and competitive sports as viable career paths, highlighting their impact on innovation, education, and cultural identity preservation.'
  },
  'about.goal2Title': {
    ar: 'تعزيز الرياضات الإلكترونية والذهنية كمجال احترافي',
    en: 'Promoting esports and mind sports as professional fields'
  },
  'about.goal2Description': {
    ar: 'تنظيم بطولات احترافية في ألعاب الفيديو وألعاب الطاولة، مع ورش تدريبية وجلسات تطوير مهارات بإشراف محترفين، لتأهيل لاعبين قادرين على المنافسة محليًا ودوليًا.',
    en: 'Organizing professional tournaments in video games and board games, with training workshops and skill development sessions supervised by professionals, to qualify players capable of competing locally and internationally.'
  },
  'about.goal3Title': {
    ar: 'تشجيع تطوير الألعاب المحلية والابتكار التقني',
    en: 'Encouraging local game development and technical innovation'
  },
  'about.goal3Description': {
    ar: 'إطلاق تحديات Game Jam وهاكاثونات، واستضافة ورش متخصصة في تصميم الألعاب، وتقنيات الذكاء الاصطناعي والواقع الممتد المرتبطة بالألعاب، لتحفيز الإبداع المحلي وإيجاد حلول جديدة في صناعة الألعاب.',
    en: 'Launching Game Jam challenges and hackathons, hosting specialized workshops in game design, AI technologies, and extended reality related to games, to stimulate local creativity and find new solutions in the gaming industry.'
  },
  'about.goal4Title': {
    ar: 'دعم صناع المحتوى وتنمية مهاراتهم الرقمية',
    en: 'Supporting content creators and developing their digital skills'
  },
  'about.goal4Description': {
    ar: 'توفير ورش عمل ولقاءات مع مؤثرين في مجالات البث، التعديل، والبودكاست، بالإضافة إلى مسابقات لأفضل محتوى مرئي ومسموع وتعاونات مع مؤثرين محليين وعالميين.',
    en: 'Providing workshops and meetings with influencers in streaming, editing, and podcasting, plus competitions for best visual and audio content and collaborations with local and international influencers.'
  },
  'about.goal5Title': {
    ar: 'تمكين ريادة الأعمال في مجال الألعاب',
    en: 'Enabling entrepreneurship in gaming'
  },
  'about.goal5Description': {
    ar: 'إتاحة منصات لعرض أفكار ومشاريع الألعاب أمام مستثمرين وحاضنات أعمال، مع تنظيم جلسات إرشادية وفعاليات لدعم المشاريع الناشئة.',
    en: 'Providing platforms to showcase gaming ideas and projects to investors and business incubators, organizing mentoring sessions and events to support startups.'
  },
  'about.goal6Title': {
    ar: 'بناء شبكة مهنية شاملة ومستدامة',
    en: 'Building a comprehensive and sustainable professional network'
  },
  'about.goal6Description': {
    ar: 'تسهيل التواصل بين الطلبة، المطورين، المستثمرين، والمؤسسات الأكاديمية والصناعية من خلال فعاليات تفاعلية وورش عمل وشبكات دعم مهني لإتاحة الفرص التدريبية والوظيفية للطلاب وحديثي التخرج وذوي الخبرة.',
    en: 'Facilitating communication between students, developers, investors, and academic and industrial institutions through interactive events, workshops, and professional support networks to provide training and job opportunities for students, recent graduates, and experienced professionals.'
  },
  'about.goal7Title': {
    ar: 'الاحتفاء بالتراث الثقافي كمصدر إلهام للألعاب',
    en: 'Celebrating cultural heritage as inspiration for games'
  },
  'about.goal7Description': {
    ar: 'عرض الألعاب التقليدية والقصص الشعبية من مختلف الثقافات، وتحفيز المشاركين على إعادة تصورها كألعاب رقمية أو ورقية، مما يعزز التبادل الثقافي والإبداع.',
    en: 'Showcasing traditional games and folk stories from various cultures, encouraging participants to reimagine them as digital or paper games, promoting cultural exchange and creativity.'
  },
  'about.goal8Title': {
    ar: 'تعزيز البحث العلمي والابتكار في مجالات الألعاب',
    en: 'Promoting scientific research and innovation in gaming fields'
  },  'about.goal8Description': {
    ar: 'تنظيم معارض وجلسات نقاش علمية لعرض أبحاث ومشاريع طلابية وأكاديمية، ومشاركة خبراء في تقنيات الواقع الافتراضي والمعزز، والذكاء الاصطناعي وتأثيرها في صناعة الألعاب.',
    en: 'Organizing exhibitions and scientific discussion sessions to showcase student and academic research and projects, featuring experts in virtual and augmented reality technologies, AI, and their impact on the gaming industry.'
  },
  

  // Features Section
  'features.title': {
    ar: 'المسارات الاحترافية',
    en: 'Professional Tracks'
  },
  'features.subtitle': {
    ar: 'انضم إلى المسارات التعليمية المتخصصة وطور مهاراتك مع نخبة من الخبراء في صناعة الألعاب',
    en: 'Join specialized educational tracks and develop your skills with elite experts in the gaming industry'
  },
  'features.gameDev.title': {
    ar: 'تطوير الالعاب',
    en: 'Game Development'
  },
  'features.gameDev.description': {
    ar: 'يهدف هذا المسار إلى زيادة الوعي وتسليط الضوء على أهمية تطوير الألعاب في المملكة، من خلال دعم المطورين المحليين في مجالي ألعاب الفيديو وألعاب الطاولة، وتحسين مهاراتهم لتمكينهم من المنافسة على المستوى العالمي.',
    en: 'This track aims to raise awareness and highlight the importance of game development in the Kingdom by supporting local developers in video games and board games, improving their skills to enable them to compete globally.'
  },
  'features.esports.title': {
    ar: 'الرياضة الإلكترونية',
    en: 'Esports'
  },
  'features.esports.description': {
    ar: 'يركز هذا المسار على تعزيز روح التحدي والتنافس من خلال تنظيم بطولات احترافية تشمل ألعاب الفيديو وألعاب الطاولة، بهدف تطوير قدرات اللاعبين المحليين وتهيئتهم للمشاركة في المحافل الإقليمية والعالمية.',
    en: 'This track focuses on enhancing competitive spirit through organizing professional tournaments including video games and board games, aiming to develop local players\' capabilities and prepare them for regional and international competitions.'
  },
  'features.contentCreation.title': {
    ar: 'صناعة المحتوى',
    en: 'Content Creation'
  },
  'features.contentCreation.description': {
    ar: 'يسعى هذا المسار إلى تمكين المبدعين من تطوير مهاراتهم في مجالات البث المباشر، الفيديو، البودكاست، والتوثيق، مع توفير فرص للقاء الجماهيري والمشاركة في مسابقات لأفضل محتوى مرئي وإعلامي ومسموع مرتبط بالألعاب.',
    en: 'This track aims to empower creators to develop their skills in live streaming, video, podcasting, and documentation, providing opportunities for public meetings and participation in competitions for the best visual, media, and audio content related to gaming.'
  },
  'features.research.title': {
    ar: 'البحث والابتكار',
    en: 'Research & Innovation'
  },
  'features.research.description': {
    ar: 'يُعنى هذا المسار بتسليط الضوء على أحدث الأبحاث والتقنيات المؤثرة في صناعة الألعاب، من خلال معارض علمية، جلسات حوارية، وهاكاثون ابتكاري يشجع على تطوير حلول جديدة.',
    en: 'This track focuses on highlighting the latest research and technologies impacting the gaming industry through scientific exhibitions, dialogue sessions, and an innovative hackathon that encourages developing new solutions.'
  },
  'features.heritage.title': {
    ar: 'التراث الثقافي',
    en: 'Cultural Heritage'
  },
  'features.heritage.description': {
    ar: 'يركز هذا المسار على استكشاف عناصر ثقافية متنوعة كالحكايات الشعبية، الموسيقى، الألعاب التقليدية، والأزياء، بهدف إلهام المشاركين لتحويلها إلى أفكار مبتكرة لألعاب.',
    en: 'This track focuses on exploring diverse cultural elements such as folk tales, music, traditional games, and costumes, aiming to inspire participants to transform them into innovative game ideas.'
  },
  'features.entrepreneurship.title': {
    ar: 'ريادة الاعمال',
    en: 'Entrepreneurship'
  },
  'features.entrepreneurship.description': {
    ar: 'يدعم هذا المسار رواد الأعمال في مجالات الألعاب من خلال مسابقات تطوير المشاريع، فرص عرض أمام المستثمرين، وجلسات تدريبية تساعد على تحويل الأفكار إلى منتجات.',
    en: 'This track supports entrepreneurs in gaming fields through project development competitions, presentation opportunities to investors, and training sessions that help transform ideas into products.'
  },

  // Stats Section
  'stats.title': {
    ar: 'إحصائيات الحدث خلال السنة الماضية',
    en: 'Last Year\'s Event Statistics'
  },
  'stats.subtitle': {
    ar: 'تعرف على أرقام مميزة من فعاليات قيمنق +',
    en: 'Discover impressive numbers from Gaming+ events'
  },
  'stats.visitors': {
    ar: 'زائر',
    en: 'Visitors'
  },
  'stats.registrations': {
    ar: 'مسجل',
    en: 'Registered'
  },
  'stats.socialViews': {
    ar: 'مشاهدات مواقع التواصل الاجتماعي',
    en: 'Social Media Views'
  },
  'stats.websiteVisitors': {
    ar: 'زوار الموقع الإلكتروني',
    en: 'Website Visitors'
  },

  // Sponsore Section 
  'sponsors.title': { ar: 'الرعاة والشركاء', en: 'Partners' },
  'sponsors.main': { ar: 'الراعي الرئيسي', en: 'Main Sponsorship' },
  'sponsors.strategic': { ar: 'الراعي الاستراتيجي', en: 'Strategic Sponsorship' },
  'sponsors.platinum': { ar: 'الرعاية البلاتينية', en: 'Platinum Sponsorship' },
  'sponsors.gold': { ar: 'الرعاية الذهبية', en: 'Gold Sponsorship' },
  'sponsors.silver': { ar: 'الرعاية الفضية', en: 'Silver Sponsorship' },
  'sponsors.success': { ar: 'شركاء النجاح', en: 'Success Partners' },
  'sponsors.diamond': { ar: 'شريك ماسي', en: 'Diamond Partner' },
  'sponsors.medical': { ar: 'شريك طبي', en: 'Medical Partner' },
  'sponsors.education': { ar: 'شريك تعليمي', en: 'Education Partner' },
  'sponsors.operational': { ar: 'شريك تشغيلي', en: 'Operational Partner' },
  'sponsors.knowledge': { ar: 'شريك معرفي', en: 'Knowledge Partner' },
  'sponsors.fragrance': { ar: 'راعي الطيب', en: 'Fragrance Sponsor' },
  'sponsors.media': { ar: 'الراعي الإعلامي', en: 'Media Sponsor' },
  'sponsors.closedTitle': { ar: 'صفحة الرعاة مغلقة مؤقتاً', en: 'Sponsors Page Temporarily Closed' },
  'sponsors.closedMessage': { ar: 'سيتم إعادة فتح صفحة الرعاة قريباً. تابعنا لمعرفة التحديثات القادمة.', en: 'We will reopen the sponsors page soon. Stay tuned for upcoming updates.' },
  'sponsors.closedCta': { ar: 'العودة للرئيسية', en: 'Back to Home' },

  'sponsors.modal.about': { ar: 'نبذة عنا', en: 'About Us' },
  'sponsors.modal.vision': { ar: 'الرؤية والرسالة', en: 'Vision & Mission' },

  // CTA Section
  'cta.title': {
    ar: 'كن جزءاً من الحدث الأضخم في مجال الألعاب',
    en: 'Be Part of the Biggest Gaming Event'
  },  // Footer Section
  'footer.title': {
    ar: 'قيمنق +',
    en: 'Gaming+'
  },
  'footer.gamingPlusTitle': {
    ar: 'قيمنق +',
    en: 'Gaming+'
  },
  'footer.gamingPlusDescription': {
    ar: 'الحدث الاحترافي الأول من نوعه في المملكة لتطوير مهارات صناعة وتطوير الألعاب',
    en: 'The first professional event of its kind in the Kingdom for developing gaming industry skills'
  },
  'footer.description': {
    ar: 'الحدث الاحترافي الأول من نوعه في المملكة لتطوير مهارات صناعة وتطوير الألعاب',
    en: 'The first professional event of its kind in the Kingdom for developing gaming industry skills'
  },
  'footer.quickLinks': {
    ar: 'روابط سريعة',
    en: 'Quick Links'
  },
  'footer.contactUs': {
    ar: 'تواصل معنا',
    en: 'Contact Us'
  },
  'footer.email': {
    ar: 'البريد الإلكتروني',
    en: 'Email'
  },
  'footer.emailPlaceholder': {
    ar: 'أدخل بريدك الإلكتروني',
    en: 'Enter your email'
  },
  'footer.subscribe': {
    ar: 'اشترك',
    en: 'Subscribe'
  },
  'footer.followUs': {
    ar: 'تابعنا',
    en: 'Follow Us'
  },
  'footer.copyright': {
    ar: '© 2026 Gaming+ . جميع الحقوق محفوظة',
    en: '© 2026 Gaming+ . All rights reserved'
  },
  
  // Template Page
  'template.title': {
    ar: 'شارك الجميع انضمامك لافضل حدث العاب في المملكة',
    en: 'Share Your Participation in the Kingdom\'s Best Gaming Event'
  },
  'template.subtitle': {
    ar: 'أنشئ صورة مخصصة باسمك مع هوية Gaming Plus',
    en: 'Create a custom image with your name featuring Gaming Plus branding'
  },
  'template.nameLabel': {
    ar: 'اكتب اسمك',
    en: 'Enter Your Name'
  },
  'template.namePlaceholder': {
    ar: 'أدخل اسمك هنا...',
    en: 'Enter your name here...'
  },
  'template.generateButton': {
    ar: 'إنشاء الصورة',
    en: 'Generate Image'
  },
  'template.generating': {
    ar: 'جاري الإنشاء...',
    en: 'Generating...'
  },
  'template.imageReady': {
    ar: 'صورتك جاهزة!',
    en: 'Your Image is Ready!'
  },
  'template.downloadButton': {
    ar: 'تحميل الصورة',
    en: 'Download Image'
  },
  'template.welcomeMessage': {
    ar: 'مرحباً بك في Gaming Plus',
    en: 'Welcome to Gaming Plus'
  },
  'template.eventDescription': {
    ar: 'الحدث الاحترافي الأول من نوعه في المملكة',
    en: 'The first professional event of its kind in the Kingdom'
  },

  // Countdown
  'countdown.title': { ar: 'كم باقي على الفعالية؟', en: 'Event Countdown' },
  'countdown.days':  { ar: 'يوم',                 en: 'Day' },
  'countdown.hours': { ar: 'ساعة',                en: 'Hour' },
  'countdown.mins':  { ar: 'دقيقة',               en: 'Minute' },
  'countdown.registrationOpen': { ar: 'التسجيل في الفعالية مفتوح الآن', en: 'Event Registration is Open' },
  'countdown.registerNow': { ar: 'سجّل الآن', en: 'Register Now' },
  'countdown.registerDesc': { ar: 'احجز مقعدك في أكبر فعالية للألعاب الإلكترونية', en: 'Secure your spot at the biggest gaming event' },

  // Hackathon Page
  'hackathon.badge': { ar: 'هاكاثون قيمنق بلس', en: 'Gaming Plus Hackathon' },
  'hackathon.tagline': { ar: 'جهّز فريقك، اختار مسارك، وقدّم فكرتك.', en: 'Form your crew, lock your track, and submit your idea.' },
  'hackathon.title': { ar: 'ابني شي يفرق في الساحة', en: 'Build something bold for the arena' },
  'hackathon.subtitle': { ar: 'اختار مسار، ضيف فريقك، واعرض فكرتك. نركز على الفرق اللي عندها نتائج واضحة، تنفيذ سريع، وتفكير إبداعي في الألعاب.', en: 'Choose a track, add your team, and pitch your concept. We\'re prioritizing teams with clear outcomes, fast execution, and creative gameplay thinking.' },
  
  'hackathon.buildWindow': { ar: 'التاريخ', en: 'Date' },
  'hackathon.buildWindowValue': { ar: '29 - 31 يناير', en: '29 - 31 Jan' },
  'hackathon.location': { ar: 'الموقع', en: 'Location' },
  'hackathon.locationValue': { ar: 'جامعة الملك فهد للبترول والمعادن', en: 'KFUPM' },
  'hackathon.teamSize': { ar: 'حجم الفريق', en: 'Team size' },
  'hackathon.teamSizeValue': { ar: '3-4 أعضاء', en: '3–4 members' },
  'hackathon.focus': { ar: 'التركيز', en: 'Focus' },
  'hackathon.focusValue': { ar: 'ألعاب · ذكاء اصطناعي · تسويق', en: 'Gaming · AI · Marketing' },
  
  'hackathon.eventDetails': { ar: 'تفاصيل الفعالية', en: 'Event details' },
  'hackathon.eventDetailsSubtitle': { ar: 'كل شي تحتاج تعرفه قبل تشارك.', en: 'Everything you need before you join.' },
  'hackathon.checkIn': { ar: 'التسجيل:', en: 'Check-in:' },
  'hackathon.checkInDesc': { ar: '8:30 الصبح — تعال بدري عشان تجهز فريقك.', en: '8:30 AM — arrive early for team setup.' },
  'hackathon.mentors': { ar: 'المرشدين:', en: 'Mentors:' },
  'hackathon.mentorsDesc': { ar: 'بيكون معاك دعم في المنتج والتصميم والبرمجة في الموقع.', en: 'Product, design, and engineering support on-site.' },
  'hackathon.judging': { ar: 'التحكيم:', en: 'Judging:' },
  'hackathon.judgingDesc': { ar: 'بنقيّم على التأثير وسرعة التنفيذ والجودة.', en: 'Weighted on impact, execution speed, and polish.' },
  'hackathon.demos': { ar: 'العروض:', en: 'Demos:' },
  'hackathon.demosDesc': { ar: 'عرض 4 دقايق + سؤال وجواب دقيقتين لكل فريق.', en: '4-minute pitch + 2-minute Q&A per team.' },
  
  'hackathon.registration': { ar: 'التسجيل', en: 'Registration' },
  'hackathon.yourTeamAndIdea': { ar: 'فريقك وفكرتك', en: 'Your team & idea' },
  'hackathon.required': { ar: 'مطلوب', en: 'Required' },
  
  'hackathon.chooseTrack': { ar: 'اختار مسارك', en: 'Choose your track' },
  'hackathon.chooseTrackDesc': { ar: 'اختار واحد من ثلاث مسارات. اضغط على علامة المعلومات عشان تشوف وش يتوقعون المحكمين.', en: 'Pick one of the three tracks. Use the info icon to see what judges expect to see.' },
  'hackathon.pleaseChooseTrack': { ar: 'لازم تختار مسار.', en: 'Please choose a track.' },
  
  'hackathon.track.gamification': { ar: 'القيمفيكاشن في مجالات مختلفة', en: 'Gamification in Various Domains' },
  'hackathon.track.gamification.desc': { 
    ar: 'ابتكر حلولاً تحوّل التجارب اليومية إلى رحلات تفاعلية شبيهة بالألعاب. يركز هذا المسار على استخدام عناصر الألعاب (مثل النقاط، المستويات، والمكافآت) لحل مشاكل حقيقية في مجالات مثل التعليم، الصحة، الأعمال، المالية، أو الترفيه. سيقوم المتقدمون بتصميم أنظمة مكافآت هادفة، وتدفقات مستخدم جذابة، وإظهار القيمة التي يقدمها التلعيب.',
    en: 'Create solutions that turn everyday experiences into engaging, game-like journeys. This track focuses on using game elements (such as points, levels, and rewards) to solve real problems in areas like education, health, business, finance, or entertainment. Applicants will design meaningful reward systems, engaging user flows, and show the value their gamification brings.'
  },
  'hackathon.track.gamification.output': { 
    ar: '• مفهوم تلعيب واضح لمجال مختار.\n• نموذج أولي بسيط أو تدفق أو ستوري بورد يوضح كيف يعمل التلعيب.\n• شرح مختصر للقيمة المُنشأة (مثل التفاعل، التحفيز، أو التعلم).\n• استكشاف كيف يمكن تطبيق نفس المفاهيم على تطبيق GOSI - Wafrah.',
    en: '• A clear gamified concept for a chosen domain.\n• A simple prototype, flow, or storyboard demonstrating how the gamification works.\n• A concise explanation of the value created (e.g. engagement, motivation, or learning).\n• Explore how the same concepts can be applied to the GOSI - Wafrah application.'
  },
  'hackathon.track.marketing': { ar: 'التسويق والربح من الألعاب', en: 'Marketing & Monetisation in Gaming' },
  'hackathon.track.marketing.desc': { 
    ar: 'يتناول هذا المسار كيفية وصول الألعاب إلى اللاعبين وتحقيق إيرادات مستدامة. سيختار المشاركون نماذج تحقيق الدخل المناسبة، ويحددون جمهورهم المستهدف، ويخططون لاستراتيجيات ترويجية، ويستكشفون طرق جذب اللاعبين والاحتفاظ بهم وتحويلهم. يُشجَّع أيضاً تحليل المنافسين وأساليب بناء المجتمع.',
    en: 'This track is about how games reach players and generate sustainable revenue. Participants will choose suitable monetisation models, define their target audience, plan promotional strategies, and explore ways to attract, retain, and convert players. Competitor analysis and community-building approaches are also encouraged.'
  },
  'hackathon.track.marketing.output': { 
    ar: '• خطة تحقيق دخل أساسية متوافقة مع مفهوم اللعبة.\n• خطة دخول سوق مبسطة تشمل الجمهور المستهدف، توجه الهوية، الجدول الزمني للحملة، وأمثلة للأصول الإبداعية (مثل نماذج، شعارات، أو أفكار إعلان/تريلر).\n• تقدير للإيرادات أو مبررات واضحة تدعم نموذج تحقيق الدخل المختار.\n• رحلة لاعب واضحة توضّح انتقال المستخدم من التجربة إلى الدفع.\n• استكشاف كيف يمكن استخدام نفس الآليات لتحفيز المستخدمين على الاستمرار في رحلتهم للتوعية المالية واستهلاك المحتوى التعليمي في تطبيق GOSI - Wafrah.',
    en: '• A basic monetisation plan aligned with the game concept.\n• A simple go-to-market plan including target audience, branding direction, campaign timeline, and sample creative assets (e.g. mock-ups, slogans, or trailer concepts).\n• A revenue estimate or clear reasoning supporting the chosen monetisation model.\n• A clear player journey showing how users move from trying the game to becoming paying customers.\n• Explore how the same mechanisms can be used to motivate users to continue their financial awareness journey and consistently consume educational content in the GOSI - Wafrah application.'
  },
  'hackathon.track.ai': { ar: 'الذكاء الاصطناعي وتحليل البيانات في الألعاب', en: 'AI & Data Analysis in Gaming' },
  'hackathon.track.ai.desc': { 
    ar: 'استكشف كيف يشكّل الذكاء الاصطناعي والبيانات مستقبل اللعب. يركز هذا المسار على استخدام الذكاء الاصطناعي للتخصيص، والشخصيات غير اللاعبة الذكية، والصعوبة التكيفية، والأتمتة. سيقوم المشاركون أيضاً بتحليل سلوك اللاعبين بشكل أخلاقي لتحسين تجربة اللعب.',
    en: 'Explore how AI and data shape the future of gameplay. This track focuses on using AI for personalisation, smart NPCs, adaptive difficulty, and automation. Participants will also analyse player behaviour ethically to enhance the gaming experience.'
  },
  'hackathon.track.ai.output': { 
    ar: '• مفهوم أو نموذج أولي بسيط يوضح استخدام الذكاء الاصطناعي في الألعاب.\n• توضيح واضح للبيانات المستخدمة، بما يشمل ما يتم جمعه ولماذا وكيف يتم تطبيقه.\n• شرح مختصر للفوائد المقدمة (مثل لعب أذكى أو تفاعل أعلى).\n• نموذج أو تدفق منطقي أساسي يوضح كيف يضيف الذكاء الاصطناعي قيمة لتجربة اللعب.\n• استكشاف خوارزمية تحاكي الوضع المالي للمستخدم بناءً على قراراته الحالية وتعرض حالته الاقتصادية بعد 5 و10 و15 و20 و25 سنة في تطبيق GOSI - Wafrah.',
    en: '• A concept or simple prototype demonstrating the use of AI in gaming.\n• A clear outline of the data used, including what is collected, why, and how it is applied.\n• A concise explanation of the benefits provided (e.g. smarter gameplay, improved engagement).\n• A basic model or logic flow showing how AI adds value to the game experience.\n• Explore an algorithm that simulates a user’s financial situation based on their current decisions and shows their economic status after 5, 10, 15, 20, and 25 years for the GOSI - Wafrah application.'
  },
  'hackathon.track.expectedOutput': { ar: 'المخرجات المتوقعة:', en: 'Expected Output:' },
  'hackathon.track.fullBadge': { ar: 'ممتلئ', en: 'Full' },
  'hackathon.track.fullStatus': { ar: 'المقاعد ممتلئة، التسجيل مغلق.', en: 'Capacity reached. Registration closed.' },
  'hackathon.track.fullCta': { ar: 'المسار ممتلئ', en: 'Track full' },
  
  'hackathon.teamName': { ar: 'اسم الفريق', en: 'Team name' },
  'hackathon.reason': { ar: 'ليش اخترت هالمسار؟', en: 'Reason for joining this track' },
  'hackathon.reasonPlaceholder': { ar: 'ليش هالمسار يناسب أهدافك...', en: 'Why this track fits your goals...' },
  'hackathon.idea': { ar: 'الفكرة / مفهوم المشروع', en: 'Idea/Project concept' },
  'hackathon.ideaPlaceholder': { ar: 'وش بتسوي؟', en: 'What are you building?' },
  'hackathon.ideaBrief': { ar: 'شرح مختصر لفكرتك / مفهوم المشروع:', en: 'Brief explanation of your idea/project concept:' },
  'hackathon.ideaBriefPlaceholder': { ar: 'اشرح فكرتك بإيجاز...', en: 'Briefly explain your idea...' },
  'hackathon.whyYou': { ar: 'ليش نختار فريقك عن غيره؟', en: 'Why should we select your team over others?' },
  'hackathon.whyYouPlaceholder': { ar: 'وش يميز فريقك؟', en: 'What makes your team different?' },
  
  'hackathon.skills': { ar: 'المهارات', en: 'Relevant skills' },
  'hackathon.skillsPlaceholder': { ar: 'مهاراتك الأساسية (تصميم، برمجة، منتج، نمو...)', en: 'Key skills (design, dev, product, growth...)' },
  'hackathon.tools': { ar: 'البرمجة / الأدوات / البرامج', en: 'Programming / Tools / Software' },
  'hackathon.toolsPlaceholder': { ar: 'اللغات / المحركات / الأدوات (مثلاً Unity، Python، Figma)', en: 'Languages / engines / tools (e.g., Unity, Python, Figma)' },
  'hackathon.experience': { ar: 'خبراتك السابقة', en: 'Previous experience' },
  'hackathon.experiencePlaceholder': { ar: 'مشاريع سابقة، مسابقات، أو أدوار (باختصار)', en: 'Past projects, competitions, or roles (brief)' },
  'hackathon.experienceExamples': { ar: 'أمثلة: تصميم ألعاب، UI/UX، تحليل بيانات، AI/ML، بناء مجتمعات، تسويق، Unity، Python، SQL، Figma، أو مسابقات/أبحاث سابقة مع دورك.', en: 'Examples: game design, UI/UX, data analysis, AI/ML, community building, monetization, Unity, Python, SQL, Figma, or past competitions/research with your role.' },
  
  'hackathon.teamRoster': { ar: 'قائمة الفريق', en: 'Team roster' },
  'hackathon.teamRosterRange': { ar: '3-4 أعضاء', en: '3–4 members' },
  'hackathon.teamRosterDesc': { ar: 'الأعضاء 1-3 مطلوبين. العضو 4 اختياري. حط الاسم الكامل، الهويات، الإيميل الشخصي/الجامعي، الجوال، الكلية، والمستوى لكل عضو.', en: 'Members 1–3 are required. Member 4 is optional. Add each member\'s full name, IDs, personal/KFUPM email, mobile, school, and standing.' },
  'hackathon.teamMemberLabel': { ar: 'عضو الفريق {number}', en: 'Team Member {number}' },
  'hackathon.teamMemberOptionalLabel': { ar: 'عضو الفريق {number} (اختياري)', en: 'Team Member {number} (optional)' },
  'hackathon.member.fullName': { ar: 'الاسم الكامل', en: 'Full Name' },
  'hackathon.member.studentId': { ar: 'الرقم الجامعي (جامعة الملك فهد إن وجد)', en: 'Student ID (KFUPM, if applicable)' },
  'hackathon.member.nationalId': { ar: 'الهوية الوطنية (لغير طلاب جامعة الملك فهد)', en: 'National ID (if not KFUPM student)' },
  'hackathon.member.personalEmail': { ar: 'البريد الشخصي', en: 'Personal Email' },
  'hackathon.member.kfupmEmail': { ar: 'البريد الجامعي (جامعة الملك فهد إن وجد)', en: 'KFUPM Email (if applicable)' },
  'hackathon.member.mobile': { ar: 'رقم الجوال', en: 'Mobile Number' },
  'hackathon.member.school': { ar: 'المدرسة / الجامعة (لغير طلاب جامعة الملك فهد)', en: 'School / University (if not KFUPM)' },
  'hackathon.member.standing': { ar: 'المستوى الدراسي / السنة', en: 'Student Standing / Year' },
  'hackathon.member.addAnother': { ar: 'أضف عضوًا آخر', en: 'Add another member' },
  'hackathon.member.nationalIdError': { ar: 'رقم الهوية يجب أن يكون 10 أرقام.', en: 'National ID must be exactly 10 digits.' },
  'hackathon.member.mobileError': { ar: 'رقم الجوال يجب أن يكون 10 أرقام.', en: 'Mobile number must be exactly 10 digits.' },

  // Hackathon Brief Page
  'hackathonBrief.badge': { ar: 'ملخص الهاكاثون', en: 'Hackathon Brief' },
  'hackathonBrief.title': { ar: 'هاكاثون يجمع العقول الشابة', en: 'A Hackathon Uniting Young Minds' },
  'hackathonBrief.hero': {
    ar: 'لتطوير حلول تقنية مبتكرة في صناعة الألعاب، مع تركيز على الذكاء الاصطناعي، الواقع الممتد، وتحليل البيانات. يمنح المشاركين فرصة التعاون وعرض أفكارهم أمام خبراء الصناعة.',
    en: 'Build innovative solutions for the games industry with a focus on AI, extended reality, and data insights. Teams collaborate and pitch directly to industry experts.'
  },
  'hackathonBrief.overviewTitle': { ar: 'لمحة عامة', en: 'Overview' },
  'hackathonBrief.overview1': {
    ar: 'مسابقة مكثفة لمدة 48 ساعة تجمع مطوري الألعاب، المصممين، ورواد الأعمال في مسارات مركزة.',
    en: 'A fast-paced 48-hour sprint uniting developers, designers, and entrepreneurs across focused tracks.'
  },
  'hackathonBrief.overview2': {
    ar: 'ورش عمل مصغرة وإرشاد مباشر من خبراء في الذكاء الاصطناعي وتصميم الألعاب وتجارب الواقع الممتد.',
    en: 'Mini workshops and on-site mentorship covering AI, game design, and immersive experiences.'
  },
  'hackathonBrief.overview3': {
    ar: 'لجان تحكيم من شركاء الصناعة تقيم الأثر، سرعة التنفيذ، ورؤية العمل بعد الحدث.',
    en: 'Industry judges evaluate impact, speed of execution, and post-event vision.'
  },
  'hackathonBrief.focusAreas': { ar: 'محاور التركيز', en: 'Focus areas' },
  'hackathonBrief.focus1': { ar: 'نحوّل الأفكار لمشاريع تكبر', en: 'Transform ideas into scalable projects' },
  'hackathonBrief.focus2': { ar: 'إرشاد قوي من خبراء وروّاد أعمال', en: 'Intensive mentorship from experts and entrepreneurs' },
  'hackathonBrief.focus3': { ar: 'تعرض مشروعك قدّام المحكّمين والمستثمرين', en: 'Present projects to judges and investors' },
  'hackathonBrief.stats.days': { ar: '31 - 29 يناير', en: '31 - 29 Jan' },
  'hackathonBrief.stats.experts': { ar: 'العديد من المرشدين والمحكمين', en: 'Many mentors & judges' },
  'hackathonBrief.stats.teams': { ar: 'حتى 30 فريقاً', en: 'Up to 30 teams' },
  'hackathonBrief.ctaTitle': { ar: 'جاهز تنضم؟', en: 'Ready to join?' },
  'hackathonBrief.ctaDesc': { ar: 'سجل فريقك وادخل التجربة الكاملة مع Gaming+ Hackathon', en: 'Register your team and experience the full Gaming+ Hackathon journey.' },
  'hackathonBrief.ctaButton': { ar: 'اذهب لصفحة التسجيل', en: 'Go to registration' },
  'hackathonBrief.secondaryButton': { ar: 'اكتشف المسارات', en: 'Explore tracks' },

  // Shark Tank Section
  'hackathonBrief.sharkTank.title': { ar: 'شارك تانك', en: 'Shark Tank' },
  'hackathonBrief.sharkTank.date': { ar: 'التاريخ: 05 فبراير 2026', en: 'Date: 05 Feb 2026' },
  'hackathonBrief.sharkTank.advancement': { ar: 'أفضل 3 فرق من كل مسار سيتأهلون لهذه المرحلة.', en: 'The top 3 teams from each track will advance to this phase.' },
  'hackathonBrief.sharkTank.desc1': { ar: 'منصة استثمارية واستقطابية بعد الهاكاثون تربط الرعاة وشركاء النجاح بأفكار الألعاب ذات الإمكانيات العالية والشركات الناشئة في مراحلها الأولى.', en: 'A post-hackathon investment and scouting platform connecting sponsors and success partners with high-potential gaming ideas and early-stage startups.' },
  'hackathonBrief.sharkTank.desc2': { ar: 'توفر للشركات وصولاً مبكراً للمشاريع المولودة من الهاكاثون والمشاريع الناشئة الخارجية في مجال الألعاب.', en: 'Provides companies with early access to hackathon-born projects and external early-stage gaming ventures.' },
  'hackathonBrief.sharkTank.desc3': { ar: 'تمكّن فرق الطلاب والشركات الناشئة من العرض مباشرة أمام المستثمرين وقادة الصناعة للحصول على تمويل أو احتضان أو شراكات محتملة.', en: 'Enables student and startup teams to pitch directly to investors and industry leaders for potential funding, incubation, or partnerships.' },
  'hackathonBrief.sharkTank.desc4': { ar: 'تقدم فرصاً للاستثمار في الأسهم، اتفاقيات الترخيص، التمويل التأسيسي، والتعاون طويل الأمد.', en: 'Offers opportunities for equity investment, licensing agreements, seed funding, and long-term collaboration.' },

  'hackathonIntro.briefTitle': { ar: 'هاكاثون ريادة الأعمال', en: 'Entrepreneurship Hackathon' },
  'hackathonIntro.briefBody': {
    ar: 'تجربة منافسة تركّز على ابتكار حلول وتحويلها لنماذج أعمال حقيقية، عبر مسارات ريادة الأعمال والتسويق والربح والذكاء الاصطناعي مع البيانات، مع خبراء وتحكيم متخصص.\n29–31 يناير | جامعة الملك فهد للبترول والمعادن',
    en: 'A competitive experience focused on creating solutions and turning them into real business models, through entrepreneurship, marketing & monetization, and AI with data tracks, supervised by experts and specialized judges.\n29–31 Jan | KFUPM'
  },
  'hackathonIntro.briefButton': { ar: 'شوف الملخص كامل', en: 'Read full brief' },

  'hackathon.standOut': { ar: 'وش يخليك تتميز؟', en: 'What helps you stand out' },
  'hackathon.standOut1': { ar: 'نماذج جاهزة للتشغيل أحسن من الشرائح، ورّنا تفاعلات حقيقية.', en: 'Ship-ready prototypes over slides; show real interactions.' },
  'hackathon.standOut2': { ar: 'توزيع واضح للمسؤوليات في التقنية والتصميم والسرد.', en: 'Clear ownership across tech, design, and storytelling.' },
  'hackathon.standOut3': { ar: 'الأرقام اللي تبي تحركها وكيف بتقيسها.', en: 'Metrics you\'re aiming to move and how you\'ll measure them.' },
  
  'hackathon.agreeTerms': { ar: 'أوافق على الشروط وسياسة الخصوصية.', en: 'I agree to the terms & privacy policy.' },
  'hackathon.submitting': { ar: 'جاري الإرسال...', en: 'Submitting...' },
  'hackathon.register': { ar: 'سجّل', en: 'Register' },
  'hackathon.submitError': { ar: 'صار خطأ، جرب مرة ثانية.', en: 'Something went wrong, please try again.' },
  
  'hackathon.successTitle': { ar: 'تم تسجيلك في الهاكاثون!', en: 'Hackathon registration completed!' },
  'hackathon.successMessage': { ar: 'وصلتنا معلومات فريقك. بيوصلك إيميل تأكيد قريب.', en: 'Your team information has been received. You\'ll get a confirmation email soon.' },

  // Game Dev Workshop Registration
  'gamedevWorkshop.badge': { ar: 'ورش تطوير الألعاب', en: 'Game Dev Workshops' },
  'gamedevWorkshop.title': { ar: 'التسجيل في ورش تطوير الألعاب', en: 'Register for Game Dev Workshops' },
  'gamedevWorkshop.subtitle': { ar: 'طوّر مهاراتك في صناعة الألعاب مع مدربين متخصصين في مجالات متعددة', en: 'Develop your game development skills with specialized experts across various fields' },
  
  'gamedevWorkshop.chooseTrack': { ar: 'اختر المسار', en: 'Choose Track' },
  'gamedevWorkshop.chooseTrackDesc': { ar: 'اختر المسار الذي يناسب اهتماماتك وأهدافك', en: 'Select the track that matches your interests and skills' },
  'gamedevWorkshop.pleaseChooseTrack': { ar: 'يرجى اختيار مسار', en: 'Please choose a track' },
  
  'gamedevWorkshop.track.gameArt': { ar: 'الرسم والتصميم للألعاب', en: 'Game Art & Design' },
  'gamedevWorkshop.track.gameArt.desc': { ar: 'تعلّم أساسيات تصميم الشخصيات والبيئات وواجهات المستخدم في الألعاب', en: 'Learn the fundamentals of character, environment, and UI design for games' },
  'gamedevWorkshop.track.gameplay': { ar: 'برمجة الألعاب', en: 'Gameplay Programming' },
  'gamedevWorkshop.track.gameplay.desc': { ar: 'اكتسب مهارات برمجة آليات اللعب والتفاعلات داخل اللعبة', en: 'Gain skills in programming game mechanics and interactions' },
  'gamedevWorkshop.track.audio': { ar: 'هندسة الصوت ودمجه في الألعاب', en: 'Game Audio & Integration' },
  'gamedevWorkshop.track.audio.desc': { ar: 'تعلّم كيفية إنشاء المؤثرات الصوتية والموسيقى ودمجها في الألعاب', en: 'Learn to create and integrate sound effects and music in games' },
  
  'gamedevWorkshop.personalInfo': { ar: 'البيانات الشخصية', en: 'Personal Information' },
  'gamedevWorkshop.required': { ar: 'مطلوب', en: 'Required' },
  
  'gamedevWorkshop.name': { ar: 'الاسم الكامل', en: 'Full Name' },
  'gamedevWorkshop.namePlaceholder': { ar: 'أدخل اسمك الكامل', en: 'Enter your full name' },
  'gamedevWorkshop.email': { ar: 'البريد الإلكتروني', en: 'Email Address' },
  'gamedevWorkshop.emailPlaceholder': { ar: 'example@email.com', en: 'example@email.com' },
  'gamedevWorkshop.phone': { ar: 'رقم الجوال', en: 'Phone Number' },
  'gamedevWorkshop.phonePlaceholder': { ar: '05xxxxxxxx', en: '05xxxxxxxx' },
  'gamedevWorkshop.phoneError': { ar: 'يجب أن يتكون رقم الجوال من 10 أرقام', en: 'Phone number must be 10 digits' },
  'gamedevWorkshop.discord': { ar: 'حساب Discord', en: 'Discord Username' },
  'gamedevWorkshop.discordPlaceholder': { ar: 'username', en: 'username' },
  'gamedevWorkshop.discordOptional': { ar: '(اختياري)', en: '(optional)' },
  
  'gamedevWorkshop.agreeTerms': { ar: 'أوافق على الشروط والأحكام وسياسة الخصوصية', en: 'I agree to the terms & conditions and privacy policy' },
  'gamedevWorkshop.submitting': { ar: 'جارٍ التسجيل...', en: 'Submitting...' },
  'gamedevWorkshop.register': { ar: 'سجّل الآن', en: 'Register Now' },
  'gamedevWorkshop.submitError': { ar: 'حدث خطأ، يرجى المحاولة مرة أخرى', en: 'Something went wrong, please try again' },
  'gamedevWorkshop.emailExists': { ar: 'هذا البريد الإلكتروني مسجّل مسبقاً', en: 'This email is already registered' },
  
  'gamedevWorkshop.successTitle': { ar: 'تم التسجيل بنجاح', en: 'Registration Successful!' },
  'gamedevWorkshop.successMessage': { ar: 'شكراً لتسجيلك في ورشة تطوير الألعاب. سنتواصل معك قريباً بتفاصيل الورشة.', en: 'Thank you for registering for the game dev workshop. We will contact you soon with workshop details.' },
  'gamedevWorkshop.registerAnother': { ar: 'تسجيل شخص آخر', en: 'Register another person' },
  'gamedevWorkshop.closedTitle': { ar: 'تم إغلاق التسجيل', en: 'Registration Closed' },
  'gamedevWorkshop.closedMessage': { ar: 'تم إغلاق التسجيل في ورش تطوير الألعاب حالياً. تابعنا لمعرفة موعد فتح التسجيل القادم.', en: 'Game dev workshop registration is currently closed. Stay tuned for the next opening.' },
  'gamedevWorkshop.closedCta': { ar: 'العودة للرئيسية', en: 'Back to Home' },

   // Global Game Jam Registration
   'ggj.badge': { ar: 'Global Game Jam', en: 'Global Game Jam' },
   'ggj.tagline': { ar: 'انضم لأكبر حدث لتطوير الألعاب في العالم', en: 'Join the world\'s largest game development event' },
   'ggj.title': { ar: 'سجّل معنا في Global Game Jam', en: 'Register for Global Game Jam' },
   'ggj.subtitle': { ar: 'تعال جرّب تجربة تطوير ألعاب فريدة لمدة 48 ساعة. سو لعبة، تعلّم مهارات جديدة، وتعرّف على ناس جدد.', en: 'Join a unique 48-hour game development experience. Create a game, learn new skills, and make lasting connections.' },
   'ggj.moreInfo': { ar: 'معلومات إضافية عن GGJ', en: 'More about GGJ' },
   'ggj.date': { ar: 'التاريخ', en: 'Date' },
  'ggj.dateValue': { ar: '٢٦ - ٢٨ يناير', en: '26 - 28 Jan' },
   'ggj.location': { ar: 'الموقع', en: 'Location' },
   'ggj.locationValue': { ar: 'جامعة الملك فهد للبترول والمعادن', en: 'KFUPM' },
   'ggj.duration': { ar: 'المدة', en: 'Duration' },
   'ggj.durationValue': { ar: '48 ساعة', en: '48 Hours' },
   'ggj.focus': { ar: 'التركيز', en: 'Focus' },
   'ggj.focusValue': { ar: 'تطوير الألعاب', en: 'Game Development' },
   'ggj.registration': { ar: 'التسجيل', en: 'Registration' },
   'ggj.personalInfo': { ar: 'البيانات الشخصية', en: 'Personal Information' },
   'ggj.required': { ar: 'مطلوب', en: 'Required' },
   'ggj.basicInfo': { ar: 'المعلومات الأساسية', en: 'Basic Information' },
   'ggj.fullName': { ar: 'الاسم الكامل', en: 'Full Name' },
   'ggj.email': { ar: 'البريد الإلكتروني', en: 'Email Address' },
   'ggj.phone': { ar: 'رقم الجوال', en: 'Phone Number' },
   'ggj.phoneError': { ar: 'رقم الجوال يجب أن يكون 10 أرقام', en: 'Phone number must be 10 digits' },
   'ggj.age': { ar: 'العمر', en: 'Age' },
   'ggj.identification': { ar: 'بيانات التعريف', en: 'Identification' },
   'ggj.nationalId': { ar: 'رقم الهوية الوطنية', en: 'National ID' },
   'ggj.nationalIdError': { ar: 'رقم الهوية يجب أن يكون 10 أرقام', en: 'National ID must be 10 digits' },
   'ggj.kfupmId': { ar: 'الرقم الجامعي (جامعة الملك فهد)', en: 'KFUPM Student ID' },
   'ggj.ifApplicable': { ar: 'إن وجد', en: 'if applicable' },
   'ggj.universityInfo': { ar: 'المعلومات الجامعية', en: 'University Information' },
   'ggj.isUniStudent': { ar: 'أنا طالب جامعي', en: 'I am a university student' },
   'ggj.universityName': { ar: 'اسم الجامعة', en: 'University Name' },
   'ggj.teamInfo': { ar: 'معلومات الفريق', en: 'Team Information' },
   'ggj.hasTeam': { ar: 'لدي فريق', en: 'I have a team' },
   'ggj.teamName': { ar: 'اسم الفريق', en: 'Team Name' },
   'ggj.skills': { ar: 'المهارات', en: 'Skills' },
   'ggj.specialization': { ar: 'التخصص / المهارات', en: 'Specialization / Skills' },
   'ggj.specializationHint': { ar: 'مثال: برمجة، تصميم، فن، صوت، إدارة مشاريع، كتابة قصص، إلخ.', en: 'Examples: Programming, Design, Art, Audio, Project Management, Storytelling, etc.' },
   'ggj.agreeTerms': { ar: 'أوافق على الشروط وسياسة الخصوصية', en: 'I agree to the terms & privacy policy' },
   'ggj.submitting': { ar: 'جاري التسجيل...', en: 'Submitting...' },
   'ggj.register': { ar: 'سجّل الحين', en: 'Register Now' },
   'ggj.submitError': { ar: 'حدث خطأ، يرجى المحاولة مرة أخرى', en: 'Something went wrong, please try again' },
   'ggj.emailExists': { ar: 'هذا البريد الإلكتروني مسجّل مسبقاً', en: 'This email is already registered' },
   'ggj.successTitle': { ar: 'تم التسجيل بنجاح!', en: 'Registration Successful!' },
   'ggj.successMessage': { ar: 'شكراً لتسجيلك في Global Game Jam. سنتواصل معك قريباً بتفاصيل الفعالية.', en: 'Thank you for registering for Global Game Jam. We will contact you soon with event details.' },
   'ggj.closedTitle': { ar: 'تم إغلاق التسجيل', en: 'Registration Closed' },
   'ggj.closedMessage': { ar: 'تم إغلاق التسجيل في Global Game Jam حالياً. تابعنا لمعرفة موعد فتح التسجيل القادم.', en: 'Global Game Jam registration is currently closed. Stay tuned for the next opening.' },
   'ggj.closedCta': { ar: 'العودة للرئيسية', en: 'Back to Home' },
 
  // Leaderboard
  'leaderboard.title': { ar: 'Leaderboard', en: 'Leaderboard' },
  'leaderboard.top10': { ar: 'Top 10', en: 'Top 10' },
  'leaderboard.day1': { ar: 'Day 1', en: 'Day 1' },
  'leaderboard.place': { ar: 'Place', en: 'Place' },
  'leaderboard.player': { ar: 'Player', en: 'Player' },
  'leaderboard.last24h': { ar: 'Last 24h', en: 'Last 24h' },
  'leaderboard.score': { ar: 'Score', en: 'Score' },
  'leaderboard.steady': { ar: 'No change', en: 'No change' },
  'leaderboard.change': { ar: 'Change {value}', en: 'Change {value}' },
  'leaderboard.yourPlace': { ar: 'Your place', en: 'Your place' },
  'loading': { ar: 'Loading...', en: 'Loading...' },
  'error': { ar: 'Error', en: 'Error' },
  'empty': { ar: 'No data yet', en: 'No data yet' },
};




// Translation hook
export const useTranslation = () => {
  const { language } = useLanguage();

  const t = (key: string, params?: Record<string, string | number>): string => {
    const translation = translations[key];
    if (!translation) {
      console.warn(`Translation key "${key}" not found`);
      return key;
    }

    let text = translation[language] || translation.ar || key;

    // Replace parameters if provided
    if (params) {
      Object.entries(params).forEach(([paramKey, value]) => {
        text = text.replace(new RegExp(`{${paramKey}}`, 'g'), String(value));
      });
    }

    return text;
  };

  return { t, language };
};
