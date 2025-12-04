'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'ar' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('ar');

  useEffect(() => {
    // Load language from localStorage on mount
    const savedLanguage = localStorage.getItem('language') as Language;
    if (savedLanguage && (savedLanguage === 'ar' || savedLanguage === 'en')) {
      setLanguage(savedLanguage);
    }
  }, []);

  useEffect(() => {
    // Save language to localStorage and update document direction
    localStorage.setItem('language', language);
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
  'nav.contact': {
    ar: 'تواصل',
    en: 'Contact'
  },
  'nav.sponsors': { 
    ar: 'الرعاة والشركاء', 
    en: 'Sponsors' },

  // Hero Section
  'hero.title': {
    ar: 'قيمنق+',
    en: 'Gaming Plus'
  },
  'hero.subtitle': {
    ar: 'هنا تلتقي الاساطير',
    en: 'Where Legends Spawn'
  },
  'hero.description': {
    ar: 'الحدث الاحترافي الأبرز من نوعه في المملكة لتطوير مهارات صناعة وتطوير الألعاب',
    en: 'The premier professional event of its kind in the Kingdom for developing gaming industry skills'
  },
  'hero.discoverMore': {
    ar: 'اكتشف المزيد',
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
    ar: 'أن يكون +KFUPM Gaming الحدث الجامعي الأبرز والأكثر تأثيرًا في مجال الألعاب من خلال منصة متكاملة تجمع بين الإبداع، التنافس، الابتكار، والثقافة. يهدف الحدث إلى تمكين المشاركين من تطوير مهاراتهم التقنية، الإبداعية، والثقافية عبر مسارات متخصصة.',
    en: 'To make KFUPM Gaming+ the premier and most impactful university event in gaming through an integrated platform that combines creativity, competition, innovation, and culture. The event aims to empower participants to develop their technical, creative, and cultural skills through specialized tracks.'
  },  'about.whyGamingTitle': {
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
    ar: 'تعمل جامعة الملك فهد للبترول والمعادن حالياً على تطوير منهج يُعنى بثقافة الألعاب. كما تهدف إلى إنشاء 4 ألعاب مستقبلاً لجوانب عام 2028 (KFUPMGamingandEsports).',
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
  'countdown.title': { ar: 'العد التنازلي للحدث', en: 'Event Countdown' },
  'countdown.days':  { ar: 'يوم',                 en: 'Day' },
  'countdown.hours': { ar: 'ساعه',                en: 'Hour' },
  'countdown.mins':  { ar: 'دقيقة',               en: 'Minute' },

  // ...existing code...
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