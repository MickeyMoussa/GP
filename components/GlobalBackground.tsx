import { pageBackgroundStyle } from "@/lib/pageBackground";

export default function GlobalBackground() {
  return (
    <div className="fixed inset-0 -z-10" style={pageBackgroundStyle} aria-hidden="true">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -left-[20%] top-[6%] h-[460px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(236,1,68,0.22),transparent_65%)] blur-3xl" />
        <div className="absolute right-[-12%] bottom-[-8%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(203,1,182,0.22),transparent_65%)] blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#05060b_0%,#0b0b16_45%,#0a0a13_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(900px_circle_at_20%_0%,rgba(236,1,68,0.18),transparent_60%),radial-gradient(800px_circle_at_85%_20%,rgba(203,1,182,0.16),transparent_60%),radial-gradient(700px_circle_at_50%_110%,rgba(245,199,106,0.12),transparent_70%)]" />
        <div className="absolute inset-0 opacity-[0.35] mix-blend-screen bg-[linear-gradient(120deg,rgba(236,1,68,0.12),rgba(203,1,182,0.08),rgba(245,199,106,0.06),transparent_70%)]" />
        <div className="absolute inset-0 opacity-[0.08] bg-[linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:120px_100%]" />
        <div className="absolute inset-0 opacity-[0.06] mix-blend-soft-light bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.7)_1px,transparent_0)] [background-size:4px_4px]" />
        <div className="absolute inset-0 bg-[radial-gradient(1200px_circle_at_50%_120%,rgba(0,0,0,0.8),transparent_60%)]" />
      </div>
    </div>
  );
}
