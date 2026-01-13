'use client';

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import clsx from "clsx";

import MinimalNavBar from "@/components/MinimalNavBar";
import TextInput from "@/components/fields/TextInput";
import PhoneInput from "@/components/fields/PhoneInput";
import DateCard from "@/components/fields/DateCard";
import Checkbox from "@/components/fields/Checkbox";
import SubmitButton from "@/components/fields/SubmitButton";
import SuccessMessage from "@/components/fields/SuccessMessage";
import { useLanguage, useTranslation } from "@/hooks/useLanguage";

const BackgroundParticlesClient = dynamic(
  () => import("@/components/BackgroundParticlesClient"),
  { ssr: false }
);

type DateItem = { id: string; linesEn: string[]; linesAr: string[] };

const DATES: DateItem[] = [
  { id: "d1", linesEn: ["28 Jan 2026"], linesAr: ["٢٨ يناير ٢٠٢٦"] },
  { id: "d2", linesEn: ["29 Jan 2026"], linesAr: ["٢٩ يناير ٢٠٢٦"] },
  { id: "d3", linesEn: ["30 Jan 2026"], linesAr: ["٣٠ يناير ٢٠٢٦"] },
  { id: "d4", linesEn: ["31 Jan 2026"], linesAr: ["٣١ يناير ٢٠٢٦"] },
];

export default function EventRegistrationForm() {
  const { language } = useLanguage();
  const { t } = useTranslation();
  const isArabic = language === "ar";
  const [lowEffectMode, setLowEffectMode] = useState(false);

  const [selectedDates, setSelectedDates] = useState<string[]>([]);
  const [dateError, setDateError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setLowEffectMode(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const toggleDate = (id: string) => {
    setSelectedDates((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
    setDateError(null);
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (selectedDates.length === 0) {
      setDateError(isArabic ? "يرجى اختيار تاريخ واحد على الأقل." : "Please select at least one date.");
      return;
    }

    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries());

    console.log("FORM DATA:", data, "DATES:", selectedDates);

    e.currentTarget.reset();
    setSelectedDates([]);
    setSubmitted(true);
  };

  const typographyClass = isArabic ? "font-arabic" : "font-sinter";
  const formSurface = lowEffectMode
    ? "bg-gray-900/85 border border-white/12 shadow-[0_18px_70px_-45px_rgba(0,0,0,0.75)]"
    : "bg-gray-900/50 backdrop-blur-sm border border-primary-pink/20 shadow-[0_30px_120px_-60px_rgba(0,0,0,0.85)]";

  if (submitted) {
    return (
      <main
        className={`relative min-h-screen text-white bg-subtle-glow overflow-x-hidden ${typographyClass}`}
        dir={isArabic ? "rtl" : "ltr"}
      >
        <div className="fixed inset-0 bg-main-gradient z-0" />
        <MinimalNavBar />
        {!lowEffectMode && <BackgroundParticlesClient />}

        <div className="relative z-10 flex items-center justify-center px-4 py-24 sm:py-36">
          <div className="w-full max-w-3xl">
            <SuccessMessage
              title={isArabic ? "تم التسجيل بنجاح!" : "Registration completed!"}
              message={
                isArabic
                  ? "تم استلام تسجيلك للفعالية. ستصلك رسالة تأكيد عبر البريد الإلكتروني قريباً."
                  : "Your event registration has been received. You'll get a confirmation email soon."
              }
              onReset={() => setSubmitted(false)}
            />
          </div>
        </div>
      </main>
    );
  }

  return (
    <main
      className={`relative min-h-screen text-white bg-subtle-glow overflow-x-hidden ${typographyClass}`}
      dir={isArabic ? "rtl" : "ltr"}
    >
      <div className="fixed inset-0 bg-main-gradient z-0" />
      <MinimalNavBar />
      {!lowEffectMode && <BackgroundParticlesClient />}

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="mx-auto max-w-2xl space-y-8">
          {/* Header */}
          <header className="space-y-4 text-center">
            <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-wide">
              {isArabic ? "الفعالية" : "Event"}
            </span>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight">
              {isArabic ? "تسجيل الفعالية" : "Event Registration"}
            </h1>
            <p className="text-base sm:text-lg text-white/70 max-w-xl mx-auto">
              {isArabic
                ? "سجّل حضورك في الفعالية"
                : "Register your attendance at the event"}
            </p>
          </header>

          {/* Form */}
          <form onSubmit={onSubmit}>
            <div
              className={`relative ${formSurface} rounded-2xl sm:rounded-3xl overflow-hidden hover:border-primary-pink/40 transition-all duration-300`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4 px-6 sm:px-8 py-6 border-b border-white/10">
                <div>
                  <p className="text-sm text-white/60">
                    {isArabic ? "التسجيل" : "Registration"}
                  </p>
                  <p className="text-2xl font-semibold mt-1">
                    {isArabic ? "معلوماتك الشخصية" : "Your Personal Information"}
                  </p>
                </div>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide">
                  {isArabic ? "مطلوب" : "Required"}
                </span>
              </div>

              <div className="p-5 sm:p-6 md:p-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <TextInput
                    label={isArabic ? "الاسم الأول" : "First name"}
                    name="firstName"
                    required
                  />
                  <TextInput
                    label={isArabic ? "اسم العائلة" : "Last name"}
                    name="lastName"
                    required
                  />
                </div>

                <TextInput
                  label={isArabic ? "البريد الإلكتروني" : "Email"}
                  type="email"
                  name="email"
                  required
                />
                <PhoneInput required />

                <section>
                  <div
                    className={clsx(
                      
                    )}
                  >
                    <label className="block text-sm text-white/80 mb-3">
                      {isArabic ? "أي التواريخ ستحضر؟" : "Which date(s) will you attend?"}
                    </label>

                    <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {DATES.map((d) => (
                        <DateCard
                          key={d.id}
                          id={d.id}
                          lines={isArabic ? d.linesAr : d.linesEn}
                          selected={selectedDates.includes(d.id)}
                          onToggle={toggleDate}
                        />
                      ))}
                    </div>
                  </div>

                  {dateError && (
                    <div className="input-error-text mt-1">
                      {dateError}
                    </div>
                  )}
                </section>

                <div className="input-underline">
                  <textarea
                    rows={2}
                    className={`w-full bg-transparent outline-none py-2 placeholder-white/40 resize-y ${isArabic ? "text-right" : "text-left"}`}
                    name="notes"
                    placeholder={
                      isArabic
                        ? "هل لديك أي احتياجات خاصة أو متطلبات؟ (اختياري)"
                        : "Do you have any accessibility needs or special requirements? (optional)"
                    }
                  />
                </div>
              </div>

              <div className="px-5 sm:px-6 md:px-8 py-5 sm:py-6 border-t border-white/10 space-y-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="w-full sm:w-56 order-2 sm:order-1">
                    <SubmitButton>
                      {isArabic ? "تسجيل" : "Register"}
                    </SubmitButton>
                  </div>

                  <div className="space-y-2 order-1 sm:order-2 sm:text-right">
                    <Checkbox
                      required
                      label={
                        isArabic
                          ? "أوافق على شروط وأحكام الفعالية / سياسة الخصوصية."
                          : "I agree to the event's terms & conditions / privacy policy."
                      }
                    />
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
