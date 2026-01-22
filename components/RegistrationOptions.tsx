import Image from 'next/image';
import { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';

export type RegistrationOptionsProps = {
  language: string;
  router: AppRouterInstance;
  closeModal: () => void;
};

export default function RegistrationOptions({ language, router, closeModal }: RegistrationOptionsProps) {
  const registrationOptions = [
    {
      key: 'hackathon',
      title: language === 'ar' ? 'الهاكاثون' : 'Hackathon',
      secondaryTitle: language === 'ar' ? 'Hackathon' : 'الهاكاثون',
      subtitle: language === 'ar' ? '48 ساعة من الإبداع' : '48 hours of creation',
      icon: (
        <Image
          src="/registration_icons/hackathon_icon.png"
          alt="Hackathon"
          width={160}
          height={140}
          className="h-32 w-auto max-w-[128px] object-contain"
        />
      ),
      action: () => router.push('/hackathon'),
    },
    {
      key: 'event',
      title: language === 'ar' ? 'الفعالية' : 'Event',
      secondaryTitle: language === 'ar' ? 'Event' : 'الفعالية',
      subtitle: language === 'ar' ? 'سجل حضورك الرئيسي' : 'Register for the main event',
      icon: (
        <Image
          src="/registration_icons/event_icon.png"
          alt="Event"
          width={160}
          height={140}
          className="h-32 w-auto max-w-[128px] object-contain"
        />
      ),
      action: () => router.push('/event-registration'),
    },
    {
      key: 'competitions',
      title: language === 'ar' ? 'المسابقات' : 'Competitions',
      secondaryTitle: language === 'ar' ? 'Competitions' : 'المسابقات',
      subtitle: language === 'ar' ? 'انتقل لقسم المسابقات' : 'Jump to competitions section',
      icon: (
        <Image
          src="/registration_icons/competitions_icon.png"
          alt="Competitions"
          width={160}
          height={140}
          className="h-32 w-auto max-w-[128px] object-contain"
        />
      ),
      action: () => {
        const competitionsSection = document.getElementById('event-tournaments');
        if (competitionsSection) {
          competitionsSection.scrollIntoView({ behavior: 'smooth' });
        } else {
          router.push('/LandPage#event-tournaments');
        }
      },
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
      {registrationOptions.map((option) => (
        <button
          key={option.key}
          type="button"
          onClick={() => {
            closeModal();
            option.action();
          }}
          className="group relative flex h-full flex-col items-center gap-5 rounded-2xl bg-gradient-to-br from-white/12 via-[#ec0144]/6 to-white/14 px-7 py-8 text-center shadow-[0_26px_78px_-44px_rgba(236,1,68,0.75)] ring-1 ring-white/12 transition-all duration-300 hover:-translate-y-[6px] hover:shadow-[0_34px_110px_-42px_rgba(236,1,68,0.85)] hover:ring-[#ec0144]/40 focus:outline-none focus:ring-2 focus:ring-[#ec0144]/70 focus:ring-offset-2 focus:ring-offset-black/40"
        >
          <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" aria-hidden />
          <span className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition duration-500 group-hover:opacity-100" aria-hidden>
            <span className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_30%_20%,rgba(236,1,68,0.18),transparent_38%),radial-gradient(circle_at_70%_18%,rgba(203,1,182,0.16),transparent_40%)]" />
            <span className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/8 via-transparent to-white/6 mix-blend-screen" />
          </span>

          <div className="flex h-32 items-center justify-center">
            {option.icon}
          </div>

          <div className="text-center space-y-1">
            <p className="text-lg font-black text-white">{option.title}</p>
            <p className="text-sm font-semibold text-white/80">{option.secondaryTitle}</p>
            <p className="text-sm text-white/60">{option.subtitle}</p>
          </div>

          <div className="relative mt-1 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/6 px-3 py-1 text-[13px] font-semibold text-white/85 transition duration-300 group-hover:border-[#ec0144]/50 group-hover:bg-[#ec0144]/10">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ec0144] shadow-[0_0_8px_rgba(236,1,68,0.8)]" />
            <span>{language === 'ar' ? 'ابدأ الآن' : 'Start now'}</span>
            <svg
              className={`h-3.5 w-3.5 transition-transform duration-300 ${language === 'ar' ? '-scale-x-100 group-hover:-translate-x-0.5' : 'group-hover:translate-x-0.5'}`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.4}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </div>

          <span className="absolute inset-0 rounded-2xl border border-transparent transition duration-300 group-hover:border-[#ec0144]/45 group-hover:shadow-[0_0_0_1px_rgba(236,1,68,0.25)]" aria-hidden />
          <span className="absolute inset-x-10 -bottom-1 h-px bg-gradient-to-r from-transparent via-[#ec0144]/35 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden />
        </button>
      ))}
    </div>
  );
}
