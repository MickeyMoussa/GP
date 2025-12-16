'use client';

import clsx from "clsx";

type Props = {
  id: string;
  icon: string;    
  name: string;
  selected?: boolean;
  onSelect?: (id: string) => void; 
};

export default function WorkshopCard({ id, icon, name, selected, onSelect }: Props) {
  return (
    <button
      type="button"
      onClick={() => onSelect?.(id)}
      className={clsx("choice-card", selected && "choice-card--selected")}
      aria-pressed={!!selected}
    >
      <div>
        <span className="choice-icon">{icon}</span>
        <span className="choice-title">{name}</span>
      </div>
    </button>
  );
}
