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
      className={clsx(
        "w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left transition hover:border-white/30 hover:bg-white/10",
        "focus:outline-none focus:ring-2 focus:ring-offset-0 focus:ring-[#ec0144]/60",
        selected &&
          "border-[#ec0144] bg-gradient-to-r from-[#ec0144]/20 via-[#cb01b6]/10 to-[#03e0de]/10 shadow-[0_20px_70px_-40px_rgba(0,0,0,0.8)]"
      )}
      aria-pressed={!!selected}
    >
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-sm font-semibold">
          {icon || name[0]}
        </div>
        <div className="flex-1">
          <span className="block text-sm font-semibold text-white leading-tight">{name}</span>
        </div>
        {selected && (
          <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-white">
            Selected
          </span>
        )}
      </div>
    </button>
  );
}
