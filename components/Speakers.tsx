'use client';

import Image from 'next/image';
import { useEffect, useMemo, useRef } from 'react';
import { useLanguage } from '@/hooks/useLanguage';

type Speaker = {
  name: { ar: string; en: string };
  bio: { ar: string[]; en: string[] };
  gender: 'man' | 'woman';
  track:
    | 'game-dev'
    | 'content'
    | 'heritage'
    | 'entrepreneurship'
    | 'research'
    | 'esports';
  image?: string;
  session?: SpeakerSession | SpeakerSession[];
};

type SpeakerSession = {
  time: string;
  date: { ar: string; en: string };
  title: { ar: string; en: string };
  durationMinutes: number;
  topic: { ar: string; en: string };
};

type SessionEntry = SpeakerSession & {
  speakers: Speaker[];
};

const gameDevSpeakers: Speaker[] = [
  {
    name: { ar: 'عبدالرحمن المنيعي', en: 'Abdulrahman Al-Munai' },
    bio: {
      ar: [
        'المؤسس والرئيس التنفيذي لشركة أيقونة للإنتاج.',
        'رئيس مجلس إدارة جمعية "تشكيل" تحت رعاية مؤسسة محمد بن سلمان.',
        'مهتم بالثقافة والتقنية.',
      ],
      en: [
        'Founder & CEO of Icona Production.',
        'Chairman of the Board of the “Tashkeel” Association under the patronage of the Mohammed bin Salman Foundation.',
        'Interested in culture and technology.',
      ],
    },
    gender: 'man',
    track: 'game-dev',
    image: '/speakers/%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D8%A7%D9%84%D9%85%D9%86%D9%8A%D8%B9%D9%8A.png',
    session: {
      time: '7:40-8:30',
      date: { ar: 'الجمعة ٣٠-١-٢٠٢٦', en: 'Friday 30-01-2026' },
      title: { ar: 'الجلسة الحوارية الخامسة', en: 'Panel Session 5' },
      durationMinutes: 50,
      topic: { ar: 'تطوير الألعاب', en: 'Game development' },
    },
  },
  {
    name: { ar: 'محمد صالح', en: 'Mohammed Saleh' },
    bio: {
      ar: [
        'مطور ألعاب معتمد من Unity.',
        'مدرب تطوير ألعاب.',
        'أكثر من ٣٠٠ ألف لاعب عبر الألعاب المنشورة.',
      ],
      en: [
        'Unity Certified Game Developer.',
        'Game Development Instructor.',
        '300K+ players across published games.',
      ],
    },
    gender: 'man',
    track: 'game-dev',
    session: {
      time: '7:40-8:30',
      date: { ar: 'الجمعة ٣٠-١-٢٠٢٦', en: 'Friday 30-01-2026' },
      title: { ar: 'الجلسة الحوارية الخامسة', en: 'Panel Session 5' },
      durationMinutes: 50,
      topic: { ar: 'تطوير الألعاب', en: 'Game development' },
    },
  },
  {
    name: { ar: 'محمد صالح مراد', en: 'Mohammed Saleh Murad' },
    bio: {
      ar: ['متحدث في مسار تطوير الألعاب.'],
      en: ['Game development track speaker.'],
    },
    gender: 'man',
    track: 'game-dev',
    session: {
      time: '7:40-8:30',
      date: { ar: 'الجمعة ٣٠-١-٢٠٢٦', en: 'Friday 30-01-2026' },
      title: { ar: 'الجلسة الحوارية الخامسة', en: 'Panel Session 5' },
      durationMinutes: 50,
      topic: { ar: 'تطوير الألعاب', en: 'Game development' },
    },
  },
  {
    name: { ar: 'نهلة حافظ', en: 'Nahla Hafez' },
    bio: {
      ar: [
        'مهتمة في مجال التطوير والإخراج البصري.',
        'خبرة بمجال الفن الرقمي لمدة ٧ سنوات وأكثر.',
        'خبرة بمجال الألعاب والأنميشن لمدة ثلاث سنوات.',
      ],
      en: [
        'Interested in development and visual direction.',
        '7+ years of experience in digital art.',
        '3 years of experience in games and animation.',
      ],
    },
    gender: 'woman',
    track: 'game-dev',
    session: {
      time: '7:40-8:30',
      date: { ar: 'الجمعة ٣٠-١-٢٠٢٦', en: 'Friday 30-01-2026' },
      title: { ar: 'الجلسة الحوارية الخامسة', en: 'Panel Session 5' },
      durationMinutes: 50,
      topic: { ar: 'تطوير الألعاب', en: 'Game development' },
    },
  },
  {
    name: { ar: 'أ. عبدالرحمن السلطان', en: 'Abdulrahman Al‑Sultan' },
    bio: {
      ar: ['متخصص التسويق وإدارة المجتمعات.'],
      en: ['Specialist in marketing and community management.'],
    },
    gender: 'man',
    track: 'game-dev',
    session: {
      time: '8:20-9:10',
      date: { ar: 'السبت ٣١-١-٢٠٢٦', en: 'Saturday 31-01-2026' },
      title: { ar: 'الجلسة الحوارية الرابعة', en: 'Panel Session 4' },
      durationMinutes: 50,
      topic: { ar: 'تطوير الألعاب', en: 'Game development' },
    },
  },
  {
    name: { ar: 'م. محمد الدريهم', en: 'Mohammed Al‑Duraihem' },
    bio: {
      ar: ['متخصص تصميم الألعاب.'],
      en: ['Game design specialist.'],
    },
    gender: 'man',
    track: 'game-dev',
    session: {
      time: '8:20-9:10',
      date: { ar: 'السبت ٣١-١-٢٠٢٦', en: 'Saturday 31-01-2026' },
      title: { ar: 'الجلسة الحوارية الرابعة', en: 'Panel Session 4' },
      durationMinutes: 50,
      topic: { ar: 'تطوير الألعاب', en: 'Game development' },
    },
  },
  {
    name: { ar: 'أ. عبدالمحسن الوقداني', en: 'Abdulmohsen Al‑Waqdani' },
    bio: {
      ar: ['متخصص برمجة الألعاب.'],
      en: ['Game programming specialist.'],
    },
    gender: 'man',
    track: 'game-dev',
    session: {
      time: '8:20-9:10',
      date: { ar: 'السبت ٣١-١-٢٠٢٦', en: 'Saturday 31-01-2026' },
      title: { ar: 'الجلسة الحوارية الرابعة', en: 'Panel Session 4' },
      durationMinutes: 50,
      topic: { ar: 'تطوير الألعاب', en: 'Game development' },
    },
  },
];

const contentSpeakers: Speaker[] = [
  {
    name: { ar: 'WAJEH', en: 'WAJEH' },
    bio: {
      ar: [
        'صانع محتوى متخصص في لعبة Rocket League وصاحب تغطيات لبطولات الرياضات الإلكترونية، استطاع تحقيق أكثر من 340 ألف مشترك من خلال العمل الفردي دون الانضمام أو الاعتماد على أي فريق.',
        'محلل ومعلّق رسمي للعبة Rocket League في منطقة الشرق الأوسط وشمال أفريقيا، كما يعمل كمقدّم لمختلف ألعاب الرياضات الإلكترونية، وشارك في أبرز الفعاليات، من بينها كأس العالم للرياضات الإلكترونية (EWC) في جميع مواسمه.',
        'شغل منصب سفير للاتحاد السعودي للرياضات الإلكترونية خلال عامي 2022 – 2023.',
      ],
      en: [
        'A Rocket League content creator known for esports coverage, achieving 340K+ subscribers independently without joining a team.',
        'Official Rocket League analyst and commentator for MENA, also a host for multiple esports titles, and participated in major events including the Esports World Cup (EWC) across all seasons.',
        'Served as a Saudi Esports Federation ambassador in 2022–2023.',
      ],
    },
    gender: 'man',
    track: 'content',
    image: '/speakers/WAJEH.png',
    session: {
      time: '4:50-5:40',
      date: { ar: 'الجمعة ٣٠-١-٢٠٢٦', en: 'Friday 30-01-2026' },
      title: { ar: 'الجلسة الحوارية الثانية', en: 'Panel Session 2' },
      durationMinutes: 50,
      topic: { ar: 'صناعة المحتوى', en: 'Content creation' },
    },
  },
  {
    name: { ar: 'SOLGR', en: 'SOLGR' },
    bio: {
      ar: [
        'صانع محتوى وفائز بلقب أفضل سفير من بين أكثر من 20,000 صانع محتوى على مستوى المملكة.',
        'سفير الاتحاد السعودي للرياضات الإلكترونية لمدة عامين، وحاصل على جائزة أفضل صانع محتوى في برنامج السفراء أربع مرات.',
        'قدم أكثر من 130 فيديو على منصة يوتيوب حققت مجتمعة ملايين المشاهدات.',
      ],
      en: [
        'Content creator and winner of Best Ambassador among 20,000+ creators across the Kingdom.',
        'Saudi Esports Federation ambassador for two years and recipient of the Best Content Creator award in the ambassador program four times.',
        'Published 130+ YouTube videos with millions of views in total.',
      ],
    },
    gender: 'man',
    track: 'content',
    image: '/speakers/solger.png',
    session: {
      time: '4:50-5:40',
      date: { ar: 'الجمعة ٣٠-١-٢٠٢٦', en: 'Friday 30-01-2026' },
      title: { ar: 'الجلسة الحوارية الثانية', en: 'Panel Session 2' },
      durationMinutes: 50,
      topic: { ar: 'صناعة المحتوى', en: 'Content creation' },
    },
  },
  {
    name: { ar: 'Rw8aN', en: 'Rw8aN' },
    bio: {
      ar: [
        'صانع محتوى في مجال الرياضات والألعاب الإلكترونية، أقدّم محتوى ألعاب متنوع والتقديم والتحليل في بطولات الاتحاد السعودي بأسلوب بسيط وقريب من الجمهور.',
        'أمتلك قناة يتجاوز عدد متابعيها 200 ألف+ وبنيت مجتمعاً متفاعلاً حول المحتوى في مجالات الألعاب والسيارات والكشتات بطابع يجذب الصغار والكبار.',
        'خبرة في صناعة المحتوى الرقمي وإدارة السوشل ميديا، من الفكرة إلى التصوير والمونتاج والنشر.',
      ],
      en: [
        'Esports and gaming content creator, presenting varied gaming content and analysis for Saudi Esports Federation tournaments in a simple, audience-friendly style.',
        'Runs a channel with 200K+ followers and built an engaged community across games, cars, and outdoor content that appeals to all ages.',
        'Experienced in digital content production and social media management from ideation to filming, editing, and publishing.',
      ],
    },
    gender: 'man',
    track: 'content',
    image: '/speakers/Rw8aN.png',
    session: {
      time: '4:50-5:40',
      date: { ar: 'الجمعة ٣٠-١-٢٠٢٦', en: 'Friday 30-01-2026' },
      title: { ar: 'الجلسة الحوارية الثانية', en: 'Panel Session 2' },
      durationMinutes: 50,
      topic: { ar: 'صناعة المحتوى', en: 'Content creation' },
    },
  },
];

const esportsSpeakers: Speaker[] = [
  {
    name: { ar: 'م. فيصل بن حمران', en: 'Eng. Faisal bin Hamran' },
    bio: {
      ar: [
        'المدير التنفيذي للرياضات الإلكترونية في مؤسسة كأس العالم للرياضات الإلكترونية.',
        'قيادة عدة مشاريع في مجال الرياضات الإلكترونية مثل الدوري السعودي للرياضات الإلكترونية وقيمرز 8 وكأس العالم.',
        'خبرة واسعة في مجال الألعاب والرياضات الإلكترونية عالميًا ومحليًا.',
        'خريج جامعة الملك فهد للبترول والمعادن.',
      ],
      en: [
        'Executive Director of Esports at the Esports World Cup Foundation.',
        'Led multiple esports initiatives such as the Saudi Esports League, Gamers8, and the Esports World Cup.',
        'Extensive experience in gaming and esports locally and globally.',
        'Graduate of King Fahd University of Petroleum & Minerals.',
      ],
    },
    gender: 'man',
    track: 'esports',
    image: '/speakers/م.فيصل بن حمران.png',
    session: {
      time: '6:10-6:40',
      date: { ar: 'الخميس ٢٩-١-٢٠٢٦', en: 'Thursday 29-01-2026' },
      title: { ar: 'الجلسة الحوارية الثالثة', en: 'Panel Session 3' },
      durationMinutes: 30,
      topic: { ar: 'ما لا يراه الجمهور', en: 'What the audience does not see' },
    },
  },
  {
    name: { ar: 'سعود الوهابي', en: 'Saud Al‑Wahabi' },
    bio: {
      ar: ['متحدث في مجال الرياضات الإلكترونية.'],
      en: ['Esports speaker.'],
    },
    gender: 'man',
    track: 'esports',
    session: {
      time: '5:10-5:40',
      date: { ar: 'الخميس ٢٩-١-٢٠٢٦', en: 'Thursday 29-01-2026' },
      title: { ar: 'الجلسة الحوارية الثانية', en: 'Panel Session 2' },
      durationMinutes: 30,
      topic: { ar: 'الرياضات الإلكترونية كمهنة', en: 'Esports as a career' },
    },
  },
  {
    name: { ar: 'عبدالله النصر', en: 'Abdullah Al‑Nassr' },
    bio: {
      ar: ['متحدث في قطاع الرياضات الإلكترونية.'],
      en: ['Esports sector speaker.'],
    },
    gender: 'man',
    track: 'esports',
    session: {
      time: '7:00-7:50',
      date: { ar: 'الخميس ٢٩-١-٢٠٢٦', en: 'Thursday 29-01-2026' },
      title: { ar: 'الجلسة الحوارية الرابعة', en: 'Panel Session 4' },
      durationMinutes: 50,
      topic: {
        ar: 'تكامل الأدوار بين الاتحاد والأندية لبناء مستقبل الرياضات الإلكترونية',
        en: 'Role integration between the federation and clubs to build the future of esports',
      },
    },
  },
  {
    name: { ar: 'ماجد الدرع', en: 'Majed Al‑Dera' },
    bio: {
      ar: ['متحدث في قطاع الرياضات الإلكترونية.'],
      en: ['Esports sector speaker.'],
    },
    gender: 'man',
    track: 'esports',
    session: {
      time: '7:00-7:50',
      date: { ar: 'الخميس ٢٩-١-٢٠٢٦', en: 'Thursday 29-01-2026' },
      title: { ar: 'الجلسة الحوارية الرابعة', en: 'Panel Session 4' },
      durationMinutes: 50,
      topic: {
        ar: 'تكامل الأدوار بين الاتحاد والأندية لبناء مستقبل الرياضات الإلكترونية',
        en: 'Role integration between the federation and clubs to build the future of esports',
      },
    },
  },
  {
    name: { ar: 'عبدالعزيز المهنا', en: 'Abdulaziz Al‑Mihna' },
    bio: {
      ar: [
        'فائز بجائزة أفضل معلّق في المملكة لعام 2022، وأفضل مقدم في سنة 2025، ويعمل في مجال التقديم والتعليق والإعلام.',
        'شارك كمقدّم في MBC Gaming ضمن تغطية كأس العالم، وأسهم في تقديم وتعليق بطولات كبرى مثل Gamers8 وكأس العالم للرياضات الإلكترونية.',
        'يؤمن بأن الشغف والتطوير المستمر هما أساس الحضور، ويسعى لصناعة تجربة إعلامية تليق بطموح المشهد السعودي.',
      ],
      en: [
        'Winner of Best Commentator in the Kingdom (2022) and Best Presenter (2025), working in hosting, commentary, and media.',
        'Presented on MBC Gaming during World Cup coverage and contributed to major tournaments such as Gamers8 and the Esports World Cup.',
        'Believes passion and continuous growth are essential to presence, aiming to craft a media experience worthy of Saudi esports ambitions.',
      ],
    },
    gender: 'man',
    track: 'esports',
    image: '/speakers/عبدالعزيز المهنا.png',
    session: {
      time: '4:00-4:50',
      date: { ar: 'الجمعة ٣٠-١-٢٠٢٦', en: 'Friday 30-01-2026' },
      title: { ar: 'الجلسة الحوارية الأولى', en: 'Panel Session 1' },
      durationMinutes: 50,
      topic: { ar: 'الرياضات الإلكترونية', en: 'Esports' },
    },
  },
  {
    name: { ar: 'أحمد صالح', en: 'Ahmed Saleh' },
    bio: {
      ar: [
        'معلق ومقدم محتوى سعودي في مجال الرياضات الإلكترونية.',
        'معروف في بطولات الدوري السعودي الإلكتروني وكأس العالم للرياضات الإلكترونية.',
        'يتميز بتعليقه الحماسي وتحليله الاحترافي وتأثيره في مجتمع الألعاب.',
      ],
      en: [
        'Saudi esports commentator and host.',
        'Known for the Saudi Esports League and the Esports World Cup.',
        'Recognized for energetic commentary, professional analysis, and impact on the gaming community.',
      ],
    },
    gender: 'man',
    track: 'esports',
    image: '/speakers/أحمد صالح .png',
    session: {
      time: '4:00-4:50',
      date: { ar: 'الجمعة ٣٠-١-٢٠٢٦', en: 'Friday 30-01-2026' },
      title: { ar: 'الجلسة الحوارية الأولى', en: 'Panel Session 1' },
      durationMinutes: 50,
      topic: { ar: 'الرياضات الإلكترونية', en: 'Esports' },
    },
  },
  {
    name: { ar: 'محمد الطراح', en: 'Mohammed Al‑Tarrah' },
    bio: {
      ar: [
        'مقدم ومحلل ومعلّق متخصص في الرياضات الإلكترونية، شارك في تغطية وتحليل بطولات محلية وإقليمية وعالمية، ويتمتع بخبرة في الإعلام الرياضي وصناعة المحتوى.',
        'مهتم بنقل المعرفة وتطوير القطاع، يساهم في تمكين الجيل الشاب ودعم تطور الرياضات الإلكترونية على المستويين الأكاديمي والمهني، وهو مدرب معتمد.',
        'خبرات ومناصب رسمية: مسؤول العلاقات العامة في الاتحاد الكويتي للرياضات الإلكترونية، ومقدم في قناة MBC خلال كأس العالم للرياضات الإلكترونية.',
      ],
      en: [
        'Esports host, analyst, and commentator who has covered local, regional, and global tournaments with experience in sports media and content creation.',
        'Interested in knowledge transfer and sector development, supporting youth empowerment and esports growth academically and professionally; a certified trainer.',
        'Official roles include PR Officer at the Kuwait Esports Federation and presenter on MBC during the Esports World Cup.',
      ],
    },
    gender: 'man',
    track: 'esports',
    image: '/speakers/محمد الطراح.PNG',
    session: {
      time: '4:00-4:50',
      date: { ar: 'الجمعة ٣٠-١-٢٠٢٦', en: 'Friday 30-01-2026' },
      title: { ar: 'الجلسة الحوارية الأولى', en: 'Panel Session 1' },
      durationMinutes: 50,
      topic: { ar: 'الرياضات الإلكترونية', en: 'Esports' },
    },
  },
];

const entrepreneurshipSpeakers: Speaker[] = [
  {
    name: { ar: 'ريما اليحيا', en: 'Rima Al Yahya' },
    bio: {
      ar: [
        'الرئيس التنفيذي لمنصة Qwacks المختصة بتقنيات الألعاب.',
        'مختصة في صناعة الشركات والمنتجات التقنية.',
        'رائدة أعمال تقنية بخبرة ١٠ سنين.',
      ],
      en: [
        'CEO of Qwacks, a platform focused on game technologies.',
        'Specialist in building companies and tech products.',
        'Tech entrepreneur with 10 years of experience.',
      ],
    },
    gender: 'woman',
    track: 'entrepreneurship',
    session: {
      time: '5:50-6:20',
      date: { ar: 'الأربعاء ٢٨-١-٢٠٢٦', en: 'Wednesday 28-01-2026' },
      title: { ar: 'الجلسة الحوارية الأولى', en: 'Panel Session 1' },
      durationMinutes: 30,
      topic: { ar: 'دعم ريادة الأعمال', en: 'Supporting Entrepreneurship' },
    },
  },
  {
    name: { ar: 'Ram Krishnan', en: 'Ram Krishnan' },
    bio: {
      ar: ['متحدث في الجلسات الحوارية لتقنيات الألعاب.'],
      en: ['Panel speaker on gaming technology.'],
    },
    gender: 'man',
    track: 'entrepreneurship',
    session: {
      time: '6:20-6:50',
      date: { ar: 'الأربعاء ٢٨-١-٢٠٢٦', en: 'Wednesday 28-01-2026' },
      title: { ar: 'الجلسة الحوارية الثانية', en: 'Panel Session 2' },
      durationMinutes: 30,
      topic: { ar: 'مستقبل تقنيات الألعاب', en: 'The Future of Gaming Technology' },
    },
  },
  {
    name: { ar: 'محمد الشيخ', en: 'Mohammed Al‑Sheikh' },
    bio: {
      ar: ['الرئيس التنفيذي لشركة Games Ventures.'],
      en: ['CEO of Games Ventures.'],
    },
    gender: 'man',
    track: 'entrepreneurship',
    session: {
      time: '4:00-5:00',
      date: { ar: 'الخميس ٢٩-١-٢٠٢٦', en: 'Thursday 29-01-2026' },
      title: { ar: 'الجلسة الحوارية الأولى', en: 'Panel Session 1' },
      durationMinutes: 60,
      topic: {
        ar: 'GOOD GAMES ENTERTAIN - GREAT GAMES MONETIZE',
        en: 'GOOD GAMES ENTERTAIN - GREAT GAMES MONETIZE',
      },
    },
  },
  {
    name: { ar: 'محمد البسيمي', en: 'Mohammed Al‑Busaimi' },
    bio: {
      ar: [
        'رائد أعمال وخبير في صناعة الألعاب؛ المؤسس والرئيس التنفيذي لشبكة ترو جيمنج (TrueGaming) منذ 2004.',
        'مساهم بارز في بناء المجتمع التقني عبر البث والبودكاست وتغطية معارض عالمية مثل E3 وGamescom.',
        'مستشار ومطور أعمال يدعم نمو الاستثمارات التقنية والترفيهية ويربط الشركات العالمية باللاعب العربي.',
      ],
      en: [
        'Entrepreneur and games industry expert; founder and CEO of TrueGaming (since 2004).',
        'Key contributor to Arabic tech and entertainment content through streaming, podcasts, and global event coverage such as E3 and Gamescom.',
        'Business advisor helping bridge global companies with Arab gamers and drive tech/entertainment investment growth.',
      ],
    },
    gender: 'man',
    track: 'entrepreneurship',
    image: '/speakers/محمد البسيمي.png',
    session: {
      time: '7:20-7:50',
      date: { ar: 'الأربعاء ٢٨-١-٢٠٢٦', en: 'Wednesday 28-01-2026' },
      title: { ar: 'الجلسة الحوارية الثالثة', en: 'Panel Session 3' },
      durationMinutes: 30,
      topic: { ar: 'تجربة ريادية من الشغف إلى السوق', en: 'An Entrepreneurial Journey: From Passion to Market' },
    },
  },
  {
    name: { ar: 'مصعب المالكي', en: 'Musab Al‑Malki' },
    bio: {
      ar: [
        'رائد أعمال في صناعة الألعاب والرئيس التنفيذي والمؤسس لشركة Spoilz Games.',
        'حاصل على جوائز وميداليات عالمية في مسابقات تقنية وإبداعية منذ 2008، شملت الأفلام والروبوتات.',
        'قاد فرقًا فائزة بجوائز في Game Jams، وحصدت Spoilz عدة جوائز منها أفضل سرد روائي وأفضل فكرة لعبة.',
      ],
      en: [
        'Games entrepreneur and founder/CEO of Spoilz Games.',
        'Winner of international awards and medals in tech and creative competitions since 2008, including film and robotics.',
        'Led award‑winning Game Jam teams; Spoilz received awards for best narrative and best game idea.',
      ],
    },
    gender: 'man',
    track: 'entrepreneurship',
    image: '/speakers/مصعب المالكي.png',
    session: {
      time: '7:15-8:15',
      date: { ar: 'السبت ٣١-١-٢٠٢٦', en: 'Saturday 31-01-2026' },
      title: { ar: 'الجلسة الحوارية الثانية', en: 'Panel Session 2' },
      durationMinutes: 60,
      topic: { ar: 'ريادة الأعمال', en: 'Entrepreneurship' },
    },
  },
  {
    name: { ar: 'عبدالله الغامدي', en: 'Abdullah Al‑Ghamdi' },
    bio: {
      ar: [
        'متخصص في استراتيجيات المحتوى والتواصل لقطاع الألعاب، يركز على بناء التأثير.',
        'يدير حملات إعلانية وتسويقية موجهة لجمهور اللاعبين تجمع بين الإبداع وفهم السلوك.',
        'خريج جامعة أريزونا، تخصص Communication Studies & Public Relations.',
      ],
      en: [
        'Content and communications strategist for the gaming sector, focused on building impact.',
        'Leads advertising and marketing campaigns for gamer audiences, blending creativity with behavioral insight.',
        'University of Arizona graduate in Communication Studies & Public Relations.',
      ],
    },
    gender: 'man',
    track: 'entrepreneurship',
    session: {
      time: '7:15-8:15',
      date: { ar: 'السبت ٣١-١-٢٠٢٦', en: 'Saturday 31-01-2026' },
      title: { ar: 'الجلسة الحوارية الثانية', en: 'Panel Session 2' },
      durationMinutes: 60,
      topic: { ar: 'ريادة الأعمال', en: 'Entrepreneurship' },
    },
  },
  {
    name: { ar: 'د. هبة عطية', en: 'Dr. Heba Atiyah' },
    bio: {
      ar: [
        'الرئيسة التنفيذية ومؤسسة شركة Gameit، منصة ألعاب مدعومة بالذكاء الاصطناعي لاكتشاف وتنمية مهارات الأطفال.',
        'مؤسسة وقائدة مبادرات مؤثرة في تمكين الأطفال داخل السعودية وخارجها.',
        'حاصلة على جوائز منها Aviatrix في LEAP 2022، ورائدة أعمال تقنية 2023 من وزارة الاتصالات، وMicrosoft Women Power Award 2024.',
      ],
      en: [
        'Founder and CEO of Gameit, an AI‑powered gaming platform for discovering and developing children’s skills.',
        'Leader of impactful initiatives empowering children in Saudi Arabia and beyond.',
        'Recipient of awards including Aviatrix (LEAP 2022), Tech Entrepreneur of the Year 2023, and Microsoft Women Power Award 2024.',
      ],
    },
    gender: 'woman',
    track: 'entrepreneurship',
    session: {
      time: '7:15-8:15',
      date: { ar: 'السبت ٣١-١-٢٠٢٦', en: 'Saturday 31-01-2026' },
      title: { ar: 'الجلسة الحوارية الثانية', en: 'Panel Session 2' },
      durationMinutes: 60,
      topic: { ar: 'ريادة الأعمال', en: 'Entrepreneurship' },
    },
  },
  {
    name: { ar: 'أنس السهلي', en: 'Anas Al‑Sahli' },
    bio: {
      ar: ['متحدث في مسار ريادة الأعمال.'],
      en: ['Entrepreneurship track speaker.'],
    },
    gender: 'man',
    track: 'entrepreneurship',
    image: '/speakers/انس السهلي.png',
    session: {
      time: '7:15-8:15',
      date: { ar: 'السبت ٣١-١-٢٠٢٦', en: 'Saturday 31-01-2026' },
      title: { ar: 'الجلسة الحوارية الثانية', en: 'Panel Session 2' },
      durationMinutes: 60,
      topic: { ar: 'ريادة الأعمال', en: 'Entrepreneurship' },
    },
  },
  {
    name: { ar: 'ماجد البهيتي', en: 'Majed Al‑Buhaiti' },
    bio: {
      ar: [
        'مدير عام التسويق في التأمينات الاجتماعية.',
        'خبرة أكثر من 20 سنة في مجال التسويق.',
        'متخصص في استراتيجيات التسويق وتطوير الأعمال.',
      ],
      en: [
        'General Manager of Marketing at Social Insurance.',
        '20+ years of marketing experience.',
        'Specialist in marketing strategy and business development.',
      ],
    },
    gender: 'man',
    track: 'entrepreneurship',
    session: {
      time: '7:10-7:40',
      date: { ar: 'الجمعة ٣٠-١-٢٠٢٦', en: 'Friday 30-01-2026' },
      title: { ar: 'الجلسة الحوارية الرابعة', en: 'Panel Session 4' },
      durationMinutes: 30,
      topic: { ar: 'ريادة الأعمال', en: 'Entrepreneurship' },
    },
  },
  {
    name: { ar: 'Riley Russell', en: 'Riley Russell' },
    bio: {
      ar: [
        'الرئيس التنفيذي لاستوديو كوجيما (Kojima).',
        'يشرف على تأسيس وتطوير الاستوديو الأمريكي لشركة Kojima Productions في لوس أنجلوس.',
        'يعمل على توسيع نطاق العلامة الإبداعية للشركة عبر مجالات الترفيه المختلفة بخبرة قيادية طويلة في قطاع الألعاب والترفيه.',
      ],
      en: [
        'CEO of Kojima Studio.',
        'Oversees the establishment and growth of Kojima Productions’ US studio in Los Angeles.',
        'Expands the company’s creative brand across entertainment with extensive leadership in games and entertainment.',
      ],
    },
    gender: 'man',
    track: 'entrepreneurship',
    image: '/speakers/Riley Russell.png',
    session: {
      time: '9:00-10:20',
      date: { ar: 'الخميس ٢٩-١-٢٠٢٦', en: 'Thursday 29-01-2026' },
      title: { ar: 'الجلسة الحوارية السادسة', en: 'Panel Session 6' },
      durationMinutes: 80,
      topic: { ar: 'The business of games 101', en: 'The business of games 101' },
    },
  },
  {
    name: { ar: 'Ed Annunziata', en: 'Ed Annunziata' },
    bio: {
      ar: [
        'مصمم ألعاب شهير.',
        'مبتكر لعبة Ecco the Dolphin.',
        'يشغل منصب الرئيس التنفيذي لشركة Playchemy لتطوير الألعاب.',
      ],
      en: [
        'Renowned game designer.',
        'Creator of Ecco the Dolphin.',
        'CEO of Playchemy game studio.',
      ],
    },
    gender: 'man',
    track: 'entrepreneurship',
    session: {
      time: '9:00-10:20',
      date: { ar: 'الخميس ٢٩-١-٢٠٢٦', en: 'Thursday 29-01-2026' },
      title: { ar: 'الجلسة الحوارية السادسة', en: 'Panel Session 6' },
      durationMinutes: 80,
      topic: { ar: 'The business of games 101', en: 'The business of games 101' },
    },
  },
];

const researchSpeakers: Speaker[] = [
  {
    name: { ar: 'د. أريج الوابل', en: 'Dr. Areej Alwabil' },
    bio: {
      ar: [
        'مؤسس مركز الابتكار في مجال تطوير الألعاب الإلكترونية بجامعة الفيصل.',
        'أستاذ هندسة البرمجيات المشارك في كلية الهندسة والحوسبة التطبيقية بجامعة الفيصل.',
        'مؤسس مركز أبحاث تطوير الألعاب الإلكترونية بجامعة الفيصل.',
      ],
      en: [
        'Founder of the Game Development Innovation Center at Alfaisal University.',
        'Associate Professor of Software Engineering at the College of Engineering and Advanced Computing, Alfaisal University.',
        'Founder of the Game Development Research Center at Alfaisal University.',
      ],
    },
    gender: 'woman',
    track: 'research',
    image: '/speakers/Dr Areej Alwabil.png',
    session: {
      time: '6:15-7:15',
      date: { ar: 'السبت ٣١-١-٢٠٢٦', en: 'Saturday 31-01-2026' },
      title: { ar: 'الجلسة الحوارية الأولى', en: 'Panel Session 1' },
      durationMinutes: 60,
      topic: { ar: 'البحث والابتكار', en: 'Research & innovation' },
    },
  },
  {
    name: { ar: 'د. سلطان', en: 'Dr. Sultan' },
    bio: {
      ar: [
        'دكتوراه في تصميم الألعاب الإلكترونية.',
        'أكاديمي وباحث متخصص في مجال تجربة اللاعب.',
        'شريك مؤسس لاستوديو البلد لتطوير الألعاب.',
      ],
      en: [
        'PhD in electronic game design.',
        'Academic and researcher specialized in player experience.',
        'Co‑founder of Al‑Balad game development studio.',
      ],
    },
    gender: 'man',
    track: 'research',
    session: {
      time: '7:20-8:20',
      date: { ar: 'السبت ٣١-١-٢٠٢٦', en: 'Saturday 31-01-2026' },
      title: { ar: 'الجلسة الحوارية الثالثة', en: 'Panel Session 3' },
      durationMinutes: 60,
      topic: { ar: 'البحث والابتكار', en: 'Research & innovation' },
    },
  },
  {
    name: { ar: 'م. محمد الحضراوي', en: 'Eng. Mohammed Al‑Hadrawi' },
    bio: {
      ar: ['متحدث في مسار البحث والابتكار.'],
      en: ['Research & innovation track speaker.'],
    },
    gender: 'man',
    track: 'research',
    session: {
      time: '7:20-8:20',
      date: { ar: 'السبت ٣١-١-٢٠٢٦', en: 'Saturday 31-01-2026' },
      title: { ar: 'الجلسة الحوارية الثالثة', en: 'Panel Session 3' },
      durationMinutes: 60,
      topic: { ar: 'البحث والابتكار', en: 'Research & innovation' },
    },
  },
];

const heritageSpeakers: Speaker[] = [
  {
    name: { ar: 'دكتورة أمل العبدالجبار', en: 'Dr. Amal Abduljabbar' },
    bio: {
      ar: [
        'قيادية في مجالات التعليم، البحث، والابتكار في قطاع التراث.',
        'تقود مبادرات الابتكار والتحول الرقمي والبيانات لدعم صناعة القرار وتطوير العمل المؤسسي.',
        'تمتلك خبرة في بناء القدرات، تطوير السياسات، والشراكات المحلية والدولية.',
      ],
      en: [
        'Leader in education, research, and innovation in the heritage sector.',
        'Leads innovation, digital transformation, and data initiatives to support decision-making and institutional development.',
        'Experienced in capacity building, policy development, and local/international partnerships.',
      ],
    },
    gender: 'woman',
    track: 'heritage',
    image: '/speakers/%D8%AF%D9%83%D8%AA%D9%88%D8%B1%D8%A9%20%D8%A7%D9%85%D9%84%20%D8%A7%D9%84%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%AC%D8%A8%D8%A7%D8%B1.png',
    session: [
      {
        time: '8:00-8:50',
        date: { ar: 'الخميس ٢٩-١-٢٠٢٦', en: 'Thursday 29-01-2026' },
        title: { ar: 'الجلسة الحوارية الخامسة', en: 'Panel Session 5' },
        durationMinutes: 50,
        topic: { ar: 'من التراث إلى الشاشة', en: 'From heritage to the screen' },
      },
    ],
  },
  {
    name: { ar: 'أروى الساعاتي', en: 'Arwa Al‑Saati' },
    bio: {
      ar: [
        'باحثة ومطورة تجارب تقنية واقع معزز وافتراضي في معهد تقنيات الألعاب الإلكترونية والواقع المعزز (GITI)، مدينة الملك عبدالعزيز للعلوم والتقنية (كاكست).',
        'حاصلة على ماجستير من جامعة نيويورك (NYU) في التصميم والوسائط المتكاملة (IDM).',
        'مطورة ألعاب مستقلة وعضو مؤسس في ستوديو سولاريس، تعمل باستخدام Unreal Engine.',
      ],
      en: [
        'Research Specialist and XR Developer at the Gaming and Immersive Technology Institute (GITI), KACST.',
        'Holds a Master’s from New York University (NYU) in Integrated Design and Media (IDM).',
        'Indie game developer and founding member of Soularis Studios, working with Unreal Engine.',
      ],
    },
    gender: 'woman',
    track: 'heritage',
    image: '/speakers/%D8%B5%D9%88%D8%B1%D8%A9%20%D8%A7%D8%B1%D9%88%D9%89%20%D8%A7%D9%84%D8%B3%D8%A7%D8%B9%D8%A7%D8%AA%D9%8A.png',
    session: {
      time: '6:00-6:50',
      date: { ar: 'الجمعة ٣٠-١-٢٠٢٦', en: 'Friday 30-01-2026' },
      title: { ar: 'الجلسة الحوارية الثالثة', en: 'Panel Session 3' },
      durationMinutes: 50,
      topic: { ar: 'التقنيات الإبداعية والتراث', en: 'Creative technology & heritage' },
    },
  },
  {
    name: { ar: 'دكتوره حنان مكي', en: 'Dr. Hanan Makki' },
    bio: {
      ar: [
        'حائزة على درجة الدكتوراه في تطوير الألعاب الجادة.',
        'تعمل كخبير ألعاب إلكترونية في وزارة الاتصالات وتقنية المعلومات.',
        'مطورة وباحثة في الألعاب الرقمية وفنانة متعددة التخصصات.',
        'خبرة في تدريس تطوير الألعاب الرقمية في الجامعات البريطانية والسعودية.',
        'مؤسس مشارك لاستوديو قنديل المتخصص في تطوير ألعاب الواقع الافتراضي.',
        'سفيرة Women in Games في بريطانيا.',
      ],
      en: [
        'Holds a PhD in serious games development.',
        'Works as a gaming expert at the Ministry of Communications and Information Technology.',
        'Game developer and researcher, and a multidisciplinary artist.',
        'Experience teaching digital game development in UK and Saudi universities.',
        'Co-founder of Qandeel Studio specializing in VR game development.',
        'Women in Games ambassador in the UK.',
      ],
    },
    gender: 'woman',
    track: 'heritage',
    image: '/speakers/%D8%AD%D9%86%D8%A7%D9%86-%D9%85%D9%83%D9%8A.png',
    session: {
      time: '8:00-8:50',
      date: { ar: 'الخميس ٢٩-١-٢٠٢٦', en: 'Thursday 29-01-2026' },
      title: { ar: 'الجلسة الحوارية الخامسة', en: 'Panel Session 5' },
      durationMinutes: 50,
      topic: { ar: 'من التراث إلى الشاشة', en: 'From heritage to the screen' },
    },
  },
  {
    name: { ar: 'د. علي الشمري', en: 'Dr. Ali Al‑Shammari' },
    bio: {
      ar: [
        'دكتوراة في التصميم التعليمي – أستوديوهات الألعاب التعليمية.',
        'عميد التعليم الإلكتروني – جامعة تبوك، قيادة مبادرات التعليم الرقمي وتطوير تجارب تعلم عالية الأثر.',
        'باحث مختص في تصميم وتطوير الألعاب الجادة (Serious Games).',
        'خبير تصميم البرامج التعليمية في الألعاب والرياضات الإلكترونية.',
      ],
      en: [
        'PhD in Instructional Design – educational game studios.',
        'Dean of E‑Learning at the University of Tabuk, leading digital education initiatives and developing high‑impact learning experiences.',
        'Researcher specializing in serious games design and development.',
        'Expert in designing educational programs for gaming and esports.',
      ],
    },
    gender: 'man',
    track: 'heritage',
    image: '/speakers/%D8%AF.%20%D8%B9%D9%84%D9%8A%20%D8%A7%D9%84%D8%B4%D9%85%D8%B1%D9%8A.png',
    session: {
      time: '6:00-6:50',
      date: { ar: 'الجمعة ٣٠-١-٢٠٢٦', en: 'Friday 30-01-2026' },
      title: { ar: 'الجلسة الحوارية الثالثة', en: 'Panel Session 3' },
      durationMinutes: 50,
      topic: { ar: 'التقنيات الإبداعية والتراث', en: 'Creative technology & heritage' },
    },
  },
];

const mockups = {
  man: '/speakers/man-mockup.svg',
  woman: '/speakers/woman-mockup.svg',
};

const trackConfig = {
  'game-dev': {
    labelAr: 'مسار تطوير الألعاب',
    labelEn: 'Game Dev Track',
    colorHex: '#9ABD1A',
    pillBg: 'rgba(154, 189, 26, 0.2)',
  },
  content: {
    labelAr: 'مسار صناعة المحتوى',
    labelEn: 'Content Creation Track',
    colorHex: '#DE141A',
    pillBg: 'rgba(222, 20, 26, 0.2)',
  },
  esports: {
    labelAr: 'مسار الرياضات الإلكترونية',
    labelEn: 'Esports Track',
    colorHex: '#7C5CFF',
    pillBg: 'rgba(124, 92, 255, 0.2)',
  },
  entrepreneurship: {
    labelAr: 'مسار ريادة الأعمال',
    labelEn: 'Entrepreneurship Track',
    colorHex: '#FF8A1C',
    pillBg: 'rgba(255, 138, 28, 0.2)',
  },
  research: {
    labelAr: 'مسار البحث والابتكار',
    labelEn: 'Research & Innovation Track',
    colorHex: '#48C7F3',
    pillBg: 'rgba(72, 199, 243, 0.18)',
  },
  heritage: {
    labelAr: 'مسار التراث',
    labelEn: 'Heritage Track',
    colorHex: '#F3EEDC',
    pillBg: 'rgba(243, 238, 220, 0.2)',
  },
} as const;

const sessionDateOrder = [
  {
    en: 'Wednesday 28-01-2026',
    ar: 'الأربعاء ٢٨-١-٢٠٢٦',
    labelEn: 'Wednesday, January 28',
    labelAr: 'الأربعاء ٢٨ يناير',
  },
  {
    en: 'Thursday 29-01-2026',
    ar: 'الخميس ٢٩-١-٢٠٢٦',
    labelEn: 'Thursday, January 29',
    labelAr: 'الخميس ٢٩ يناير',
  },
  {
    en: 'Friday 30-01-2026',
    ar: 'الجمعة ٣٠-١-٢٠٢٦',
    labelEn: 'Friday, January 30',
    labelAr: 'الجمعة ٣٠ يناير',
  },
  {
    en: 'Saturday 31-01-2026',
    ar: 'السبت ٣١-١-٢٠٢٦',
    labelEn: 'Saturday, January 31',
    labelAr: 'السبت ٣١ يناير',
  },
];

const parseStartMinutes = (time: string) => {
  const normalized = time.replace(/\s+/g, '').replace(/;/g, ':');
  const [start] = normalized.split('-');
  if (!start) return Number.POSITIVE_INFINITY;
  const [hours, minutes] = start.split(':');
  const h = Number(hours);
  const m = Number(minutes ?? 0);
  if (Number.isNaN(h) || Number.isNaN(m)) return Number.POSITIVE_INFINITY;
  return h * 60 + m;
};

const getDateLabel = (date: { ar: string; en: string }, isArabic: boolean) => {
  const match = sessionDateOrder.find((item) => item.en === date.en);
  if (match) return isArabic ? match.labelAr : match.labelEn;
  const fallback = isArabic ? date.ar : date.en;
  return fallback.replace('٢٠٢٦', '').replace('2026', '').replace(/\s{2,}/g, ' ').trim();
};

type SpeakerPosterProps = {
  speaker: Speaker;
  index: number;
  isArabic: boolean;
};

type SessionGroup = {
  date: { ar: string; en: string; labelAr: string; labelEn: string };
  sessions: SessionEntry[];
};

let sharedObserver: IntersectionObserver | null = null;

const getScrollObserver = () => {
  if (sharedObserver || typeof window === 'undefined') return sharedObserver;
  sharedObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const target = entry.target as HTMLElement;
        const animation = target.dataset.animate ?? 'fade-up';
        target.classList.add(`animate-${animation}`);
        sharedObserver?.unobserve(target);
      });
    },
    { threshold: 0.05, rootMargin: '0px 0px -5% 0px' }
  );
  return sharedObserver;
};

const useScrollReveal = <T extends HTMLElement>() => {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof window === 'undefined') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (prefersReduced.matches) {
      node.classList.remove('section-hidden');
      return;
    }
    const observer = getScrollObserver();
    observer?.observe(node);
    return () => observer?.unobserve(node);
  }, []);

  return ref;
};

const SpeakerPoster = ({ speaker, index, isArabic }: SpeakerPosterProps) => {
  const name = isArabic ? speaker.name.ar : speaker.name.en;
  const bio = isArabic ? speaker.bio.ar : speaker.bio.en;
  const track = trackConfig[speaker.track];
  const trackLabel = isArabic ? track.labelAr : track.labelEn;
  const bioLabel = isArabic ? 'نبذة عن المتحدث' : 'Speaker Bio';
  const sessionLabel = isArabic ? 'جلسة المتحدث' : 'Speaker Session';
  const dateLabel = isArabic ? 'التاريخ' : 'Date';
  const timeLabel = isArabic ? 'الوقت' : 'Time';
  const durationLabel = isArabic ? 'المدة' : 'Duration';
  const topicLabel = isArabic ? 'الموضوع' : 'Topic';
  const isReversed = index % 2 === 1;
  const imageSrc = speaker.image ?? mockups[speaker.gender];
  const bioLabelClass = isArabic
    ? 'text-xs font-semibold text-white/70'
    : 'text-xs uppercase tracking-[0.3em] text-white/50';
  const sessions = speaker.session
    ? Array.isArray(speaker.session)
      ? speaker.session
      : [speaker.session]
    : [];

  const revealRef = useScrollReveal<HTMLDivElement>();

  return (
    <div
      ref={revealRef}
      className="relative py-10 sm:py-12 section-hidden"
      data-animate={isReversed ? 'slide-left' : 'slide-right'}
      style={{ animationDelay: `${index * 80}ms` }}
      dir="ltr"
    >
      <div
        className={`relative z-10 flex flex-col gap-8 lg:flex-row lg:items-start ${
          isReversed ? 'lg:flex-row-reverse' : ''
        }`}
      >
        <div className="w-full max-w-[240px]">
          <div className="relative mx-auto w-full">
            <div
              className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-[70px]"
              style={{ backgroundColor: track.colorHex }}
            />
            <div className="relative aspect-[4/5] overflow-hidden bg-transparent">
              <Image
                src={imageSrc}
                alt=""
                fill
                className="object-contain object-bottom opacity-90"
                priority={false}
              />
            </div>
          </div>
          <div className="mt-4">
            <span
              className={`inline-flex items-center text-lg font-bold text-white ${
                isArabic ? 'font-mokhtar' : 'font-sinter'
              }`}
              dir={isArabic ? 'rtl' : 'ltr'}
            >
              {name}
            </span>
          </div>
        </div>

        <div
          className={`flex-1 max-w-[560px] ${isArabic ? 'text-right' : 'text-left'}`}
          dir={isArabic ? 'rtl' : 'ltr'}
        >
          <div
            className={`flex items-center gap-3 ${isArabic ? 'flex-row-reverse justify-end' : ''}`}
          >
            <span
              className="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold"
              style={{ backgroundColor: track.pillBg, color: track.colorHex }}
            >
              {trackLabel}
            </span>
            <span className={bioLabelClass}>{bioLabel}</span>
          </div>

          <ul
            className={`mt-4 space-y-3 text-sm leading-relaxed text-white/75 ${
              isArabic ? 'font-mokhtar' : 'font-sinter'
            }`}
          >
            {bio.map((line, idx) => (
              <li
                key={idx}
                className={`flex items-start gap-3 ${
                  isArabic ? 'justify-start' : ''
                }`}
              >
                <span
                  className="mt-1 h-2 w-2 flex-shrink-0 rounded-full"
                  style={{ backgroundColor: track.colorHex }}
                />
                <span>{line}</span>
              </li>
            ))}
          </ul>
          {sessions.length > 0
            ? sessions.map((session, sessionIndex) => (
                <div
                  key={`${session.date.en}-${session.time}-${sessionIndex}`}
                  className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold"
                      style={{ backgroundColor: track.pillBg, color: track.colorHex }}
                    >
                      {sessionLabel}
                    </span>
                    <span className={bioLabelClass}>{session.title[isArabic ? 'ar' : 'en']}</span>
                  </div>
                  <div className={`mt-3 space-y-1 text-sm text-white/80 ${isArabic ? 'font-mokhtar' : 'font-sinter'}`}>
                    <p>
                      {dateLabel}: <span className="text-white">{getDateLabel(session.date, isArabic)}</span>
                    </p>
                    <p>
                      {timeLabel}: <span className="text-white">{session.time}</span>
                    </p>
                    <p>
                      {durationLabel}:{' '}
                      <span className="text-white">
                        {isArabic ? `${session.durationMinutes} دقيقة` : `${session.durationMinutes} minutes`}
                      </span>
                    </p>
                    <p>
                      {topicLabel}:{' '}
                      <span className="text-white">{session.topic[isArabic ? 'ar' : 'en']}</span>
                    </p>
                  </div>
                </div>
              ))
            : null}
        </div>
      </div>
    </div>
  );
};

const SessionGroupSection = ({ group, isArabic }: { group: SessionGroup; isArabic: boolean }) => {
  const groupRef = useScrollReveal<HTMLDivElement>();
  let dayIndex = 0;

  return (
    <div ref={groupRef} className="section-hidden" data-animate="fade-up">
      <h3 className={`text-2xl md:text-3xl font-bold text-white ${isArabic ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
        {getDateLabel(group.date, isArabic)}
      </h3>
      <div className="mt-6 space-y-10">
        {group.sessions.flatMap((session) =>
          session.speakers.map((speaker) => {
            const currentIndex = dayIndex;
            dayIndex += 1;
            return (
              <SpeakerPoster
                key={`${speaker.name.en}-${session.date.en}-${session.time}`}
                speaker={{ ...speaker, session }}
                index={currentIndex}
                isArabic={isArabic}
              />
            );
          })
        )}
      </div>
    </div>
  );
};

export default function Speakers() {
  const { language } = useLanguage();
  const isArabic = language === 'ar';
  const title = isArabic ? 'المتحدثون' : 'Speakers';
  const subtitle = isArabic
    ? 'تعرف على نخبة من المتحدثين في المسارات المختلفة.'
    : 'Meet the featured speakers across the tracks.';
  const headerRef = useScrollReveal<HTMLDivElement>();
  const additionalRef = useScrollReveal<HTMLDivElement>();

  const { sessionsByDate, speakersWithoutSession } = useMemo(() => {
    const speakers = [
      ...gameDevSpeakers,
      ...contentSpeakers,
      ...esportsSpeakers,
      ...entrepreneurshipSpeakers,
      ...researchSpeakers,
      ...heritageSpeakers,
    ];

    const sessionMap = new Map<string, SessionEntry>();
    const withoutSession: Speaker[] = [];

    speakers.forEach((speaker) => {
      const sessions = speaker.session
        ? Array.isArray(speaker.session)
          ? speaker.session
          : [speaker.session]
        : [];

      if (sessions.length === 0) {
        withoutSession.push(speaker);
        return;
      }

      sessions.forEach((session) => {
        const key = `${session.date.en}|${session.time}|${session.title.en}|${session.topic.en}`;
        const existing = sessionMap.get(key);
        if (existing) {
          existing.speakers.push(speaker);
        } else {
          sessionMap.set(key, { ...session, speakers: [speaker] });
        }
      });
    });

    const sessions = Array.from(sessionMap.values()).sort((a, b) => {
      const dateIndexA = sessionDateOrder.findIndex((item) => item.en === a.date.en);
      const dateIndexB = sessionDateOrder.findIndex((item) => item.en === b.date.en);
      if (dateIndexA !== dateIndexB) {
        return (dateIndexA === -1 ? 999 : dateIndexA) - (dateIndexB === -1 ? 999 : dateIndexB);
      }
      return parseStartMinutes(a.time) - parseStartMinutes(b.time);
    });

    const grouped = sessionDateOrder
      .map((date) => ({
        date,
        sessions: sessions.filter((session) => session.date.en === date.en),
      }))
      .filter((group) => group.sessions.length > 0);

    const knownDates = new Set(sessionDateOrder.map((item) => item.en));
    const remainingSessions = sessions.filter((session) => !knownDates.has(session.date.en));
    if (remainingSessions.length > 0) {
      const remainingMap = new Map<string, SessionEntry[]>();
      remainingSessions.forEach((session) => {
        const bucket = remainingMap.get(session.date.en) ?? [];
        bucket.push(session);
        remainingMap.set(session.date.en, bucket);
      });
      remainingMap.forEach((entries, dateEn) => {
        grouped.push({
          date: { en: dateEn, ar: dateEn, labelEn: dateEn, labelAr: dateEn },
          sessions: entries.sort((a, b) => parseStartMinutes(a.time) - parseStartMinutes(b.time)),
        });
      });
    }

    return { sessionsByDate: grouped, speakersWithoutSession: withoutSession };
  }, []);

  return (
    <section className="relative overflow-hidden py-24">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[8%] right-[8%] h-64 w-64 rounded-full bg-game-dev/15 blur-[140px]" />
        <div className="absolute bottom-[8%] left-[8%] h-64 w-64 rounded-full bg-game-dev/10 blur-[140px]" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        <div
          ref={headerRef}
          className="mx-auto mb-14 max-w-3xl text-center section-hidden"
          data-animate="fade-up"
        >
          <h2 className={`text-4xl md:text-5xl font-bold text-white ${isArabic ? 'font-mokhtar' : 'font-sinter'}`}>
            {title}
          </h2>
          <p className={`mt-4 text-base md:text-lg text-white/70 ${isArabic ? 'font-mokhtar' : 'font-sinter'}`}>
            {subtitle}
          </p>
        </div>

        <div className="space-y-12">
          {sessionsByDate.map((group) => (
            <SessionGroupSection key={group.date.en} group={group} isArabic={isArabic} />
          ))}

          {speakersWithoutSession.length > 0 ? (
            <div
              ref={additionalRef}
              className="pt-6 section-hidden"
              data-animate="fade-up"
            >
              <h3 className={`text-2xl md:text-3xl font-bold text-white ${isArabic ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
                {isArabic ? 'متحدثون إضافيون' : 'Additional speakers'}
              </h3>
              <div className="mt-6 space-y-10">
                {speakersWithoutSession.map((speaker, index) => (
                  <SpeakerPoster key={speaker.name.en} speaker={speaker} index={index} isArabic={isArabic} />
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
