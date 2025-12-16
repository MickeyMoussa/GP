'use client';

import { useState } from "react";
import clsx from "clsx";

type Props = {
  label: string;
  name?: string;
  type?: string; // text, email, tel, etc.
  required?: boolean;
  className?: string;
};

export default function TextInput({
  label,
  name,
  type = "text",
  required = false,
  className,
}: Props) {
  const [value, setValue] = useState("");
  const [touched, setTouched] = useState(false);

  const isEmail = type === "email";
  const emptyError = required && touched && value.trim() === "";
  const emailError =
    isEmail &&
    touched &&
    value.trim() !== "" &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const hasError = emptyError || emailError;

  return (
    <div className={clsx("group space-y-2", className)}>
      <label className="block text-sm sm:text-base text-white/80">
        {label}
        {required && <span className="text-[#ec0144] ml-1">*</span>}
      </label>
      <div className="relative">
        <input
          name={name}
          type={type}
          placeholder=""
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onBlur={() => setTouched(true)}
          required={required}
          aria-invalid={hasError}
          className={clsx(
            "w-full bg-transparent text-white placeholder:text-gray-500 focus:outline-none focus:ring-0 px-1 pb-3 pt-1 border-b transition-colors",
            hasError
              ? "border-rose-400/80"
              : "border-white/15 group-focus-within:border-transparent"
          )}
        />
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#ec0144] via-[#cb01b6] to-[#ec0144] transition-transform duration-300 group-focus-within:scale-x-100" />
      </div>
      {emptyError && <div className="mt-1 text-sm text-red-400">This field is required.</div>}
      {emailError && <div className="mt-1 text-sm text-red-400">Invalid email format.</div>}
    </div>
  );
}
