'use client';

import Image from 'next/image';
import { useLanguage } from '@/hooks/useLanguage';

type Speaker = {
  name: { ar: string; en: string };
  bio: { ar: string[]; en: string[] };
  gender: 'man' | 'woman';
  track: 'game-dev' | 'content' | 'heritage';
  image?: string;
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
    image: '/speakers/%D8%B5%D9%88%D8%B1%D8%A9%20%D8%A7%D8%B1%D9%88%D9%89%20%D8%A7%D9%84%D8%B3%D8%A7%D8%B9%D8%A7%D8%AA%D9%8A.jpeg',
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
  heritage: {
    labelAr: 'مسار التراث',
    labelEn: 'Heritage Track',
    colorHex: '#F3EEDC',
    pillBg: 'rgba(243, 238, 220, 0.2)',
  },
} as const;

type SpeakerPosterProps = {
  speaker: Speaker;
  index: number;
  isArabic: boolean;
};

const SpeakerPoster = ({ speaker, index, isArabic }: SpeakerPosterProps) => {
  const name = isArabic ? speaker.name.ar : speaker.name.en;
  const bio = isArabic ? speaker.bio.ar : speaker.bio.en;
  const track = trackConfig[speaker.track];
  const trackLabel = isArabic ? track.labelAr : track.labelEn;
  const bioLabel = isArabic ? 'نبذة عن المتحدث' : 'Speaker Bio';
  const isReversed = index % 2 === 1;
  const imageSrc = speaker.image ?? mockups[speaker.gender];
  const bioLabelClass = isArabic
    ? 'text-xs font-semibold text-white/70'
    : 'text-xs uppercase tracking-[0.3em] text-white/50';

  return (
    <div
      className="relative overflow-hidden px-6 py-10 sm:px-10 sm:py-12 animate-fade-up"
      style={{ animationDelay: `${index * 0.08}s` }}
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
        </div>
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
  const gameDevTitle = isArabic ? 'مسار تطوير الألعاب' : 'Game Dev Track';
  const contentTitle = isArabic ? 'مسار صناعة المحتوى' : 'Content Creation Track';
  const heritageTitle = isArabic ? 'مسار التراث' : 'Heritage Track';

  return (
    <section className="relative overflow-hidden py-24">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[8%] right-[8%] h-64 w-64 rounded-full bg-game-dev/15 blur-[140px]" />
        <div className="absolute bottom-[8%] left-[8%] h-64 w-64 rounded-full bg-game-dev/10 blur-[140px]" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <h2 className={`text-4xl md:text-5xl font-bold text-white ${isArabic ? 'font-mokhtar' : 'font-sinter'}`}>
            {title}
          </h2>
          <p className={`mt-4 text-base md:text-lg text-white/70 ${isArabic ? 'font-mokhtar' : 'font-sinter'}`}>
            {subtitle}
          </p>
        </div>

        <div className="space-y-12">
          <div>
            <h3 className={`text-2xl md:text-3xl font-bold text-white ${isArabic ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
              {gameDevTitle}
            </h3>
            <div className="mt-6 space-y-10">
              {gameDevSpeakers.map((speaker, index) => (
                <SpeakerPoster key={speaker.name.en} speaker={speaker} index={index} isArabic={isArabic} />
              ))}
            </div>
          </div>

          <div className="pt-6">
            <h3 className={`text-2xl md:text-3xl font-bold text-white ${isArabic ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
              {contentTitle}
            </h3>
            <div className="mt-6 space-y-10">
              {contentSpeakers.map((speaker, index) => (
                <SpeakerPoster key={speaker.name.en} speaker={speaker} index={index} isArabic={isArabic} />
              ))}
            </div>
          </div>

          <div className="pt-6">
            <h3 className={`text-2xl md:text-3xl font-bold text-white ${isArabic ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
              {heritageTitle}
            </h3>
            <div className="mt-6 space-y-10">
              {heritageSpeakers.map((speaker, index) => (
                <SpeakerPoster key={speaker.name.en} speaker={speaker} index={index} isArabic={isArabic} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
