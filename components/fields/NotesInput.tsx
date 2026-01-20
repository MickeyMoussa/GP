'use client';

import clsx from "clsx";
import { useCallback, useEffect, useRef } from "react";
import { useLanguage } from "@/hooks/useLanguage";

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
  const resizeFrame = useRef<number | null>(null);
  const { language } = useLanguage();
  const isArabic = language === 'ar';
  const minHeight = Math.max(92, rows * 32);

  const autosize = useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;
    if (resizeFrame.current) {
      cancelAnimationFrame(resizeFrame.current);
    }
    resizeFrame.current = requestAnimationFrame(() => {
      el.style.height = "auto";
      el.style.height = `${Math.max(el.scrollHeight, minHeight)}px`;
    });
  }, [minHeight]);

  useEffect(() => {
    autosize();
    return () => {
      if (resizeFrame.current) {
        cancelAnimationFrame(resizeFrame.current);
      }
    };
  }, [autosize]);

  return (
    <div className={clsx("group space-y-2", className)}>
      {label && (
        <label className={clsx(
          "block text-sm sm:text-base text-white/80",
          isArabic ? "text-right" : "text-left"
        )}>
          {label}
          {required && <span className="text-[#ec0144] mx-1">*</span>}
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
          dir={isArabic ? "rtl" : "ltr"}
          className={clsx(
            "w-full bg-transparent text-white text-base placeholder:text-gray-500 focus:outline-none focus:ring-0 px-1 pb-3 pt-2 border-b border-white/15 resize-none overflow-hidden transition-colors group-focus-within:border-transparent",
            isArabic ? "text-right" : "text-left"
          )}
          style={{ minHeight, height: minHeight }}
        />
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#ec0144] via-[#cb01b6] to-[#ec0144] transition-transform duration-300 group-focus-within:scale-x-100" />
      </div>
    </div>
  );
}
