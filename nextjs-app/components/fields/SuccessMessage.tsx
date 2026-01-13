"use client";

import { useTranslation } from "@/hooks/useLanguage";

type Props = {
  title: string;
  message: string;
  onReset: () => void;
};

export default function SuccessMessage({ title, message, onReset }: Props) {
  const { t, language } = useTranslation();
  const isArabic = language === 'ar';

  return (
    <div className="relative w-full max-w-3xl mx-auto px-4 sm:px-0">
      <div className="absolute -inset-1 rounded-[32px] bg-gradient-to-r from-[#ec0144]/30 via-[#cb01b6]/30 to-[#03e0de]/30 blur-2xl opacity-70" />
      <div className="relative glass-box rounded-2xl sm:rounded-[30px] px-6 sm:px-10 py-8 sm:py-12 text-center space-y-6 sm:space-y-8 border border-white/15 bg-black/50 backdrop-blur-3xl">
        <div className="flex flex-col items-center gap-4 sm:gap-6">
          <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm text-white/60 uppercase tracking-[0.2em] sm:tracking-[0.3em]">
            <span className="h-px w-8 sm:w-12 bg-white/20" />
            {isArabic ? "تم بنجاح" : "Success"}
            <span className="h-px w-8 sm:w-12 bg-white/20" />
          </div>
          <div className="relative">
            <div className="absolute inset-2 rounded-full bg-gradient-to-r from-[#ec0144] to-[#03e0de] blur-lg opacity-60" />
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-black/70 border border-white/15 flex items-center justify-center">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-r from-[#ec0144] to-[#cb01b6] flex items-center justify-center shadow-[0_10px_35px_rgba(236,1,68,0.35)]">
                <svg
                  viewBox="0 0 24 24"
                  className="w-6 h-6 sm:w-8 sm:h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-2 sm:space-y-3">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight">{title}</h1>
          <p className="text-sm sm:text-base md:text-lg text-white/70 leading-relaxed max-w-md mx-auto">{message}</p>
        </div>

        <div className="flex flex-col items-center justify-center gap-4 pt-2 sm:pt-4">
          <button
            onClick={onReset}
            className="px-6 h-12 min-h-[48px] rounded-xl border border-white/20 bg-white/5 text-white text-sm font-semibold hover:bg-white/10 active:scale-[0.98] transition-all duration-200 touch-manipulation"
          >
            {isArabic ? "تسجيل فريق آخر" : "Register another team"}
          </button>
          <div className="text-xs sm:text-sm text-white/50">
            {isArabic ? "تحتاج مساعدة؟ تواصل معنا " : "Need help? Contact "}
            <a href="mailto:info@gamingplus.gg" className="text-white underline underline-offset-4 hover:text-white/80 transition-colors">
              info@gamingplus.gg
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
