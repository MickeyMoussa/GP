"use client";

import { useCallback, useMemo, useState } from "react";
import clsx from "clsx";
import MinimalNavBar from "@/components/MinimalNavBar";
import TextInput from "@/components/fields/TextInput";
import SubmitButton from "@/components/fields/SubmitButton";
import { useLanguage } from "@/hooks/useLanguage";

export default function WorkshopRegistrationPage() {
  const { language } = useLanguage();
  const isArabic = language === "ar";
  const typographyClass = isArabic ? "font-arabic" : "font-sinter";

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [workshopError, setWorkshopError] = useState<string | null>(null);
  const [workshopSelection, setWorkshopSelection] = useState("");

  const copy = useMemo(
    () =>
      isArabic
        ? {
            title: "تسجيل ورش العمل: ورشة الأساسيات والتعليق، ورشة التحكيم والنزاعات",
            subtitle: "سجّل بياناتك واختر الورشة المناسبة لك.",
            infoTitle: "المعلومات الأساسية",
            workshopTitle: "اختر الورشة",
            firstName: "الاسم الأول",
            lastName: "اسم العائلة",
            email: "البريد الإلكتروني",
            phone: "رقم الجوال",
            phoneError: "الرجاء إدخال رقم جوال صحيح.",
            basicsWorkshop: "ورشة الأساسيات والتعليق",
            arbitrationWorkshop: "ورشة التحكيم والنزاعات",
            bothWorkshops: "كل الورش",
            scheduleBasics: "ورشة عمل اساسيات التعليق - الإثنين 26 الساعة 7 مساءً",
            scheduleArbitration: "ورشة عمل التحكيم وإدارة النزاعات - الثلاثاء 27 الساعة 7 مساءً",
            scheduleLabel: "موعد الورشة:",
            scheduleLabelMultiple: "مواعيد الورش:",
            workshopError: "الرجاء اختيار ورشة.",
            workshopPlaceholder: "اختر ورشة",
            submit: "إرسال التسجيل",
            submitting: "جارٍ الإرسال...",
            successTitle: "تم استلام التسجيل",
            successBody: "وصلنا تسجيلك. سنرسل لك تفاصيل الورشة قريبًا.",
            reset: "تسجيل مشارك آخر",
            submitError: "تعذر إرسال التسجيل. حاول مرة أخرى.",
          }
        : {
            title: "Workshop Registration: Workshop Basics & Commentary, Workshop Arbitration & Conflict",
            subtitle: "Share your details and choose the workshop you want.",
            infoTitle: "Participant details",
            workshopTitle: "Choose a workshop",
            firstName: "First name",
            lastName: "Last name",
            email: "Email address",
            phone: "Phone number",
            phoneError: "Please enter a valid phone number.",
            basicsWorkshop: "Workshop Basics & Commentary",
            arbitrationWorkshop: "Workshop Arbitration & Conflict",
            bothWorkshops: "Both workshops",
            scheduleBasics: "Workshop Basics & Commentary - Monday 26 at 7 PM",
            scheduleArbitration: "Workshop Arbitration & Conflict Management - Tuesday 27 at 7 PM",
            scheduleLabel: "Workshop date:",
            scheduleLabelMultiple: "Workshop dates:",
            workshopError: "Please select a workshop.",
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

  const workshopOptions = useMemo(
    () => [
      { value: "basics", label: copy.basicsWorkshop },
      { value: "arbitration", label: copy.arbitrationWorkshop },
      { value: "both", label: copy.bothWorkshops },
    ],
    [copy]
  );

  const scheduleText = useMemo(() => {
    if (!workshopSelection) return null;
    if (workshopSelection === "basics") return copy.scheduleBasics;
    if (workshopSelection === "arbitration") return copy.scheduleArbitration;
    return `${copy.scheduleBasics}\n${copy.scheduleArbitration}`;
  }, [copy, workshopSelection]);

  const handleReset = useCallback(() => {
    setSubmitted(false);
    setSubmitError(null);
    setWorkshopError(null);
  }, []);

  const onSubmit = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setSubmitError(null);
      setWorkshopError(null);

      const formData = new FormData(event.currentTarget);
      const firstName = String(formData.get("firstName") || "").trim();
      const lastName = String(formData.get("lastName") || "").trim();
      const email = String(formData.get("email") || "").trim();
      const phone = String(formData.get("phone") || "").trim();
      const workshopSelectionValue = String(formData.get("workshop") || "").trim();
      const workshopBasics =
        workshopSelectionValue === "basics" || workshopSelectionValue === "both";
      const workshopArbitration =
        workshopSelectionValue === "arbitration" ||
        workshopSelectionValue === "both";

      let hasError = false;
      if (!workshopSelectionValue) {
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
        workshop_basics_commentary: workshopBasics,
        workshop_arbitration_conflict: workshopArbitration,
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
        event.currentTarget.reset();
        setWorkshopError(null);
        setWorkshopSelection("");
      } catch (error) {
        console.error("Workshop registration submit error:", error);
        setSubmitError(copy.submitError);
      } finally {
        setSubmitting(false);
      }
    },
    [copy]
  );

  return (
    <main
      className={`relative min-h-screen text-white bg-subtle-glow overflow-x-hidden ${typographyClass}`}
      dir={isArabic ? "rtl" : "ltr"}
    >
      <div className="fixed inset-0 bg-main-gradient z-0" />
      <MinimalNavBar />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16">
        <div className="mx-auto max-w-3xl space-y-10">
          <header className="text-center space-y-4">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">
              {copy.title}
            </h1>
            <p className="text-base sm:text-lg text-white/70">
              {copy.subtitle}
            </p>
          </header>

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
                  <div className="group space-y-2">
                    <label
                      className={clsx(
                        "block text-sm sm:text-base text-white/80",
                        isArabic ? "text-right" : "text-left"
                      )}
                    >
                      {copy.workshopTitle}
                      <span className="text-[#ec0144] mx-1">*</span>
                    </label>
                    <div className="relative">
                      <select
                        name="workshop"
                        required
                        defaultValue=""
                        onChange={(event) => {
                          setWorkshopSelection(event.currentTarget.value);
                          setWorkshopError(null);
                        }}
                        dir={isArabic ? "rtl" : "ltr"}
                        className={clsx(
                          "w-full appearance-none bg-transparent text-white text-base focus:outline-none px-1 pb-3 pt-2 border-b transition-colors min-h-[44px]",
                          isArabic ? "text-right" : "text-left",
                          workshopError ? "border-rose-400/80" : "border-white/15"
                        )}
                      >
                        <option value="" disabled className="bg-[#160b15] text-white/70">
                          {copy.workshopPlaceholder}
                        </option>
                        {workshopOptions.map((option) => (
                          <option
                            key={option.value}
                            value={option.value}
                            className="bg-[#160b15] text-white"
                          >
                            {option.label}
                          </option>
                        ))}
                      </select>
                      <span className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#ec0144] via-[#cb01b6] to-[#ec0144] transition-transform duration-300 group-focus-within:scale-x-100" />
                      <svg
                        className={clsx(
                          "pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-white/60",
                          isArabic ? "left-1" : "right-1"
                        )}
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M5.5 7.5l4.5 4.5 4.5-4.5H5.5z" />
                      </svg>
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
                  {scheduleText && (
                    <div
                      className={clsx(
                        "text-sm text-white/70 whitespace-pre-line",
                        isArabic ? "text-right" : "text-left"
                      )}
                    >
                      <span className="text-white/50 text-xs uppercase tracking-wide">
                        {workshopSelection === "both"
                          ? copy.scheduleLabelMultiple
                          : copy.scheduleLabel}
                      </span>
                      <p className="mt-2 leading-relaxed">{scheduleText}</p>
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
      </div>
    </main>
  );
}
