"use client";

import clsx from "clsx";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  disabled?: boolean;
  className?: string;
};

export default function SubmitButton({ children, disabled = false, className }: Props) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className={clsx(
        "h-12 min-h-[48px] w-full rounded-xl bg-gradient-to-r from-[#ec0144] to-[#cb01b6] text-sm font-semibold text-white shadow-lg shadow-black/30 transition-all duration-200 touch-manipulation",
        disabled 
          ? "opacity-60 cursor-not-allowed" 
          : "hover:opacity-95 hover:shadow-xl hover:shadow-primary-pink/20 active:opacity-90 active:scale-[0.98]",
        className
      )}
    >
      {children}
    </button>
  );
}
