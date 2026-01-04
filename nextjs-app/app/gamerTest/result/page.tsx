'use client';

import { Suspense, useMemo, useState, type SVGProps } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import MinimalNavBar from '../../../components/MinimalNavBar';
import BackgroundParticlesClient from '../../../components/BackgroundParticlesClient';
import Link from 'next/link';
import { useTranslation } from '../../../hooks/useLanguage';

type SegmentCode = 'MOB' | 'SHO' | 'SPO' | 'LOY' | 'HIS' | 'EXP' | 'TRE' | 'SOC' | 'STO' | 'CHI';

const segmentImageAr: Record<SegmentCode, string> = {
  MOB: '/gamerTest/arabic/MG.png',
  SHO: '/gamerTest/arabic/SG.png',
  SPO: '/gamerTest/arabic/WS.png',
  LOY: '/gamerTest/arabic/LG.png',
  HIS: '/gamerTest/arabic/GH.png',
  EXP: '/gamerTest/arabic/EXP.png',
  TRE: '/gamerTest/arabic/TF.png',
  SOC: '/gamerTest/arabic/SDP.png',
  STO: '/gamerTest/arabic/DA.png',
  CHI: '/gamerTest/arabic/CG.png',
};

const isSegmentCode = (value: string | null): value is SegmentCode =>
  !!value && Object.prototype.hasOwnProperty.call(segmentImageAr, value);

const IconSpark = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <path d="M12 2l1.9 5.2L19 9l-5.1 1.8L12 16l-1.9-5.2L5 9l5.1-1.8L12 2z" />
  </svg>
);

const IconShare = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <path d="M12 16V4" />
    <path d="M8 8l4-4 4 4" />
    <path d="M4 20h16" />
  </svg>
);

const IconCopy = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <rect x="9" y="9" width="13" height="13" rx="2" />
    <rect x="2" y="2" width="13" height="13" rx="2" />
  </svg>
);

const IconDownload = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <path d="M12 4v12" />
    <path d="M8 12l4 4 4-4" />
    <path d="M4 20h16" />
  </svg>
);

const IconRedo = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <path d="M3 12a9 9 0 0115.1-6.4" />
    <path d="M18 4h3v3" />
    <path d="M21 12a9 9 0 01-15.1 6.4" />
    <path d="M6 20H3v-3" />
  </svg>
);

const IconHome = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <path d="M3 11l9-8 9 8" />
    <path d="M5 10v10h14V10" />
    <path d="M9 20v-6h6v6" />
  </svg>
);

function ResultContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { language } = useTranslation();
  const segmentParam = searchParams.get('segment');
  const segmentLabel = searchParams.get('label');
  const topGame = searchParams.get('topGame');
  const [copied, setCopied] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const isRTL = language === 'ar';
  const fontFamily = isRTL ? 'font-mokhtar' : 'font-sinter';
  const textAlign = isRTL ? 'text-right' : 'text-left';
  const iconDirection = isRTL ? 'flex-row-reverse' : '';
  const headingText = isRTL ? 'شكرًا لوقتك' : 'Thanks for your time';
  const subText = isRTL ? 'نوع اللاعب لديك' : 'Your gamer type is';
  const topGameLabel = isRTL ? 'أكثر لعبة لعبتها:' : 'Top game:';

  const segmentCode = isSegmentCode(segmentParam) ? segmentParam : null;
  const displayCode = segmentCode || '—';
  const displayLabel = segmentLabel || '—';
  const imageUrl = segmentCode ? segmentImageAr[segmentCode] : null;
  const contentAlign = imageUrl ? textAlign : 'text-center';

  const currentUrl = useMemo(() => {
    if (typeof window === 'undefined') return '';
    return window.location.href;
  }, []);

  const handleCopy = async () => {
    setActionError(null);
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (error) {
      console.error('Copy failed', error);
      setActionError(isRTL ? 'تعذر نسخ الرابط.' : 'Failed to copy link.');
    }
  };

  const handleShare = async () => {
    setActionError(null);
    try {
      if (typeof navigator === 'undefined') return;
      const canShareFiles =
        'canShare' in navigator &&
        (navigator as any).canShare?.({
          files: [new File(['x'], 'x.png', { type: 'image/png' })],
        });

      if (canShareFiles && imageUrl) {
        const response = await fetch(imageUrl);
        const blob = await response.blob();
        const file = new File([blob], `${segmentCode || 'result'}.png`, { type: blob.type || 'image/png' });
        await navigator.share({ files: [file], title: 'نتيجتي', text: 'شوف نوع اللاعب عندي' });
        return;
      }

      if (navigator.share) {
        await navigator.share({ title: 'نتيجتي', text: 'شوف نوع اللاعب عندي', url: currentUrl });
        return;
      }

      await handleCopy();
    } catch (error) {
      console.error('Share failed', error);
      setActionError(isRTL ? 'تعذر المشاركة.' : 'Failed to share.');
    }
  };

  const handleDownload = async () => {
    if (!imageUrl || !segmentCode) return;
    setActionError(null);
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = `${segmentCode}.png`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(objectUrl);
    } catch (error) {
      console.error('Download failed', error);
      setActionError(isRTL ? 'تعذر تنزيل الصورة.' : 'Failed to download image.');
    }
  };

  return (
    <div className="min-h-screen bg-main-gradient bg-subtle-glow relative overflow-hidden text-white">
      <MinimalNavBar />
      <BackgroundParticlesClient />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto space-y-8"
        >
          <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-6 sm:p-8 lg:p-10">
            <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_90%_0%,rgba(236,1,68,0.18),transparent_60%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_0%_100%,rgba(203,1,182,0.18),transparent_60%)]" />
            <div
              className={`relative flex flex-col lg:flex-row items-center gap-8 lg:gap-12 ${
                isRTL ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {imageUrl && (
                <div className="w-full lg:w-[52%]">
                  <div className="relative rounded-3xl border border-white/10 bg-black/40 p-4 sm:p-6 shadow-[0_25px_70px_-30px_rgba(236,1,68,0.7)]">
                    <div className="pointer-events-none absolute -inset-1 rounded-3xl bg-gradient-to-br from-[#ec0144]/30 via-transparent to-[#cb01b6]/30 blur-xl opacity-70" />
                    <img
                      src={imageUrl}
                      alt={displayLabel}
                      className="relative w-full rounded-2xl"
                    />
                  </div>
                </div>
              )}

              <div className={`w-full ${imageUrl ? 'lg:w-[48%]' : 'max-w-2xl mx-auto'} space-y-6 ${contentAlign}`}>
                <div className="space-y-3">
                  <p
                    className={`inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-white/60 ${fontFamily} ${iconDirection}`}
                  >
                    <IconSpark className="h-3.5 w-3.5 text-[#ec0144]" aria-hidden="true" />
                    <span>{isRTL ? 'نتيجة الاختبار' : 'Quiz Result'}</span>
                  </p>
                  <h1 className={`text-3xl sm:text-4xl md:text-5xl font-bold ${fontFamily}`}>
                    {headingText}
                  </h1>
                  <p className={`text-lg text-gray-200 ${fontFamily}`}>{subText}</p>
                </div>

                <div
                  className={`flex flex-col sm:flex-row items-center gap-4 ${
                    isRTL ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  <div className="relative shrink-0">
                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-[#ec0144] bg-[#ec0144]/10 flex items-center justify-center text-2xl sm:text-3xl font-bold text-white tracking-widest">
                      {displayCode}
                    </div>
                    <div className="absolute inset-0 rounded-full border border-[#ec0144]/40 animate-pulse" />
                  </div>
                  <div className="space-y-2">
                    <p
                      className={`text-xl sm:text-2xl font-semibold ${fontFamily} bg-gradient-to-r from-white via-[#f5c3d9] to-white text-transparent bg-clip-text`}
                    >
                      {displayLabel}
                    </p>
                    {topGame && (
                      <p className={`text-sm sm:text-base text-gray-400 ${fontFamily}`}>
                        {topGameLabel} {topGame}
                      </p>
                    )}
                  </div>
                </div>

                {!segmentCode && (
                  <p className={`text-sm sm:text-base text-red-300 ${fontFamily}`}>
                    {isRTL ? 'لم يتم العثور على نوع اللاعب.' : 'Unable to determine gamer type.'}
                  </p>
                )}

                <div className={`flex flex-wrap justify-center lg:justify-start gap-3`}>
                  <button
                    onClick={handleShare}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold bg-[#ec0144]/15 hover:bg-[#ec0144]/25 border border-[#ec0144]/40 transition ${iconDirection}`}
                  >
                    <IconShare className="h-4 w-4" aria-hidden="true" />
                    <span>{isRTL ? 'مشاركة' : 'Share'}</span>
                  </button>
                  <button
                    onClick={handleCopy}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold bg-white/10 hover:bg-white/15 border border-white/15 transition ${iconDirection}`}
                  >
                    <IconCopy className="h-4 w-4" aria-hidden="true" />
                    <span>{copied ? (isRTL ? 'تم النسخ!' : 'Copied!') : isRTL ? 'نسخ الرابط' : 'Copy Link'}</span>
                  </button>
                  <button
                    onClick={handleDownload}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold bg-white/10 hover:bg-white/15 border border-white/15 transition ${iconDirection}`}
                  >
                    <IconDownload className="h-4 w-4" aria-hidden="true" />
                    <span>{isRTL ? 'تحميل الصورة' : 'Download'}</span>
                  </button>
                </div>

                {actionError && (
                  <p className={`text-sm sm:text-base text-red-300 ${fontFamily}`}>{actionError}</p>
                )}

                <div className="flex justify-center lg:justify-start gap-4">
                  <button
                    onClick={() => router.push('/gamerTest')}
                    className={`inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold bg-white/10 hover:bg-white/15 border border-white/15 transition ${iconDirection}`}
                  >
                    <IconRedo className="h-4 w-4" aria-hidden="true" />
                    <span>Retake Quiz</span>
                  </button>
                  <Link
                    href="/"
                    className={`inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold bg-gradient-to-r from-[#ec0144] via-[#cb01b6] to-[#ec0144] shadow-lg shadow-primary-pink/30 ${iconDirection}`}
                  >
                    <IconHome className="h-4 w-4" aria-hidden="true" />
                    <span>Home</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function MarketingResultPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-white">Loading...</div>}>
      <ResultContent />
    </Suspense>
  );
}
