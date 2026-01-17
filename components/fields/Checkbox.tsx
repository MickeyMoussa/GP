'use client';

import { useLanguage } from "@/hooks/useLanguage";
import clsx from "clsx";

type Props = {
  label: React.ReactNode;
  name?: string;
  required?: boolean;
};

export default function Checkbox({ label, name, required }: Props) {
  const { language } = useLanguage();
  const isArabic = language === 'ar';

  return (
    <label 
      className={clsx(
        "flex items-center gap-3 text-sm text-white/80 select-none cursor-pointer min-h-[44px] touch-manipulation",
        isArabic && "flex-row-reverse"
      )}
    >
      <input
        type="checkbox"
        name={name}
        required={required}
        className="h-5 w-5 min-w-[20px] accent-fuchsia-500 cursor-pointer rounded"
      />
      <span className={clsx(isArabic ? "text-right" : "text-left")}>{label}</span>
    </label>
  );
}
