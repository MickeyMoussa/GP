"use client";

import clsx from "clsx";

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

export default function HackathonPicker({
  hackathons,
  selected,
  onSelect,
  error,
  title = "Choose the hackathon",
}: Props) {
  return (
    <section className="space-y-4">
      <div className={clsx("input-underline", error && "input-underline--error")}>
        <p className="text-sm text-white/80 mb-4">{title}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {hackathons.map((h) => {
            const isSelected = selected === h.id;
            return (
              <button
                key={h.id}
                type="button"
                onClick={() => onSelect(h.id)}
                className={clsx(
                  "choice-card",
                  isSelected && "choice-card--selected"
                )}
                aria-pressed={isSelected}
              >
                <span className="choice-icon">{h.icon}</span>
                <span className="choice-title">{h.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {error && <div className="input-error-text">{error}</div>}
    </section>
  );
}

