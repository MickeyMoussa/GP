"use client";

import clsx from "clsx";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  disabled?: boolean;
};

export default function SubmitButton({ children, disabled = false }: Props) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className={clsx(
        "h-12 w-full rounded-xl bg-gradient-to-r from-[#ec0144] to-[#cb01b6] text-sm font-semibold text-white shadow-lg shadow-black/30 transition hover:opacity-95 active:opacity-90",
        disabled && "opacity-60 cursor-not-allowed"
      )}
    >
      {children}
    </button>
  );
}
