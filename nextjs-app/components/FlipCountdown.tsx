"use client";
import React, { CSSProperties, useEffect, useMemo, useRef, useState } from "react";

type Lang = "ar" | "en";
type Size = "sm" | "md" | "lg";

export default function FlipCountdown({
  target = new Date("2026-01-28T00:00:00+03:00"),
  labels = {
    ar: { days: "يوم", hours: "ساعه", minutes: "دقيقة" },
    en: { days: "Day", hours: "Hour", minutes: "Minute" },
  },
  lang = "ar",
  size = "md",
  accent = { from: "#EC0144", to: "#CB01B6" }, // ← your colors
  className,
  rtl,
}: {
  target?: Date;
  labels?: { ar: { days: string; hours: string; minutes: string }; en: { days: string; hours: string; minutes: string } };
  lang?: Lang;
  size?: Size;
  accent?: { from: string; to: string };
  className?: string;
  rtl?: boolean;
}) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const remaining = useMemo(() => {
    if (!now) return { days: 0, hours: 0, minutes: 0 };
    const diffMs = Math.max(0, target.getTime() - now);
    const totalMinutes = Math.floor(diffMs / 60000);
    const days = Math.floor(totalMinutes / (60 * 24));
    const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
    const minutes = totalMinutes % 60;
    return { days, hours, minutes };
  }, [now, target]);

  const dDigits = useMemo(() => toDigits(remaining.days), [remaining.days]);
  const hDigits = useMemo(() => toDigits(remaining.hours, 2), [remaining.hours]);
  const mDigits = useMemo(() => toDigits(remaining.minutes, 2), [remaining.minutes]);

  if (now === null) return null;

  const currentLabels = labels[lang];
  const direction = rtl !== undefined ? rtl : lang === "ar";

  const styleVars: CSSProperties = {
    // expose gradient as CSS vars
    ["--gp-a" as any]: accent.from,
    ["--gp-b" as any]: accent.to,
  };

  return (
    <section
      className={`flip-wrapper ${className ?? ""}`}
      data-size={size}
      dir={direction ? "rtl" : "ltr"}
      style={styleVars}
    >
      {/* keeps order DAYS → HOURS → MINUTES even in Arabic */}
      <div className="row" dir="ltr">
        <DigitsBlock label={currentLabels.days} digits={dDigits} />
        <Colon />
        <DigitsBlock label={currentLabels.hours} digits={hDigits} />
        <Colon />
        <DigitsBlock label={currentLabels.minutes} digits={mDigits} />
      </div>

      <style jsx>{`
        .flip-wrapper {
          /* ————— Container: never take full page width ————— */
          width: 100%;
          max-width: min(1200px, 100vw - 32px); /* fits on small screens */
          margin-inline: auto;
          padding: 12px 0;
          color: #fff;

          /* default to md size; overridden by [data-size] below */
          --card-w: clamp(80px, 9.5vw, 120px);
          --card-h: calc(var(--card-w) * 1.22);
          --gap: clamp(10px, 2vw, 22px);
          --radius: 22px;
        }

        /* compact */
        .flip-wrapper[data-size="sm"] {
          --card-w: clamp(70px, 8vw, 100px);
          --card-h: calc(var(--card-w) * 1.18);
          --gap: clamp(8px, 1.6vw, 18px);
          --radius: 18px;
        }

        /* large */
        .flip-wrapper[data-size="lg"] {
          --card-w: clamp(100px, 11vw, 150px);
          --card-h: calc(var(--card-w) * 1.25);
          --gap: clamp(12px, 2.4vw, 26px);
          --radius: 24px;
        }

        .row {
          direction: ltr;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--gap);
          user-select: none;
          font-variant-numeric: tabular-nums;
          overflow: visible; /* ensure shadows/scanlines not clipped */
        }
      `}</style>
    </section>
  );
}

function DigitsBlock({ label, digits }: { label: string; digits: string[] }) {
  return (
    <div className="block">
      <div className="digits">
        {digits.map((d, i) => (
          <FlipCard key={`${i}-${d}`} value={d} />
        ))}
      </div>
      <div className="label">{label}</div>

      <style jsx>{`
        .block { text-align: center; }
        .digits { display: flex; gap: clamp(6px, 1vw, 12px); }
        .label { margin-top: 10px; font-size: clamp(12px, 1.6vw, 22px); opacity: 0.9; }
      `}</style>
    </div>
  );
}

function Colon() {
  return (
    <div className="colon" aria-hidden>
      <span>:</span>
      <style jsx>{`
        .colon {
          font-size: clamp(36px, 7.5vw, 100px);
          line-height: 1;
          opacity: 0.9;
          padding: 0 2px;
        }
        .colon span { display: inline-block; transform: translateY(-10%); }
      `}</style>
    </div>
  );
}

function FlipCard({ value }: { value: string }) {
  const [prev, setPrev] = useState(value);
  const [flipping, setFlipping] = useState(false);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) { first.current = false; setPrev(value); return; }
    if (value !== prev) {
      setFlipping(true);
      const t = setTimeout(() => { setPrev(value); setFlipping(false); }, 600);
      return () => clearTimeout(t);
    }
  }, [value, prev]);

  return (
    <div className={`card ${flipping ? "flip" : ""}`} aria-label={`digit ${value}`}>
      <div className="face front" data-text={prev}>{prev}</div>
      <div className="face back" data-text={value}>{value}</div>

      <style jsx>{`
        .card {
          position: relative;
          width: var(--card-w);
          height: var(--card-h);
          perspective: 1000px;
          filter: drop-shadow(0 10px 24px rgba(0,0,0,.55));
        }

        /* gradient border + softer glow using your colors */
        .card::before {
          content: "";
          position: absolute; inset: 0;
          border-radius: var(--radius);
          padding: 2px;
          background:
            linear-gradient(135deg, var(--gp-a), #ff2e72 30%, #d21fd0 65%, var(--gp-b));
          -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
          -webkit-mask-composite: xor;
                  mask-composite: exclude;
          opacity: .32;
          pointer-events: none;
          filter: drop-shadow(0 0 12px rgba(236,1,68,.22))
                  drop-shadow(0 0 10px rgba(203,1,182,.20));
        }

        /* scanlines */
        .card::after {
          content: "";
          position: absolute; inset: 0;
          border-radius: var(--radius);
          background: repeating-linear-gradient(to bottom,
            rgba(255,255,255,.03) 0 2px, transparent 2px 4px);
          pointer-events: none;
          mix-blend-mode: overlay;
          opacity: .35;
        }

        .face {
          position: absolute; inset: 0;
          display: grid; place-items: center;
          background: #0e0f12;
          border-radius: var(--radius);
          box-shadow: inset 0 -6px 0 rgba(255,255,255,.04);
          overflow: hidden;
          backface-visibility: hidden;

          /* scale text based on card height (prevents overflow) */
          font-size: calc(var(--card-h) * 0.66);
          font-weight: 900;

          /* gradient FILL on digits (smooth) */
          color: transparent;
          background: linear-gradient(180deg, var(--gp-a) 0%, #ff2e72 35%, #d21fd0 70%, var(--gp-b) 100%);
          -webkit-background-clip: text;
                  background-clip: text;
        }

        /* subtle chromatic glow layers for the glitch vibe */
        .face::before, .face::after {
          content: attr(data-text);
          position: absolute; inset: 0;
          display: grid; place-items: center;
          font: inherit; color: transparent;
          background: inherit;
          -webkit-background-clip: text;
                  background-clip: text;
          pointer-events: none;
          opacity: .45;
        }
        .face::before { transform: translateX(1px);  filter: drop-shadow(0 0 6px rgba(236,1,68,.35));  animation: chroma 3.6s steps(28) infinite; }
        .face::after  { transform: translateX(-1px); filter: drop-shadow(0 0 6px rgba(203,1,182,.35)); animation: chroma 3.9s steps(30) infinite reverse; }

        .front { transform: rotateX(0deg); }
        .back  { transform: rotateX(-180deg); }

        .card.flip .front { animation: flipFront .6s forwards ease-in; }
        .card.flip .back  { animation: flipBack  .6s forwards ease-out; }

        @keyframes flipFront { from { transform: rotateX(0); } to { transform: rotateX(180deg); } }
        @keyframes flipBack  { from { transform: rotateX(-180deg); } to { transform: rotateX(0); } }

        @keyframes chroma {
          0%, 28%, 32%, 60%, 64%, 100% { transform: translate(0,0); }
          29%, 31% { transform: translate(1.2px, -0.9px) skewX(.3deg); }
          61%, 63% { transform: translate(-1.2px, 0.9px) skewX(-.3deg); }
        }
      `}</style>
    </div>
  );
}

function toDigits(n: number, minLen = 2) {
  const str = String(n);
  const pad = Math.max(minLen - str.length, 0);
  return `${"0".repeat(pad)}${str}`.split("");
}
