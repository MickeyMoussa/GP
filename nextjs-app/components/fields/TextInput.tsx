'use client';

import { useState, type InputHTMLAttributes } from "react";
import clsx from "clsx";
import { useLanguage, useTranslation } from "@/hooks/useLanguage";

type Props = {
  label: string;
  name?: string;
  type?: string; // text, email, tel, etc.
  required?: boolean;
  className?: string;
  pattern?: string;
  maxLength?: number;
  minLength?: number;
  inputMode?: InputHTMLAttributes<HTMLInputElement>["inputMode"];
  errorMessage?: string;
  showError?: (value: string) => boolean;
  validateOnChange?: boolean;
};

export default function TextInput({
  label,
  name,
  type = "text",
  required = false,
  className,
  pattern,
  maxLength,
  minLength,
  inputMode,
  errorMessage = "Invalid value.",
  showError,
  validateOnChange = false,
}: Props) {
  const [value, setValue] = useState("");
  const [touched, setTouched] = useState(false);
  const { language } = useLanguage();
  const { t } = useTranslation();
  const isArabic = language === 'ar';
  const forceLTR = type === "email" || type === "tel" || type === "url";
  const inputDir = forceLTR ? "ltr" : isArabic ? "rtl" : "ltr";
  const inputAlignClass = inputDir === "rtl" ? "text-right" : "text-left";

  const isEmail = type === "email";
  const emptyError = required && touched && value.trim() === "";
  const emailError =
    isEmail &&
    touched &&
    value.trim() !== "" &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const patternError =
    !!pattern &&
    touched &&
    value.trim() !== "" &&
    !(function validatePattern() {
      try {
        const regex = new RegExp(pattern);
        return regex.test(value);
      } catch {
        return true;
      }
    })();

  const customError = showError ? (touched && showError(value)) : false;
  const shouldShowPatternError = patternError && !showError;

  const hasError = emptyError || emailError || shouldShowPatternError || customError;

  return (
    <div className={clsx("group space-y-2", className)}>
      <label
        className={clsx(
          "block text-sm sm:text-base text-white/80",
          isArabic ? "text-right" : "text-left"
        )}
      >
        {label}
        {required && <span className="text-[#ec0144] mx-1">*</span>}
      </label>
      <div className="relative">
        <input
          name={name}
          type={type}
          placeholder=""
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            if (validateOnChange && !touched) {
              setTouched(true);
            }
          }}
          onBlur={() => setTouched(true)}
          required={required}
          aria-invalid={hasError}
          dir={inputDir}
          pattern={pattern}
          maxLength={maxLength}
          minLength={minLength}
          inputMode={inputMode}
          autoComplete={type === "email" ? "email" : type === "tel" ? "tel" : "off"}
          className={clsx(
            "w-full bg-transparent text-white text-base placeholder:text-gray-500 focus:outline-none focus:ring-0 px-1 pb-3 pt-2 border-b transition-colors min-h-[44px]",
            inputAlignClass,
            hasError
              ? "border-rose-400/80"
              : "border-white/15 group-focus-within:border-transparent"
          )}
        />
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#ec0144] via-[#cb01b6] to-[#ec0144] transition-transform duration-300 group-focus-within:scale-x-100" />
      </div>
      {emptyError && (
        <div className={clsx("mt-1 text-xs sm:text-sm text-red-400", isArabic ? "text-right" : "text-left")}>
          {isArabic ? "هذا الحقل مطلوب" : "This field is required."}
        </div>
      )}
      {emailError && (
        <div className={clsx("mt-1 text-xs sm:text-sm text-red-400", isArabic ? "text-right" : "text-left")}>
          {isArabic ? "صيغة البريد الإلكتروني غير صحيحة" : "Invalid email format."}
        </div>
      )}
      {shouldShowPatternError && (
        <div className={clsx("mt-1 text-xs sm:text-sm text-red-400", isArabic ? "text-right" : "text-left")}>
          {errorMessage}
        </div>
      )}
      {customError && (
        <div className={clsx("mt-1 text-xs sm:text-sm text-red-400", isArabic ? "text-right" : "text-left")}>
          {errorMessage}
        </div>
      )}
    </div>
  );
}
