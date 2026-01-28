"use client";

import { useCallback, useMemo, useState } from "react";
import clsx from "clsx";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { infoBackgroundStyle } from "@/components/InfoContent";
import TextInput from "@/components/fields/TextInput";
import SubmitButton from "@/components/fields/SubmitButton";
import { useLanguage } from "@/hooks/useLanguage";

const WORKSHOPS = [
  {
    value: "التحكيم وإدارة النزاعات في الرياضات الالكترونية",
    title: {
      ar: "التحكيم وإدارة النزاعات في الرياضات الالكترونية",
      en: "Arbitration & Dispute Management in Esports",
    },
    date: { ar: "٢٩ يناير الساعة ٥", en: "January 29 at 5 PM" },
    presenter: { ar: "ريان الشهري", en: "Rayan Al-Shehri" },
  },
  {
    value: "اساسيات التعليق في الرياضات الالكترونية",
    title: {
      ar: "اساسيات التعليق في الرياضات الالكترونية",
      en: "Esports Commentary Fundamentals",
    },
    date: { ar: "٣٠ يناير الساعة ٥", en: "January 30 at 5 PM" },
    presenter: { ar: "صالح القراوي", en: "Saleh Al-Qarawi" },
  },
  {
    value: "الصحة النفسية في الرياضات الالكترونية",
    title: {
      ar: "الصحة النفسية في الرياضات الالكترونية",
      en: "Mental Health in Esports",
    },
    date: { ar: "٣١ يناير الساعة ٥", en: "January 31 at 5 PM" },
    presenter: { ar: "رهف المطيري", en: "Rahaf Al-Mutairi" },
  },
];

export default function WorkshopRegistrationPage() {
  const { language } = useLanguage();
  const isArabic = language === "ar";
  const typographyClass = isArabic ? "font-arabic" : "font-sinter";

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [workshopError, setWorkshopError] = useState<string | null>(null);
  const [workshopSelection, setWorkshopSelection] = useState<string[]>([]);

  const copy = useMemo(
    () =>
      isArabic
        ? {
            title: "تسجيل ورش الرياضات الإلكترونية",
            subtitle: "سجّل بياناتك واختر الورشة المناسبة لك.",
            infoTitle: "المعلومات الأساسية",
            workshopTitle: "اختيار الورشة (اختر كل ما ينطبق)",
            workshopDetailsTitle: "تفاصيل الورش",
            workshopDetailsSubtitle: "المواعيد ومقدمو الورش",
            firstName: "الاسم الأول",
            lastName: "اسم العائلة",
            email: "البريد الإلكتروني",
            phone: "رقم الجوال",
            phoneError: "الرجاء إدخال رقم جوال صحيح.",
            scheduleLabel: "موعد الورشة:",
            presenterLabel: "مقدم الورشة:",
            workshopError: "الرجاء اختيار ورشة واحدة على الأقل.",
            workshopPlaceholder: "اختر ورشة",
            submit: "إرسال التسجيل",
            submitting: "جارٍ الإرسال...",
            successTitle: "تم استلام التسجيل",
            successBody: "وصلنا تسجيلك. سنرسل لك تفاصيل الورشة قريبًا.",
            reset: "تسجيل مشارك آخر",
            submitError: "تعذر إرسال التسجيل. حاول مرة أخرى.",
          }
        : {
            title: "Esports Workshops Registration",
            subtitle: "Share your details and choose the workshop you want.",
            infoTitle: "Participant details",
            workshopTitle: "Choose workshops (select all that apply)",
            workshopDetailsTitle: "Workshop details",
            workshopDetailsSubtitle: "Dates and presenters",
            firstName: "First name",
            lastName: "Last name",
            email: "Email address",
            phone: "Phone number",
            phoneError: "Please enter a valid phone number.",
            scheduleLabel: "Workshop date:",
            presenterLabel: "Presenter:",
            workshopError: "Please select at least one workshop.",
            workshopPlaceholder: "Select a workshop",
            submit: "Submit registration",
            submitting: "Submitting...",
            successTitle: "Registration received",
            successBody: "We received your registration. Workshop details will follow.",
            reset: "Register another participant",
            submitError: "Unable to submit registration. Please try again.",
          },
    [isArabic]
  );

  const workshops = useMemo(
    () =>
      WORKSHOPS.map((workshop) => ({
        value: workshop.value,
        title: isArabic ? workshop.title.ar : workshop.title.en,
        date: isArabic ? workshop.date.ar : workshop.date.en,
        presenter: isArabic ? workshop.presenter.ar : workshop.presenter.en,
      })),
    [isArabic]
  );

  const selectedWorkshops = useMemo(
    () => workshops.filter((workshop) => workshopSelection.includes(workshop.value)),
    [workshops, workshopSelection]
  );

  const handleReset = useCallback(() => {
    setSubmitted(false);
    setSubmitError(null);
    setWorkshopError(null);
    setWorkshopSelection([]);
  }, []);

  const toggleWorkshop = useCallback((value: string) => {
    setWorkshopSelection((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
    setWorkshopError(null);
  }, []);

  const onSubmit = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setSubmitError(null);
      setWorkshopError(null);

      const form = event.currentTarget;
      const formData = new FormData(form);
      const firstName = String(formData.get("firstName") || "").trim();
      const lastName = String(formData.get("lastName") || "").trim();
      const email = String(formData.get("email") || "").trim();
      const phone = String(formData.get("phone") || "").trim();
      const selectedValues = workshopSelection;

      let hasError = false;
      if (selectedValues.length === 0) {
        setWorkshopError(copy.workshopError);
        hasError = true;
      }

      if (!event.currentTarget.reportValidity() || hasError) {
        return;
      }

      const payload = {
        first_name: firstName,
        last_name: lastName,
        email,
        phone_number: phone,
        workshops: selectedValues,
      };

      try {
        setSubmitting(true);
        const response = await fetch("/api/workshop-registration", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const data = (await response.json()) as { ok?: boolean; error?: string };

        if (!response.ok || !data.ok) {
          setSubmitError(data?.error || copy.submitError);
          return;
        }

        setSubmitted(true);
        form.reset();
        setWorkshopError(null);
        setWorkshopSelection([]);
      } catch (error) {
        console.error("Workshop registration submit error:", error);
        setSubmitError(copy.submitError);
      } finally {
        setSubmitting(false);
      }
    },
    [copy, workshopSelection]
  );

  return (
    <div
      className={`min-h-screen relative text-white overflow-x-hidden ${typographyClass}`}
      style={infoBackgroundStyle}
      dir={isArabic ? "rtl" : "ltr"}
    >
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/60 via-[#140a12]/85 to-[#09060b]/95" />
      <Header />
      <main className="relative z-10">
        <section className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16 space-y-10">
          <header className="text-center space-y-4">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">
              {copy.title}
            </h1>
            <p className="text-base sm:text-lg text-white/70">
              {copy.subtitle}
            </p>
          </header>

          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-6">
              <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-[#25101b]/96 via-[#170b13]/98 to-[#0d070c]/98 p-6 sm:p-10 shadow-[0_30px_90px_-50px_rgba(236,1,68,0.28)]">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ec0144]/70 via-[#cb01b6]/60 to-transparent" />
                <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_18%_18%,rgba(236,1,68,0.22),transparent_55%)]" />
                <div className="relative z-10 space-y-6">
                  <div className={clsx("space-y-2", isArabic ? "text-right" : "text-left")}>
                    <h2 className="text-lg sm:text-xl font-semibold text-white/90">
                      {copy.workshopDetailsTitle}
                    </h2>
                    <p className="text-sm sm:text-base text-white/60">
                      {copy.workshopDetailsSubtitle}
                    </p>
                  </div>
                  <div className="space-y-4">
                    {workshops.map((workshop) => (
                      <div
                        key={workshop.value}
                        className="relative rounded-2xl border border-white/10 bg-white/5 px-6 py-5"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className={clsx("space-y-3", isArabic ? "text-right" : "text-left")}>
                            <h3 className="text-base sm:text-lg font-semibold text-white">
                              {workshop.title}
                            </h3>
                            <div className="text-sm text-white/70">
                              <span className="text-white/50">
                                {copy.scheduleLabel}
                              </span>{" "}
                              {workshop.date}
                            </div>
                            <div className="text-sm text-white/70">
                              <span className="text-white/50">
                                {copy.presenterLabel}
                              </span>{" "}
                              {workshop.presenter}
                            </div>
                          </div>
                        </div>
                        <div
                          className={clsx(
                            "absolute top-5 h-2 w-2 rounded-full bg-gradient-to-br from-[#ec0144] via-[#cb01b6] to-[#ff2491] shadow-[0_0_10px_rgba(236,1,68,0.45)] ring-2 ring-white/10",
                            isArabic ? "left-5" : "right-5"
                          )}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-[#2b1322]/96 via-[#180b15]/98 to-[#0f070d]/98 p-6 sm:p-10 shadow-[0_38px_90px_-50px_rgba(236,1,68,0.35)]">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ec0144]/70 via-[#cb01b6]/60 to-transparent" />
              <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_18%_18%,rgba(236,1,68,0.22),transparent_55%)]" />
              {submitted ? (
                <div className="relative z-10 space-y-6 text-center">
                  <h2 className="text-xl sm:text-2xl font-semibold">
                    {copy.successTitle}
                  </h2>
                  <p className="text-sm sm:text-base text-white/70">
                    {copy.successBody}
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white/80 transition hover:border-white/40 hover:text-white"
                  >
                    {copy.reset}
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="relative z-10 space-y-8">
                  <section className="space-y-6">
                    <h2 className="text-lg font-semibold text-white/90">
                      {copy.infoTitle}
                    </h2>
                    <div className="grid gap-6 sm:grid-cols-2">
                      <TextInput label={copy.firstName} name="firstName" required />
                      <TextInput label={copy.lastName} name="lastName" required />
                    </div>
                    <div className="grid gap-6 sm:grid-cols-2">
                      <TextInput
                        label={copy.email}
                        name="email"
                        type="email"
                        required
                      />
                      <TextInput
                        label={copy.phone}
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        required
                        pattern="^[0-9+()\\s-]{7,20}$"
                        errorMessage={copy.phoneError}
                      />
                    </div>
                  </section>

                  <section className="space-y-4">
                    <h2 className="text-lg font-semibold text-white/90">
                      {copy.workshopTitle}
                    </h2>
                    <div className="space-y-3">
                      <label
                        className={clsx(
                          "block text-sm sm:text-base text-white/80",
                          isArabic ? "text-right" : "text-left"
                        )}
                      >
                        {copy.workshopTitle}
                        <span className="text-[#ec0144] mx-1">*</span>
                      </label>
                      <div className="space-y-3">
                        {workshops.map((option) => {
                          const isSelected = workshopSelection.includes(option.value);
                          return (
                            <button
                              key={option.value}
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() => toggleWorkshop(option.value)}
                              className={clsx(
                                "relative w-full rounded-2xl border px-4 py-3 transition focus:outline-none focus:ring-2 focus:ring-[#ec0144]/40",
                                isArabic ? "text-right" : "text-left",
                                isSelected
                                  ? "border-[#ec0144]/70 bg-[#ec0144]/15 shadow-[0_0_0_1px_rgba(236,1,68,0.25)]"
                                  : "border-white/10 bg-white/5 hover:border-white/25"
                              )}
                            >
                              <span className="block text-sm sm:text-base text-white">
                                {option.title}
                              </span>
                              <span className="block text-xs text-white/60 mt-1">
                                {copy.scheduleLabel} {option.date}
                              </span>
                              <span className="block text-xs text-white/60">
                                {copy.presenterLabel} {option.presenter}
                              </span>
                              <span
                                className={clsx(
                                  "absolute top-3 h-2.5 w-2.5 rounded-full border border-white/20 bg-[#ec0144] transition",
                                  isArabic ? "left-3" : "right-3",
                                  isSelected ? "opacity-100 scale-100" : "opacity-0 scale-75"
                                )}
                                aria-hidden="true"
                              />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    {workshopError && (
                      <p
                        className={clsx(
                          "text-sm text-red-400",
                          isArabic ? "text-right" : "text-left"
                        )}
                      >
                        {workshopError}
                      </p>
                    )}
                    {selectedWorkshops.length > 0 && (
                      <div
                        className={clsx(
                          "text-sm text-white/70",
                          isArabic ? "text-right" : "text-left"
                        )}
                      >
                        <span className="text-white/50 text-xs uppercase tracking-wide">
                          {copy.workshopDetailsTitle}
                        </span>
                        <div className="mt-3 space-y-2">
                          {selectedWorkshops.map((workshop) => (
                            <div
                              key={workshop.value}
                              className="rounded-xl border border-white/10 bg-white/5 px-4 py-3"
                            >
                              <p className="text-sm text-white">{workshop.title}</p>
                              <p className="text-xs text-white/60 mt-1">
                                {copy.scheduleLabel} {workshop.date}
                              </p>
                              <p className="text-xs text-white/60">
                                {copy.presenterLabel} {workshop.presenter}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </section>

                  {submitError && (
                    <p
                      className={clsx(
                        "text-sm text-red-400",
                        isArabic ? "text-right" : "text-left"
                      )}
                    >
                      {submitError}
                    </p>
                  )}

                  <SubmitButton disabled={submitting}>
                    {submitting ? copy.submitting : copy.submit}
                  </SubmitButton>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
