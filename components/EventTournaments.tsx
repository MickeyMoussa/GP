'use client';

import Image from 'next/image';
import { Copy, ExternalLink } from 'lucide-react';

import { useTranslation } from '../hooks/useLanguage';

export default function EventTournaments() {
  const { language } = useTranslation();
  const isRTL = language === 'ar';

  const tournaments = [
    {
      name: 'FC26',
      day: '28',
      month: { ar: 'يناير', en: 'Jan' },
      logo: '/games_logo/fc_logo.png',
      accent: 'from-[#00f55b] to-[#00f55b]',
    },
    {
      name: 'Tekken 8',
      day: '29',
      month: { ar: 'يناير', en: 'Jan' },
      logo: '/games_logo/Tekken8_logo.png',
      accent: 'from-red-500 to-red-600',
    },
    {
      name: 'Rocket League',
      day: '30',
      month: { ar: 'يناير', en: 'Jan' },
      logo: '/games_logo/RocketLeague_Logo.png',
      accent: 'from-sky-500 to-blue-600',
    },
    {
      name: 'Clash Royale',
      day: '31',
      month: { ar: 'يناير', en: 'Jan' },
      logo: '/games_logo/ClashRoyale_Logo.png',
      accent: 'from-[#f59e0b] to-[#f97316]',
    },
    {
      name: 'Overwatch 2',
      day: '31',
      month: { ar: 'يناير', en: 'Jan' },
      logo: '/games_logo/Overwatch2_Logo.png',
      accent: 'from-[#ff7a3d] to-[#ec0144]',
    },
  ];

  const content = {
    ar: {
      badge: 'بطولات الحدث',
      title: 'بطولات Gaming+ الرسمية',
      subtitle: 'نافس على أقوى الألعاب واستعد للنهائيات القادمة.',
      finalsLabel: 'مواعيد النهائيات',
      finalLabel: 'النهائي',
      registerTitle: 'تفاصيل التسجيل',
      registerSiteLabel: 'موقع التسجيل',
      registerCodeLabel: 'رمز التسجيل',
      registerNote: 'استخدم الرمز أثناء التسجيل',
      registerPartnerLabel: 'مشغل البطولات',
      registerPartnerLogo: '/games_logo/ie2Logo-Light.png',
      registerBadge: 'Rivaln',
      registerCta: 'سجّل الآن',
      guideCta: 'شرح التسجيل',
      siteUrl: 'https://rivaln.com/home/',
      guideUrl: 'https://drive.google.com/file/d/1gtamw1',
      code: 'L9PHCSNZ',
    },
    en: {
      badge: 'Event Tournaments',
      title: 'Official Gaming+ Tournaments',
      subtitle: 'Compete in headline titles and get ready for the finals.',
      finalsLabel: 'Finals Schedule',
      finalLabel: 'Finals',
      registerTitle: 'Registration details',
      registerSiteLabel: 'Registration site',
      registerCodeLabel: 'Registration code',
      registerNote: 'Use the code during registration',
      registerPartnerLabel: 'Finals Organisers',
      registerPartnerLogo: '/games_logo/ie2Logo-Light.png',
      registerBadge: 'Rivaln',
      registerCta: 'Register now',
      guideCta: 'Registration guide',
      siteUrl: 'https://rivaln.com/home/',
      guideUrl: 'https://drive.google.com/file/d/1gtamw1',
      code: 'L9PHCSNZ',
    },
  };

  const t = content[language as 'ar' | 'en'];
  const fontClass = isRTL ? 'font-mokhtar' : 'font-sinter';
  const textAlign = isRTL ? 'text-right' : 'text-left';
  const rowDirection = isRTL ? 'flex-row-reverse' : '';
  const handleCopyCode = () => {
    if (typeof navigator === 'undefined') return;
    const text = t.code;
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(text);
      return;
    }
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'absolute';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
    } catch {
    }
    document.body.removeChild(textarea);
  };

  return (
    <div className={`container mx-auto px-4 sm:px-6 ${fontClass}`}>
      <div className="max-w-5xl mx-auto relative">
        <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-gradient-to-br from-[#220c16]/95 via-[#12070f]/98 to-[#060306]/98 p-6 sm:p-10 shadow-[0_40px_100px_-60px_rgba(236,1,68,0.5)]">
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_16%_18%,rgba(236,1,68,0.26),transparent_58%),radial-gradient(circle_at_90%_80%,rgba(255,122,61,0.2),transparent_55%)]" />
          <div className="absolute -top-24 -right-24 h-52 w-52 rounded-full bg-[#ec0144]/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-52 w-52 rounded-full bg-[#cb01b6]/20 blur-3xl" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ec0144]/80 via-[#cb01b6]/60 to-transparent" />

          <div className="relative z-10 grid gap-10 lg:grid-cols-2">
            <div className={`order-2 lg:order-1 space-y-8 ${textAlign}`}>
              <div className="space-y-4">
                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
                  {t.title}
                </h3>
                <p className="text-base sm:text-lg text-white/70">{t.subtitle}</p>
              </div>

              <div className="rounded-[28px] border border-white/10 bg-white/5 p-5 sm:p-6 space-y-4">
                <div className={`flex items-center justify-between ${rowDirection}`}>
                  <p className="text-xs text-white/60">{t.registerTitle}</p>
                  <span className="inline-flex items-center gap-2 rounded-full bg-black/30 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-white/70">
                    {t.registerBadge}
                  </span>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                <a
                  href={t.siteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-2xl border border-white/10 bg-black/30 px-4 py-4 transition hover:border-white/20"
                  translate="no"
                  dir="ltr"
                  aria-label="rivaln.com/home"
                >
                  <div className="flex items-center justify-between text-xs text-white/60">
                    <span>{t.registerSiteLabel}</span>
                    <ExternalLink className="w-4 h-4 text-white/50 transition group-hover:text-white/80" />
                  </div>
                  <div className="flex items-center justify-center py-4">
                    <Image
                      src="/test/rivaln.png"
                      alt="Rivaln"
                      width={140}
                      height={100}
                    />
                  </div>
                </a>
                  <div className="rounded-2xl border border-white/10 bg-black/30 px-4 py-4">
                    <p className="text-xs text-white/60 mb-2">{t.registerPartnerLabel}</p>
                    <div className="flex items-center justify-center py-3">
                      <Image
                        src={t.registerPartnerLogo}
                        alt={t.registerPartnerLabel}
                        width={110}
                        height={100}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <p className={`text-xs text-white/60 ${textAlign}`}>{t.registerCodeLabel}</p>
                  <div className={`flex items-center gap-4 ${rowDirection}`}>
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className={`flex-1 min-w-0 inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-4 text-sm font-semibold text-white/80 transition hover:text-white sm:px-6 sm:text-base ${rowDirection}`}
                      aria-label="Copy registration code"
                      title="Copy registration code"
                    >
                      <span
                        className="font-sinter tracking-[0.2em] sm:tracking-[0.35em]"
                        translate="no"
                        dir="ltr"
                      >
                        {t.code}
                      </span>
                      <Copy className="h-4 w-4" />
                    </button>
                    <a
                      href={t.guideUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={`flex-1 min-w-0 inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-4 text-sm font-semibold text-white/80 hover:text-white transition sm:px-6 sm:text-base ${rowDirection}`}
                    >
                      {t.guideCta}
                    </a>
                  </div>
                  <p className={`text-xs text-white/50 ${textAlign}`}>{t.registerNote}</p>
                </div>
                <a
                  href={t.siteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#ec0144] via-[#cb01b6] to-[#ec0144] px-8 py-4 text-base font-semibold text-white shadow-lg shadow-[#ec0144]/30 hover:opacity-90 transition ${rowDirection}`}
                >
                  {t.registerCta}
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="order-1 lg:order-2 space-y-4">
              <div className={`flex items-center justify-between ${rowDirection}`}>
                <p className="text-sm text-white/60">{t.finalsLabel}</p>
                <span className="hidden sm:inline-flex h-px flex-1 mx-4 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              </div>
              <div className="grid gap-4">
                {tournaments.map((tournament) => {
                  const monthLabel = tournament.month[language as 'ar' | 'en'];
                  return (
                    <div
                      key={tournament.name}
                      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-4 transition hover:border-white/20"
                    >
                      <div
                        className={`absolute top-0 ${isRTL ? 'right-0' : 'left-0'} h-full w-1.5 bg-gradient-to-b ${tournament.accent}`}
                      />
                      <div className="absolute inset-0 opacity-0 transition group-hover:opacity-100 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.08),transparent_55%)]" />
                      <div className={`relative flex items-center gap-4 ${rowDirection}`}>
                        <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-white/10 bg-black/30">
                          <Image
                            src={tournament.logo}
                            alt={`${tournament.name} logo`}
                            width={64}
                            height={64}
                            sizes="64px"
                            unoptimized
                            className="h-16 w-16 object-contain drop-shadow-[0_10px_25px_rgba(0,0,0,0.4)]"
                          />
                        </div>
                        <div className={`flex-1 ${textAlign}`}>
                          <p className="text-lg font-semibold text-white">{tournament.name}</p>
                          <p className="text-xs text-white/50">{t.finalLabel}</p>
                        </div>
                        <div className="flex min-w-[72px] flex-col items-center justify-center rounded-2xl border border-white/10 bg-black/40 px-3 py-2">
                          <span className="text-[0.6rem] uppercase tracking-[0.35em] text-white/60">
                            {monthLabel}
                          </span>
                          <span className="text-2xl font-bold text-white">{tournament.day}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
