"use client";

import { useCallback, useMemo, useState } from "react";
import Image from "next/image";
import MinimalNavBar from "@/components/MinimalNavBar";
import TextInput from "@/components/fields/TextInput";
import SubmitButton from "@/components/fields/SubmitButton";

const WORKSHOP_OPTIONS = [
  {
    value: "getting-started-character",
    label: "Getting Started with Game Character Workshop",
  },
  {
    value: "accessibility-of-games",
    label: "Accessibility of Games",
  },
  {
    value: "ethics-of-ai-in-games",
    label: "Ethics of AI in Games",
  },
];

export default function AlfaisalGameDevWorkshopPage() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [workshopSelection, setWorkshopSelection] = useState("");
  const [workshopError, setWorkshopError] = useState<string | null>(null);

  const copy = useMemo(
    () => ({
      title: "Alfaisal Game Dev Workshop Registration",
      subtitle: "Share your details to reserve a seat for the workshop.",
      infoNote: "Monday at 8 PM · Game Development Workshop",
      infoTitle: "Participant details",
      firstName: "First name",
      lastName: "Last name",
      email: "Email address",
      mobile: "Mobile number",
      mobileError: "Please enter a valid mobile number.",
      workshopTitle: "Choose a workshop",
      workshopPlaceholder: "Select a workshop",
      workshopError: "Please select a workshop.",
      submit: "Submit registration",
      submitting: "Submitting...",
      successTitle: "Registration received",
      successBody: "We received your registration. Workshop details will follow.",
      reset: "Register another participant",
      submitError: "Unable to submit registration. Please try again.",
      emailExists: "This email is already registered.",
    }),
    []
  );

  const handleReset = useCallback(() => {
    setSubmitted(false);
    setSubmitError(null);
    setWorkshopSelection("");
    setWorkshopError(null);
  }, []);

  const onSubmit = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setSubmitError(null);

      const form = event.currentTarget;
      const formData = new FormData(form);
      const firstName = String(formData.get("firstName") || "").trim();
      const lastName = String(formData.get("lastName") || "").trim();
      const email = String(formData.get("email") || "").trim();
      const mobile = String(formData.get("mobile") || "").trim();
      const workshopSelectionValue = String(formData.get("workshop") || "").trim();

      let hasError = false;
      if (!workshopSelectionValue) {
        setWorkshopError(copy.workshopError);
        hasError = true;
      }

      if (!form.reportValidity() || hasError) {
        return;
      }

      const payload = {
        first_name: firstName,
        last_name: lastName,
        email,
        mobile,
        workshop_name: workshopSelectionValue,
      };

      try {
        setSubmitting(true);
        const response = await fetch("/api/alfaisal-game-dev-workshop", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const data = (await response.json()) as { ok?: boolean; error?: string };

        if (!response.ok || !data.ok) {
          if (data.error === "email_exists") {
            setSubmitError(copy.emailExists);
            return;
          }
          setSubmitError(data?.error || copy.submitError);
          return;
        }

        setSubmitted(true);
        form.reset();
        setWorkshopSelection("");
        setWorkshopError(null);
      } catch (error) {
        console.error("Alfaisal game dev workshop submit error:", error);
        setSubmitError(copy.submitError);
      } finally {
        setSubmitting(false);
      }
    },
    [copy]
  );

  return (
    <main className="relative min-h-screen text-white bg-subtle-glow overflow-x-hidden font-sinter">
      <div className="fixed inset-0 bg-main-gradient z-0" />
      <MinimalNavBar />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16">
        <div className="mx-auto max-w-3xl space-y-8">
          <header className="text-center space-y-5">
            <div className="flex flex-wrap items-center justify-center gap-6">
              <Image
                src="/alfaisal.png"
                alt="Alfaisal University"
                width={220}
                height={80}
                className="h-14 w-auto"
              />
              <span className="hidden sm:block h-10 w-px bg-white/20" />
              <Image
                src="/gaming-plus-kfupm-logo.png"
                alt="Gaming Plus"
                width={200}
                height={72}
                className="h-12 w-auto"
              />
            </div>
            <div className="space-y-3">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight">
                {copy.title}
              </h1>
              <p className="text-base sm:text-lg text-white/70">
                {copy.subtitle}
              </p>
              <div className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-white/80">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.6)]" />
                {copy.infoNote}
              </div>
            </div>
          </header>

          <div className="relative">
            <div className="absolute -inset-8 rounded-[44px] bg-[radial-gradient(circle_at_12%_50%,rgba(236,1,68,0.35),transparent_70%)] blur-[90px] opacity-80" />
            <div className="relative overflow-hidden rounded-[40px] border border-white/12 bg-[linear-gradient(115deg,rgba(97,16,54,0.95)_0%,rgba(40,12,28,0.96)_38%,rgba(12,7,15,0.98)_70%,rgba(20,8,26,0.96)_100%)] shadow-[0_35px_90px_-55px_rgba(236,1,68,0.45)]">
              <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(120deg,rgba(255,36,145,0.22),transparent_40%,rgba(255,36,145,0.16))] opacity-70" />
              <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_2%_50%,rgba(255,36,145,0.35),transparent_55%)]" />
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ff2491]/80 via-[#cb01b6]/40 to-transparent" />
              <div className="relative z-10 p-6 sm:p-10">
                {submitted ? (
                  <div className="space-y-6 text-center">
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
                  <form onSubmit={onSubmit} className="space-y-8">
                    <section className="space-y-6">
                      <h2 className="text-lg font-semibold text-white/90">
                        {copy.infoTitle}
                      </h2>
                      <div className="grid gap-6 sm:grid-cols-2">
                        <TextInput
                          label={copy.firstName}
                          name="firstName"
                          required
                        />
                        <TextInput
                          label={copy.lastName}
                          name="lastName"
                          required
                        />
                      </div>
                      <div className="grid gap-6 sm:grid-cols-2">
                        <TextInput
                          label={copy.email}
                          name="email"
                          type="email"
                          required
                        />
                        <TextInput
                          label={copy.mobile}
                          name="mobile"
                          type="tel"
                          inputMode="tel"
                          required
                          pattern="^[0-9+()\\s-]{7,20}$"
                          errorMessage={copy.mobileError}
                        />
                      </div>
                    </section>

                    <section className="space-y-4">
                      <h2 className="text-lg font-semibold text-white/90">
                        {copy.workshopTitle}
                      </h2>
                      <div className="group space-y-2">
                        <label className="block text-sm sm:text-base text-white/80">
                          {copy.workshopTitle}
                          <span className="text-[#ec0144] mx-1">*</span>
                        </label>
                        <div className="relative">
                          <select
                            name="workshop"
                            required
                            value={workshopSelection}
                            onChange={(event) => {
                              setWorkshopSelection(event.currentTarget.value);
                              setWorkshopError(null);
                            }}
                            className={`w-full appearance-none bg-transparent text-white text-base focus:outline-none px-1 pb-3 pt-2 border-b transition-colors min-h-[44px] ${
                              workshopError ? "border-rose-400/80" : "border-white/15"
                            }`}
                          >
                            <option value="" disabled className="bg-[#160b15] text-white/70">
                              {copy.workshopPlaceholder}
                            </option>
                            {WORKSHOP_OPTIONS.map((option) => (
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
                            className="pointer-events-none absolute right-1 top-1/2 h-4 w-4 -translate-y-1/2 text-white/60"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path d="M5.5 7.5l4.5 4.5 4.5-4.5H5.5z" />
                          </svg>
                        </div>
                      </div>
                      {workshopError && (
                        <p className="text-sm text-red-400">{workshopError}</p>
                      )}
                    </section>

                    {submitError && (
                      <p className="text-sm text-red-400">{submitError}</p>
                    )}

                    <SubmitButton disabled={submitting}>
                      {submitting ? copy.submitting : copy.submit}
                    </SubmitButton>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
