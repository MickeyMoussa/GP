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
        "h-12 w-full rounded-xl bg-gradient-to-r from-fuchsia-500 to-rose-500 text-sm font-semibold text-white mt-4 shiny-btn",
        disabled && "opacity-60 cursor-not-allowed"
      )}
    >
      {children}
    </button>
  );
}


