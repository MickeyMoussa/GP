"use client";

import clsx from "clsx";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
};

export default function SubmitButton({
  children,
  disabled = false,
  type = "submit",
  onClick,
}: Props) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={clsx(
        "relative overflow-hidden h-14 w-full rounded-xl bg-gradient-to-r from-rose-500 to-fuchsia-500 text-sm font-semibold text-white mt-4",
        disabled && "opacity-60 cursor-not-allowed"
      )}
    >
      <span
        className="
          absolute top-0 -left-full
          w-1/2 h-full
          bg-gradient-to-r
          from-transparent via-white/70 to-transparent
          rotate-12
          animate-gameShine
          pointer-events-none
        "
      />

      <span className="relative z-10">{children}</span>
    </button>
  );
}
