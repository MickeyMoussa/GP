'use client';

import { useState } from "react";
import clsx from "clsx";

type Props = {
  label: string;
  name?: string;
  type?: string;   // ← يقبل أي نوع: text, email, tel, number, password ...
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
    isEmail && touched && value.trim() !== "" &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const hasError = emptyError || emailError;

  return (
    <div className={clsx("input-underline", hasError && "input-underline--error", className)}>
      <input
        name={name}
        type={type}
        placeholder={label}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onBlur={() => setTouched(true)}
        required={required}
        aria-invalid={hasError}
        className="w-full bg-transparent outline-none py-2 placeholder-white/40 text-left"
      />
      {emptyError && <div className="input-error-text">This field is required.</div>}
      {emailError && <div className="input-error-text">Invalid email format.</div>}
    </div>
  );
}


