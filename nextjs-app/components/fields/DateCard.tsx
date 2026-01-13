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
      className={clsx(
        "group relative flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all duration-300 cursor-pointer overflow-hidden min-h-[100px]",
        selected 
          ? "border-primary-pink bg-gradient-to-br from-primary-pink/20 to-secondary-purple/10 shadow-lg shadow-primary-pink/20" 
          : "border-white/15 bg-white/5 hover:border-primary-pink/50 hover:bg-white/10"
      )}
      aria-pressed={!!selected}
    >
      {/* Background glow effect */}
      <div className={clsx(
        "absolute inset-0 opacity-0 transition-opacity duration-300",
        selected && "opacity-100"
      )}>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-24 bg-primary-pink/20 rounded-full blur-2xl" />
      </div>

      {/* Checkbox indicator - top right corner */}
      <div className={clsx(
        "absolute top-2 right-2 flex items-center justify-center w-5 h-5 rounded-full border-2 transition-all duration-300",
        selected 
          ? "border-primary-pink bg-primary-pink scale-100" 
          : "border-white/30 bg-transparent scale-90 group-hover:scale-100 group-hover:border-white/50"
      )}>
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 24 24" 
          fill="currentColor" 
          className={clsx(
            "w-3 h-3 text-white transition-all duration-300",
            selected ? "opacity-100 scale-100" : "opacity-0 scale-50"
          )}
        >
          <path 
            fillRule="evenodd" 
            d="M19.916 4.626a.75.75 0 01.208 1.04l-9 13.5a.75.75 0 01-1.154.114l-6-6a.75.75 0 011.06-1.06l5.353 5.353 8.493-12.739a.75.75 0 011.04-.208z" 
            clipRule="evenodd" 
          />
        </svg>
      </div>

      {/* Calendar icon */}
      <div className={clsx(
        "mb-2 transition-transform duration-300",
        selected ? "scale-110" : "group-hover:scale-105"
      )}>
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 24 24" 
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className={clsx(
            "w-6 h-6 transition-colors duration-300",
            selected ? "text-primary-pink" : "text-white/50 group-hover:text-white/70"
          )}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
        </svg>
      </div>

      {/* Date text */}
      <div className="relative z-10 text-center">
        <div className={clsx(
          "text-sm font-bold transition-colors duration-300",
          selected ? "text-white" : "text-white/80 group-hover:text-white"
        )}>
          {lines[0]}
        </div>
        <div className={clsx(
          "text-xs mt-1 transition-colors duration-300",
          selected ? "text-white/70" : "text-white/50 group-hover:text-white/60"
        )}>
          {lines[1]}
        </div>
      </div>

      {/* Bottom accent line */}
      <div className={clsx(
        "absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-gradient-to-r from-transparent via-primary-pink to-transparent transition-all duration-300",
        selected ? "w-3/4 opacity-100" : "w-0 opacity-0 group-hover:w-1/2 group-hover:opacity-50"
      )} />
    </button>
  );
}
