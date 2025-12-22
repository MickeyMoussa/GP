"use client";

type Props = {
  title: string;
  message: string;
  onReset: () => void;
};

export default function SuccessMessage({ title, message, onReset }: Props) {
  return (
    <div className="relative w-full max-w-3xl mx-auto">
      <div className="absolute -inset-1 rounded-[32px] bg-gradient-to-r from-[#ec0144]/30 via-[#cb01b6]/30 to-[#03e0de]/30 blur-2xl opacity-70" />
      <div className="relative glass-box rounded-[30px] px-10 py-12 text-center space-y-8 border border-white/15 bg-black/50 backdrop-blur-3xl">
        <div className="flex flex-col items-center gap-6">
          <div className="flex items-center gap-4 text-sm text-white/60 uppercase tracking-[0.3em]">
            <span className="h-px w-12 bg-white/20" />
            Success
            <span className="h-px w-12 bg-white/20" />
          </div>
          <div className="relative">
            <div className="absolute inset-2 rounded-full bg-gradient-to-r from-[#ec0144] to-[#03e0de] blur-lg opacity-60" />
            <div className="relative w-24 h-24 rounded-full bg-black/70 border border-white/15 flex items-center justify-center">
              <div className="w-14 h-14 rounded-full bg-gradient-to-r from-[#ec0144] to-[#cb01b6] flex items-center justify-center shadow-[0_10px_35px_rgba(236,1,68,0.35)]">
                <svg
                  viewBox="0 0 24 24"
                  className="w-8 h-8 text-white"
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

        <div className="space-y-3">
          <h1 className="text-3xl sm:text-4xl font-bold text-white leading-tight">{title}</h1>
          <p className="text-base sm:text-lg text-white/70 leading-relaxed">{message}</p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={onReset}
            className="px-6 h-12 rounded-xl border border-white/20 bg-white/5 text-white text-sm font-semibold hover:bg-white/10 transition-colors"
          >
            Register another team
          </button>
          <div className="text-sm text-white/50">
            Need help? Contact <a href="mailto:info@gamingplus.gg" className="text-white underline underline-offset-4">info@gamingplus.gg</a>
          </div>
        </div>
      </div>
    </div>
  );
}
