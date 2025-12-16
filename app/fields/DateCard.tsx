'use client';

import clsx from "clsx";

type Props = {
  id: string;
  lines: string[];    // [date, time]
  selected?: boolean;
  onToggle?: (id: string) => void;
};

export default function DateCard({ id, lines, selected, onToggle }: Props) {
  return (
    <button
      type="button"
      onClick={() => onToggle?.(id)}
      className={clsx("date-card", selected && "date-card--selected")}
      aria-pressed={!!selected}
    >
      <div>
        <div className="date-card-line1">{lines[0]}</div>
        <div className="date-card-line2">{lines[1]}</div>
      </div>
    </button>
  );
}

