'use client';

import clsx from "clsx";

type Props = {
  label?: string;
  name?: string;
  rows?: number;
  placeholder?: string;
  required?: boolean;
  className?: string;
};

export default function NotesInput({
  label,
  name = "notes",
  rows = 1,
  placeholder,
  required = false,
  className,
}: Props) {
  const minHeight = Math.max(80, rows * 30);

  return (
    <div className={clsx("group space-y-2", className)}>
      {label && (
        <label className="block text-sm sm:text-base text-white/80">
          {label}
          {required && <span className="text-[#ec0144] ml-1">*</span>}
        </label>
      )}

      <div className="relative">
        <textarea
          name={name}
          rows={rows}
          placeholder={placeholder}
          required={required}
          className="w-full bg-transparent text-white placeholder:text-gray-500 focus:outline-none focus:ring-0 px-1 pb-3 pt-1 border-b border-white/15 resize-y transition-colors group-focus-within:border-transparent"
          style={{ minHeight }}
        />
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#ec0144] via-[#cb01b6] to-[#ec0144] transition-transform duration-300 group-focus-within:scale-x-100" />
      </div>
    </div>
  );
}
