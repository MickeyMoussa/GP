"use client";

import clsx from "clsx";
import { Info } from "lucide-react";
import { useEffect, useState } from "react";

export type Track = {
  id: string;
  icon: string;
  name: string;
};

type Props = {
  hackathons: Track[];
  selected: string | null;
  onSelect: (id: string) => void;
  error?: string | null;
  title?: string;
};

const TRACK_COPY: Record<
  string,
  { tagline: string; expected: string; description: string }
> = {
  gamification: {
    tagline: "Turn everyday journeys into engaging, game-like experiences.",
    expected: "Show a gamified concept or simple prototype and the value it drives (engagement, motivation, or learning).",
    description: "Use game elements like points, levels, or rewards to solve real problems in education, health, business, finance, or entertainment.",
  },
  marketing: {
    tagline: "Reach players and build sustainable revenue for your game.",
    expected: "Outline monetization, target audience, and a concise go-to-market plan that grows revenue.",
    description: "Pick monetization models, define audience, and outline promotion/community plans so the game acquires, retains, and converts players.",
  },
  ai: {
    tagline: "Use AI or data to personalize, automate, or analyze gameplay.",
    expected: "Share a concept/prototype with what data you use and how AI improves gameplay or player engagement.",
    description: "Leverage AI for personalization, smart NPCs, adaptive difficulty, automation, or behavioral insights that keep players engaged.",
  },
};

export default function HackathonPicker({
  hackathons,
  selected,
  onSelect,
  error,
  title = "Choose the hackathon",
}: Props) {
  const [modalTrackId, setModalTrackId] = useState<string | null>(null);
  useEffect(() => {
    if (!modalTrackId || typeof document === "undefined") return;
    const html = document.documentElement;
    const body = document.body;
    const previousHtmlOverflow = html.style.overflow;
    const previousBodyOverflow = body.style.overflow;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";

    return () => {
      html.style.overflow = previousHtmlOverflow;
      body.style.overflow = previousBodyOverflow;
    };
  }, [modalTrackId]);

  const activeTrack = modalTrackId ? hackathons.find((h) => h.id === modalTrackId) : null;
  const activeCopy = modalTrackId ? TRACK_COPY[modalTrackId] : null;

  return (
    <section className="space-y-3">
      <p className="text-sm text-white/80">{title}</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" role="radiogroup">
        {hackathons.map((h) => {
          const isSelected = selected === h.id;
          const copy = TRACK_COPY[h.id];
          const handleSelect = () => onSelect(h.id);
          return (
            <div key={h.id} className="relative">
              <button
                type="button"
                onClick={handleSelect}
                onTouchStart={handleSelect}
                className={clsx(
                  "w-full min-h-[92px] rounded-2xl border border-white/10 bg-white/5 p-5 text-left transition hover:border-white/30 hover:bg-white/10",
                  "focus:outline-none focus:ring-2 focus:ring-offset-0 focus:ring-[#ec0144]/60",
                  copy && "pr-14",
                  isSelected &&
                    "border-[#ec0144] bg-[#1c1825] shadow-[0_20px_70px_-40px_rgba(0,0,0,0.8)]"
                )}
                aria-pressed={isSelected}
                role="radio"
                aria-checked={isSelected}
                style={{ touchAction: "manipulation" }}
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sm font-semibold">
                    {h.icon || h.name[0]}
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="font-semibold text-white leading-snug min-h-[4.1rem]">
                      {h.name}
                    </p>
                  </div>
                </div>
              </button>

              {copy && (
                <button
                  type="button"
                  onClick={() => setModalTrackId(h.id)}
                  aria-label={`More info about ${h.name}`}
                  aria-expanded={modalTrackId === h.id}
                  className="absolute right-3 top-3 rounded-full border border-white/20 bg-white/10 p-1.5 text-white transition hover:border-white/40 hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-[#ec0144]/60"
                >
                  <Info className="h-4 w-4" />
                </button>
              )}
            </div>
          );
        })}
      </div>

      {error && <div className="text-sm text-rose-300">{error}</div>}

      {activeTrack && activeCopy && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-8">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setModalTrackId(null)}
          />
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#0f0f12] p-6 sm:p-7 shadow-2xl shadow-black/60"
            role="dialog"
            aria-modal="true"
            aria-label={activeTrack.name}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-wide text-white/60">Track overview</p>
                <h3 className="mt-1 text-2xl font-bold text-white leading-tight">{activeTrack.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setModalTrackId(null)}
                className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm font-semibold text-white hover:border-white/40 hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-[#ec0144]/60"
                aria-label="Close"
              >
                Close
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm text-white/75">
              <p className="text-white/90">{activeCopy.description}</p>
              <div className="space-y-1.5">
                <p className="text-sm font-semibold text-white">Expected output</p>
                <p>{activeCopy.expected}</p>
              </div>
              <p className="text-xs text-white/50">
                Note: All participants share their project ideas with judges on the final day as part of the showcase.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
