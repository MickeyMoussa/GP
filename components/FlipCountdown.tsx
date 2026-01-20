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
  size = "sm",
  accent = { from: "#EC0144", to: "#CB01B6" },
  className,
  rtl,
  autoFit = true,
}: {
  target?: Date;
  labels?: {
    ar: { days: string; hours: string; minutes: string };
    en: { days: string; hours: string; minutes: string };
  };
  lang?: Lang;
  size?: Size;
  accent?: { from: string; to: string };
  className?: string;
  rtl?: boolean;
  autoFit?: boolean;
}) {
  const [now, setNow] = useState<number | null>(null);

  // auto-fit state
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const rowRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);
  const [rowH, setRowH] = useState(0);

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

  // Auto-fit: measure natural width/height and scale the whole row to fit.
  useEffect(() => {
    if (!autoFit) return;

    const recalc = () => {
      const wrap = wrapperRef.current;
      const row = rowRef.current;
      if (!wrap || !row) return;

      // natural sizes (unaffected by CSS transforms)
      const availW = wrap.clientWidth;
      const naturalW = row.scrollWidth;
      const naturalH = row.offsetHeight;

      const s = Math.min(1, availW / Math.max(1, naturalW));
      setScale(Number.isFinite(s) && s > 0 ? s : 1);
      setRowH(naturalH);
    };

    const ro = new ResizeObserver(recalc);
    if (wrapperRef.current) ro.observe(wrapperRef.current);
    if (rowRef.current) ro.observe(rowRef.current);
    window.addEventListener("resize", recalc);
    window.addEventListener("orientationchange", recalc);

    // Safari/iOS: recalc after webfonts load
    if ("fonts" in document) {
      document.fonts.ready.then(recalc);
    }

    recalc();

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", recalc);
      window.removeEventListener("orientationchange", recalc);
    };
  }, [autoFit, size, lang]);

  if (now === null) return null;

  const currentLabels = labels[lang];
  const direction = rtl !== undefined ? rtl : lang === "ar";

  const styleVars: CSSProperties & { "--gp-a": string; "--gp-b": string } = {
    "--gp-a": accent.from,
    "--gp-b": accent.to,
    // reserve correct height so nothing clips when scaled
    height: autoFit ? rowH * scale : undefined,
  };

  return (
    <section
      ref={wrapperRef}
      className={`flip-wrapper ${className ?? ""}`}
      data-size={size}
      dir={direction ? "rtl" : "ltr"}
      style={styleVars}
    >
      {/* scaler centers the row; transform scales to fit small screens */}
      <div
        className="scaler"
        style={{
          transform: `scale(${scale})`,
          transformOrigin: "top center",
        }}
      >
        {/* Force LTR order so DAYS stays on the LEFT even in Arabic */}
        <div className="row" ref={rowRef} dir="ltr">
          <DigitsBlock label={currentLabels.days} digits={dDigits} />
          <Colon />
          <DigitsBlock label={currentLabels.hours} digits={hDigits} />
          <Colon />
          <DigitsBlock label={currentLabels.minutes} digits={mDigits} />
        </div>
      </div>

      <style jsx>{`
        .flip-wrapper {
          width: 100%;
          max-width: min(1100px, 100vw - 24px);
          margin-inline: auto;
          color: #fff;
          padding: 6px 0;
          overflow: visible;

          /* base size (will be scaled down if needed) */
          --card-w: clamp(80px, 9.5vw, 120px);
          --card-h: calc(var(--card-w) * 1.22);
          --gap: clamp(10px, 2vw, 22px);
          --radius: 22px;
        }
        .flip-wrapper[data-size="sm"] {
          --card-w: clamp(70px, 8vw, 100px);
          --card-h: calc(var(--card-w) * 1.18);
          --gap: clamp(8px, 1.6vw, 18px);
          --radius: 18px;
        }
        .flip-wrapper[data-size="lg"] {
          --card-w: clamp(100px, 11vw, 150px);
          --card-h: calc(var(--card-w) * 1.25);
          --gap: clamp(12px, 2.4vw, 26px);
          --radius: 24px;
        }

        /* ✅ Center perfectly on iPhone */
        .scaler {
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: flex-start;
        }

        .row {
          direction: ltr;
          display: inline-flex; /* natural width for measurement */
          align-items: center;
          gap: var(--gap);
          white-space: nowrap;
          font-variant-numeric: tabular-nums;
          user-select: none;
          margin: 0 auto; /* extra safety for centering */
        }
      `}</style>
    </section>
  );
}

/* ------------------------- sub-components ------------------------- */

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
        .block {
          text-align: center;
        }
        .digits {
          display: flex;
          gap: clamp(6px, 1vw, 12px);
        }
        .label {
          margin-top: 10px;
          font-size: clamp(12px, 1.6vw, 22px);
          opacity: 0.9;
        }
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
        .colon span {
          display: inline-block;
          transform: translateY(-10%);
        }
      `}</style>
    </div>
  );
}

function FlipCard({ value }: { value: string }) {
  const [prev, setPrev] = useState(value);
  const [flipping, setFlipping] = useState(false);

  useEffect(() => {
    if (value === prev) return;
    let timer: ReturnType<typeof setTimeout> | null = null;
    const frame = requestAnimationFrame(() => {
      setFlipping(true);
      timer = setTimeout(() => {
        setPrev(value);
        setFlipping(false);
      }, 600);
    });
    return () => {
      cancelAnimationFrame(frame);
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, [value, prev]);

  return (
    <div className={`card ${flipping ? "flip" : ""}`} aria-label={`digit ${value}`}>
      <div className="face front" data-text={prev}>
        {prev}
      </div>
      <div className="face back" data-text={value}>
        {value}
      </div>

      <style jsx>{`
        .card {
          position: relative;
          width: var(--card-w);
          height: var(--card-h);
          perspective: 1000px;
          filter: drop-shadow(0 10px 24px rgba(0, 0, 0, 0.55));
        }

        /* gradient border + glow */
        .card::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: var(--radius);
          padding: 2px;
          background: linear-gradient(
            135deg,
            var(--gp-a),
            #ff2e72 30%,
            #d21fd0 65%,
            var(--gp-b)
          );
          -webkit-mask: linear-gradient(#000 0 0) content-box,
            linear-gradient(#000 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          opacity: 0.32;
          pointer-events: none;
          filter: drop-shadow(0 0 12px rgba(236, 1, 68, 0.22))
            drop-shadow(0 0 10px rgba(203, 1, 182, 0.2));
        }

        /* subtle scanlines */
        .card::after {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: var(--radius);
          background: repeating-linear-gradient(
            to bottom,
            rgba(255, 255, 255, 0.03) 0 2px,
            transparent 2px 4px
          );
          pointer-events: none;
          mix-blend-mode: overlay;
          opacity: 0.35;
        }

        .face {
          position: absolute;
          inset: 0;
          display: grid;
          place-items: center;
          background: #0e0f12;
          border-radius: var(--radius);
          box-shadow: inset 0 -6px 0 rgba(255, 255, 255, 0.04);
          overflow: hidden;
          backface-visibility: hidden;

          /* text scale ties to card height */
          font-size: calc(var(--card-h) * 0.66);
          font-weight: 900;

          /* gradient text fill */
          color: transparent;
          background: linear-gradient(
            180deg,
            var(--gp-a) 0%,
            #ff2e72 35%,
            #d21fd0 70%,
            var(--gp-b) 100%
          );
          -webkit-background-clip: text;
          background-clip: text;
        }

        /* chromatic "glitch" glow */
        .face::before,
        .face::after {
          content: attr(data-text);
          position: absolute;
          inset: 0;
          display: grid;
          place-items: center;
          font: inherit;
          color: transparent;
          background: inherit;
          -webkit-background-clip: text;
          background-clip: text;
          pointer-events: none;
          opacity: 0.45;
        }
        .face::before {
          transform: translateX(1px);
          filter: drop-shadow(0 0 6px rgba(236, 1, 68, 0.35));
          animation: chroma 3.6s steps(28) infinite;
        }
        .face::after {
          transform: translateX(-1px);
          filter: drop-shadow(0 0 6px rgba(203, 1, 182, 0.35));
          animation: chroma 3.9s steps(30) infinite reverse;
        }

        .front {
          transform: rotateX(0deg);
        }
        .back {
          transform: rotateX(-180deg);
        }

        .card.flip .front {
          animation: flipFront 0.6s forwards ease-in;
        }
        .card.flip .back {
          animation: flipBack 0.6s forwards ease-out;
        }

        @keyframes flipFront {
          from {
            transform: rotateX(0);
          }
          to {
            transform: rotateX(180deg);
          }
        }
        @keyframes flipBack {
          from {
            transform: rotateX(-180deg);
          }
          to {
            transform: rotateX(0);
          }
        }
        @keyframes chroma {
          0%,
          28%,
          32%,
          60%,
          64%,
          100% {
            transform: translate(0, 0);
          }
          29%,
          31% {
            transform: translate(1.2px, -0.9px) skewX(0.3deg);
          }
          61%,
          63% {
            transform: translate(-1.2px, 0.9px) skewX(-0.3deg);
          }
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
