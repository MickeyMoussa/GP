'use client';

import clsx from "clsx";
import { useRef } from "react";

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
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const minHeight = Math.max(92, rows * 32);

  const autosize = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.max(el.scrollHeight, minHeight)}px`;
  };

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
          ref={textareaRef}
          name={name}
          rows={rows}
          placeholder={placeholder}
          required={required}
          onInput={autosize}
          onFocus={autosize}
          className="w-full bg-transparent text-white placeholder:text-gray-500 focus:outline-none focus:ring-0 px-1 pb-3 pt-1 border-b border-white/15 resize-none overflow-hidden transition-colors group-focus-within:border-transparent"
          style={{ minHeight, height: minHeight }}
        />
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#ec0144] via-[#cb01b6] to-[#ec0144] transition-transform duration-300 group-focus-within:scale-x-100" />
      </div>
    </div>
  );
}
