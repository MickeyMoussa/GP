'use client';

import { ChangeEvent, CSSProperties, FormEvent, useCallback, useEffect, useState } from "react";
import clsx from "clsx";

import TextInput from "@/components/TextInput";
import SubmitButton from "@/components/SubmitButton";
import HackathonPicker from "@/components/HackathonPicker";
import { EVENT_DATES } from "@/components/constants/eventDates";
import type { EventRegistrationData } from "@/components/repository/EventRegistrationDbRepository";
import { supabase } from "@/lib/supabase";

type Props = {
  onSubmit: (data: EventRegistrationData) => void;
  loading: boolean;
  error?: string | null;
  success?: boolean;
};

type AccountProfile = {
  fullName?: string;
  email?: string;
};

type AccountInputs = {
  firstName: string;
  lastName: string;
  email: string;
  age: string;
  study: string;
  attended: string;
};

type Option = {
  value: string;
  label: string;
};

const AGE_OPTIONS: Option[] = [
  { value: "under_18", label: "Under 18" },
  { value: "18_30", label: "18 to 30" },
  { value: "above_30", label: "Above 30" },
];

const STUDY_OPTIONS: Option[] = [
  { value: "kfupm_student", label: "KFUPM student" },
  { value: "school_student", label: "School student" },
  { value: "non_kfupm_student", label: "Non-KFUPM student" },
  { value: "non_student", label: "Non-student" },
  { value: "faculty_family", label: "Faculty and their family" },
  { value: "other", label: "Other" },
];

const ATTENDED_OPTIONS: Option[] = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
];

const HEARD_FROM_OPTIONS: Option[] = [
  { value: "email", label: "Email" },
  { value: "friend", label: "Friend" },
  { value: "social_media", label: "Social media" },
  { value: "posters", label: "Posters" },
  { value: "past_gaming_plus", label: "Past Gaming Plus" },
  { value: "other", label: "Other" },
];

const ACCOUNT_FIELD_NAMES = new Set([
  "firstName",
  "lastName",
  "email",
  "age",
  "study",
  "attended",
]);

const rootStyle = {
  "--accent": "#ec0144",
  "--accent-cool": "#cb01b6",
  "--panel": "rgba(18, 9, 15, 0.82)",
  "--panel-strong": "rgba(12, 7, 11, 0.92)",
  "--panel-border": "rgba(255, 255, 255, 0.08)",
  "--glow": "rgba(236, 1, 68, 0.35)",
} as CSSProperties;

const splitFullName = (fullName?: string) => {
  if (!fullName) {
    return { firstName: "", lastName: "" };
  }

  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 1) {
    return { firstName: parts[0], lastName: "" };
  }

  return {
    firstName: parts[0],
    lastName: parts.slice(1).join(" "),
  };
};

export default function EventRegistrationForm({
  onSubmit,
  loading,
  error,
  success,
}: Props) {
  const [selectedDates, setSelectedDates] = useState<string[]>([]);
  const [heardFrom, setHeardFrom] = useState<string | null>(null);
  const [gender, setGender] = useState<string | null>(null);
  const [localError, setLocalError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{
    dates?: string;
    heardFrom?: string;
    gender?: string;
  }>({});
  const [accountInputs, setAccountInputs] = useState<AccountInputs>({
    firstName: "",
    lastName: "",
    email: "",
    age: "",
    study: "",
    attended: "",
  });
  const [accountProfile, setAccountProfile] = useState<AccountProfile | null>(null);

  const isSignedIn = Boolean(accountProfile?.email);
  const displayName = accountProfile?.fullName || accountProfile?.email || "";
  const accountFieldValues = [
    accountInputs.firstName.trim(),
    accountInputs.lastName.trim(),
    accountInputs.email.trim(),
    accountInputs.age,
    accountInputs.study,
    accountInputs.attended,
  ];
  const accountCompletedCount = accountFieldValues.filter(Boolean).length + (gender ? 1 : 0);
  const accountTotalCount = isSignedIn ? 0 : accountFieldValues.length + 1;
  const preferenceCompletedCount =
    (selectedDates.length > 0 ? 1 : 0) + (heardFrom ? 1 : 0);
  const preferenceTotalCount = 2;
  const progressTotalCount = accountTotalCount + preferenceTotalCount;
  const progressCompletedCount = isSignedIn
    ? preferenceCompletedCount
    : accountCompletedCount + preferenceCompletedCount;
  const isAccountComplete = Boolean(
    accountInputs.firstName.trim() &&
      accountInputs.lastName.trim() &&
      accountInputs.email.trim() &&
      accountInputs.age &&
      accountInputs.study &&
      accountInputs.attended &&
      gender
  );
  const stepOneComplete = isSignedIn || isAccountComplete;
  const stepTwoComplete = selectedDates.length > 0 && Boolean(heardFrom);
  const progressPercent = progressTotalCount
    ? Math.round((progressCompletedCount / progressTotalCount) * 100)
    : 0;
  const selectedDateLabels = EVENT_DATES.filter((date) => selectedDates.includes(date.id)).map(
    (date) => `${date.icon} ${date.name}`
  );
  const selectedDateSummary =
    selectedDateLabels.length === 0
      ? "Choose days"
      : selectedDateLabels.length === EVENT_DATES.length
      ? "All 4 days"
      : selectedDateLabels.join(", ");
  const heardFromLabel =
    HEARD_FROM_OPTIONS.find((option) => option.value === heardFrom)?.label ?? "Choose a source";

  const loadAccountProfile = useCallback(() => {
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem("gamingplus-account");
    if (!stored) {
      setAccountProfile(null);
      return;
    }
    try {
      const parsed = JSON.parse(stored) as AccountProfile;
      if (!parsed?.email) {
        setAccountProfile(null);
        return;
      }
      setAccountProfile({
        fullName: parsed.fullName,
        email: parsed.email,
      });
    } catch (err) {
      console.error("Failed to restore account profile", err);
      setAccountProfile(null);
    }
  }, []);

  useEffect(() => {
    loadAccountProfile();
  }, [loadAccountProfile]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const handleAccountUpdate = () => loadAccountProfile();
    window.addEventListener("gamingplus-account-updated", handleAccountUpdate);
    return () => {
      window.removeEventListener("gamingplus-account-updated", handleAccountUpdate);
    };
  }, [loadAccountProfile]);

  useEffect(() => {
    if (!isSignedIn) return;
    setGender(null);
    setFieldErrors((prev) => ({ ...prev, gender: undefined }));
  }, [isSignedIn]);

  const openAccountModal = useCallback(() => {
    if (typeof window === "undefined") return;
    window.dispatchEvent(new Event("gamingplus-account-open"));
  }, []);

  const handleFormChange = useCallback((event: ChangeEvent<HTMLFormElement>) => {
    const target = event.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
    if (!ACCOUNT_FIELD_NAMES.has(target.name)) return;
    const field = target.name as keyof AccountInputs;
    setAccountInputs((prev) => ({ ...prev, [field]: target.value }));
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLocalError(null);

    const nextErrors: {
      dates?: string;
      heardFrom?: string;
      gender?: string;
    } = {};

    if (selectedDates.length === 0) {
      nextErrors.dates = "Please select at least one day.";
    }

    if (!heardFrom) {
      nextErrors.heardFrom = "Please choose how you heard about the event.";
    }

    if (!isSignedIn && !gender) {
      nextErrors.gender = "Please select a gender.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setLocalError("Please complete the required fields.");
      return;
    }

    setFieldErrors({});

    const formData = new FormData(e.currentTarget);
    const nameParts = splitFullName(accountProfile?.fullName);

    const firstName = isSignedIn
      ? nameParts.firstName
      : String(formData.get("firstName") || "");
    const lastName = isSignedIn
      ? nameParts.lastName
      : String(formData.get("lastName") || "");
    const email = isSignedIn
      ? String(accountProfile?.email || "")
      : String(formData.get("email") || "");

    if (!email) {
      setLocalError("Email is required.");
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) {
      setLocalError("Email is required.");
      return;
    }

    if (!isSignedIn) {
      const { data, error: emailError } = await supabase
        .from("visitors")
        .select("email")
        .eq("email", normalizedEmail)
        .limit(1);

      if (emailError) {
        setLocalError("Unable to verify email. Please try again.");
        return;
      }

      if (data && data.length > 0) {
        setLocalError("Email is used to an account. Sign in.");
        return;
      }
    }

    const attendedRaw = String(formData.get("attended") || "");
    const attendedValue =
      attendedRaw === "yes" ? true : attendedRaw === "no" ? false : null;
    const ageValue = String(formData.get("age") || "");
    const studyValue = String(formData.get("study") || "");

    const data: EventRegistrationData = {
      firstName: firstName || undefined,
      lastName: lastName || undefined,
      email: normalizedEmail,
      gender: isSignedIn ? undefined : gender || undefined,
      age: isSignedIn ? undefined : ageValue || undefined,
      study: isSignedIn ? undefined : studyValue || undefined,
      attendedFirst: isSignedIn ? undefined : attendedValue,
      dates: selectedDates,
      heardFrom: heardFrom || "",
    };

    await onSubmit(data);
  };

  return (
    <main
      className="relative min-h-screen overflow-hidden text-white bg-subtle-glow"
      style={rootStyle}
    >
      <div className="fixed inset-0 bg-main-gradient z-0" />
      <div className="absolute inset-0 z-0 bg-[radial-gradient(1200px_circle_at_20%_10%,rgba(236,1,68,0.2),transparent_60%),radial-gradient(1000px_circle_at_85%_80%,rgba(203,1,182,0.18),transparent_55%)]" />
      <div className="absolute left-1/2 top-16 z-0 h-40 w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(203,1,182,0.22),transparent_70%)] blur-3xl" />
      <div className="absolute -top-28 right-0 z-0 h-64 w-64 rounded-full bg-[radial-gradient(circle_at_top,rgba(203,1,182,0.3),transparent_60%)] blur-3xl animate-float" />
      <div className="absolute -bottom-32 left-[-40px] z-0 h-72 w-72 rounded-full bg-[radial-gradient(circle_at_bottom,rgba(236,1,68,0.3),transparent_65%)] blur-3xl animate-pulse" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-28 pb-12 md:pt-32 md:pb-16">
        {!isSignedIn && (
          <div className="mb-8 rounded-[24px] border border-white/10 bg-gradient-to-br from-[#24101d]/95 via-[#160b14]/98 to-[#0f070d]/98 p-5 shadow-[0_24px_70px_-50px_rgba(236,1,68,0.35)]">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-white/60">Already have a Gaming+ account?</p>
                <p className="mt-2 text-sm text-white/75">
                  Sign in to use your saved details and complete registration faster.
                </p>
              </div>
              <button
                type="button"
                onClick={openAccountModal}
                className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:border-white/30 hover:bg-white/20"
              >
                If you have an account, sign in
              </button>
            </div>
          </div>
        )}

        <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
          <div className="space-y-6 lg:sticky lg:top-24 lg:w-5/12">
          <div
            className="rounded-[28px] p-[1px]"
            style={{
              background:
                "linear-gradient(135deg, rgba(236,1,68,0.5), rgba(203,1,182,0.35), rgba(236,1,68,0.2))",
            }}
          >
            <div className="relative overflow-hidden rounded-[27px] bg-gradient-to-br from-[#2b1322]/96 via-[#180b15]/98 to-[#0f070d]/98 p-6 shadow-[0_30px_80px_-50px_rgba(236,1,68,0.35)]">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ec0144]/70 via-[#cb01b6]/60 to-transparent" />
              <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] uppercase tracking-[0.25em] text-white/70">
                <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                Gaming+ Event
              </div>

              <h1
                className="mt-4 text-3xl font-bold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-[var(--accent)] md:text-4xl"
                style={{ fontFamily: "var(--font-gaming)" }}
              >
                Event Registration
              </h1>

              <p className="mt-4 text-sm text-white/70 md:text-base">
                Tell us a bit about you, pick the days you will attend, and let us know how you
                discovered the event. We will keep your spot ready.
              </p>

              <div className="mt-5 flex flex-wrap gap-2 text-[11px] uppercase tracking-[0.2em] text-white/60">
                <span className="rounded-full border border-white/10 bg-black/40 px-3 py-1">Jun 28-31</span>
                <span className="rounded-full border border-white/10 bg-black/40 px-3 py-1">4 days</span>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <div className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-[#24101d]/90 via-[#150a13]/95 to-[#0f070d]/95 p-4 shadow-[0_20px_70px_-50px_rgba(236,1,68,0.35)]">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ec0144]/70 via-[#cb01b6]/60 to-transparent" />
              <p className="text-xs uppercase tracking-[0.2em] text-white/60">Event window</p>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2">
                {EVENT_DATES.map((date) => (
                  <div
                    key={date.id}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-xs font-semibold text-white/80"
                  >
                    <span className="text-base text-white">{date.icon}</span>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-white/60">
                      {date.name}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-white/60">
                <span>Select every day you plan to attend.</span>
                <span className="rounded-full border border-white/10 bg-black/40 px-2 py-1 text-[11px] font-semibold text-white/70">
                  {selectedDates.length}/{EVENT_DATES.length} selected
                </span>
              </div>
            </div>

            {isSignedIn ? (
              <div className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-[#24101d]/90 via-[#150a13]/95 to-[#0f070d]/95 p-4 shadow-[0_20px_70px_-50px_rgba(236,1,68,0.35)]">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ec0144]/70 via-[#cb01b6]/60 to-transparent" />
                <p className="text-xs uppercase tracking-[0.2em] text-white/60">Signed in</p>
                <p className="mt-2 text-sm font-semibold text-white">{displayName}</p>
                <p className="text-xs text-white/60">{accountProfile?.email}</p>
              </div>
            ) : (
              <div className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-[#24101d]/90 via-[#150a13]/95 to-[#0f070d]/95 p-4 shadow-[0_20px_70px_-50px_rgba(236,1,68,0.35)]">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#ec0144]/70 via-[#cb01b6]/60 to-transparent" />
                <p className="text-xs uppercase tracking-[0.2em] text-white/60">Account details</p>
                <p className="mt-2 text-sm text-white/70">
                  These questions match the Gaming+ account form. Once you register, you will
                  have an account ready.
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="relative w-full lg:w-7/12">
          <div className="pointer-events-none absolute -inset-6 rounded-[36px] bg-[radial-gradient(circle,rgba(236,1,68,0.2),transparent_70%)] blur-3xl" />
          <div
            className="relative rounded-[32px] p-[1px]"
            style={{
              background:
                "linear-gradient(135deg, rgba(236,1,68,0.5), rgba(203,1,182,0.35), rgba(236,1,68,0.2))",
            }}
          >
            <form
              onSubmit={handleSubmit}
              onChange={handleFormChange}
              className="relative w-full rounded-[31px] border border-white/5 p-6 md:p-8 overflow-hidden"
              style={{
                background:
                  "linear-gradient(160deg, var(--panel-strong) 0%, rgba(6, 6, 12, 0.78) 100%)",
                boxShadow: "0 40px 120px -80px var(--glow)",
              }}
            >
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-px"
                style={{
                  background: "linear-gradient(90deg, transparent, var(--accent), transparent)",
                }}
              />
              <div
                className="pointer-events-none absolute inset-y-0 right-0 w-px"
                style={{
                  background: "linear-gradient(180deg, transparent, var(--accent-cool), transparent)",
                }}
              />
              <div className="pointer-events-none absolute -top-20 right-10 h-32 w-32 rounded-full border border-white/10 bg-[radial-gradient(circle,rgba(203,1,182,0.2),transparent_65%)] blur-2xl" />
              <div className="space-y-6">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-white/60">
                    <span>Registration progress</span>
                    <span className="text-[11px] font-semibold text-white/70">{progressPercent}% ready</span>
                  </div>
                  <div className="mt-3 h-2 rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${progressPercent}%`,
                        background: "linear-gradient(90deg, rgba(236,1,68,0.9), rgba(203,1,182,0.9))",
                      }}
                    />
                  </div>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-white/10 bg-black/30 px-3 py-2">
                      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-white/50">
                        <span>Account details</span>
                        <span className={stepOneComplete ? "text-emerald-200" : "text-white/50"}>
                          {stepOneComplete ? "Ready" : "Required"}
                        </span>
                      </div>
                      <p className="mt-2 text-xs text-white/70">
                        {isSignedIn ? "Signed in" : "Add your account info"}
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-black/30 px-3 py-2">
                      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-white/50">
                        <span>Event preferences</span>
                        <span className={stepTwoComplete ? "text-emerald-200" : "text-white/50"}>
                          {stepTwoComplete ? "Ready" : "Required"}
                        </span>
                      </div>
                      <p className="mt-2 text-xs text-white/70">Pick your days and source</p>
                    </div>
                  </div>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-white/10 bg-black/30 px-3 py-2">
                      <p className="text-[11px] uppercase tracking-[0.2em] text-white/50">Selected days</p>
                      <p className="mt-2 text-xs font-semibold text-white/80">{selectedDateSummary}</p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-black/30 px-3 py-2">
                      <p className="text-[11px] uppercase tracking-[0.2em] text-white/50">Heard from</p>
                      <p className="mt-2 text-xs font-semibold text-white/80">{heardFromLabel}</p>
                    </div>
                  </div>
                </div>
            {(error || localError) && (
              <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                {localError || error}
              </div>
            )}

            {!isSignedIn && (
              <section
                className="space-y-6 rounded-2xl border p-6 backdrop-blur-xl"
                style={{
                  background: "var(--panel)",
                  borderColor: "var(--panel-border)",
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/40 text-sm font-semibold text-white/80">
                      01
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-white/60">Step 1</p>
                      <h2 className="text-lg font-semibold text-white">Create your account</h2>
                    </div>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-white/60">
                    Required
                  </span>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <TextInput label="First name" name="firstName" required />
                  <TextInput label="Last name" name="lastName" required />
                </div>

                <TextInput
                  label="Email address"
                  name="email"
                  type="email"
                  required
                  placeholder="name@example.com"
                />

                <div className="space-y-3">
                  <label className="text-xs uppercase tracking-[0.2em] text-white/60">
                    Gender
                    <span className="text-red-500 ml-1">*</span>
                  </label>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {[
                      { value: "male", label: "Male" },
                      { value: "female", label: "Female" },
                    ].map((option) => {
                      const isActive = gender === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => {
                            setGender(option.value);
                            setFieldErrors((prev) => ({ ...prev, gender: undefined }));
                            setLocalError(null);
                          }}
                          className={clsx(
                            "rounded-2xl border px-4 py-3 text-sm font-semibold transition-all duration-300 backdrop-blur-md",
                            isActive
                              ? "border-primary-pink/70 bg-primary-pink/15 text-white shadow-[0_18px_45px_-30px_rgba(236,1,68,0.45)]"
                              : "border-white/10 bg-black/40 text-white/70 hover:border-white/30 hover:bg-white/5 hover:text-white"
                          )}
                          aria-pressed={isActive}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                  {fieldErrors.gender && (
                    <p className="text-xs text-red-300">{fieldErrors.gender}</p>
                  )}
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-[0.2em] text-white/60">
                      Age range
                      <span className="text-red-500 ml-1">*</span>
                    </label>
                    <select
                      name="age"
                      required
                      className="w-full rounded-2xl border border-white/15 bg-black/50 px-4 py-3 text-sm text-white outline-none transition focus:border-primary-pink/60 focus:ring-2 focus:ring-primary-pink/30"
                    >
                      <option value="">Select</option>
                      {AGE_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-[0.2em] text-white/60">
                      Study status
                      <span className="text-red-500 ml-1">*</span>
                    </label>
                    <select
                      name="study"
                      required
                      className="w-full rounded-2xl border border-white/15 bg-black/50 px-4 py-3 text-sm text-white outline-none transition focus:border-primary-pink/60 focus:ring-2 focus:ring-primary-pink/30"
                    >
                      <option value="">Select</option>
                      {STUDY_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-[0.2em] text-white/60">
                    Did you attend the first Gaming+ edition?
                    <span className="text-red-500 ml-1">*</span>
                  </label>
                  <select
                    name="attended"
                    required
                  className="w-full rounded-2xl border border-white/15 bg-black/50 px-4 py-3 text-sm text-white outline-none transition focus:border-primary-pink/60 focus:ring-2 focus:ring-primary-pink/30"
                  >
                    <option value="">Select</option>
                    {ATTENDED_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </section>
            )}

            <section
              className="space-y-6 rounded-2xl border p-6 backdrop-blur-xl"
              style={{
                background: "var(--panel)",
                borderColor: "var(--panel-border)",
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/40 text-sm font-semibold text-white/80">
                    02
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-white/60">Step 2</p>
                    <h2 className="text-lg font-semibold text-white">Event preferences</h2>
                  </div>
                </div>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-white/60">
                  Required
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-white/60">
                  <span>Day selection</span>
                  <span className="rounded-full border border-primary-pink/30 bg-primary-pink/10 px-2 py-1 text-[11px] font-semibold text-white/80 shadow-[0_10px_24px_-14px_rgba(236,1,68,0.6)]">
                    {selectedDates.length}/{EVENT_DATES.length} selected
                  </span>
                </div>
                <HackathonPicker
                  name="dates"
                  items={EVENT_DATES}
                  onChange={(dates) => {
                    setSelectedDates(dates);
                    setFieldErrors((prev) => ({ ...prev, dates: undefined }));
                    setLocalError(null);
                  }}
                  label="Select the days you will attend"
                  labelClassName="sr-only"
                  required
                  gridClassName="grid-cols-2 sm:grid-cols-4 gap-3"
                  itemClassName="h-32 rounded-3xl overflow-hidden shadow-[0_18px_45px_-40px_rgba(0,0,0,0.8)] backdrop-blur-md transition-transform duration-300 hover:-translate-y-1"
                  activeClassName="border-transparent bg-[radial-gradient(circle_at_20%_10%,rgba(236,1,68,0.55),transparent_55%),radial-gradient(circle_at_80%_85%,rgba(203,1,182,0.35),transparent_60%),linear-gradient(160deg,rgba(40,12,24,0.98),rgba(10,7,12,0.96))] ring-1 ring-white/30 shadow-[0_26px_80px_-45px_rgba(236,1,68,0.7)]"
                  inactiveClassName="border-white/10 bg-[radial-gradient(circle_at_20%_10%,rgba(236,1,68,0.25),transparent_65%),radial-gradient(circle_at_80%_85%,rgba(203,1,182,0.2),transparent_70%),linear-gradient(160deg,rgba(18,9,15,0.96),rgba(8,6,11,0.96))] hover:border-primary-pink/40 hover:shadow-[0_18px_55px_-40px_rgba(236,1,68,0.45)]"
                  iconClassName="text-3xl font-semibold text-white drop-shadow-[0_10px_30px_rgba(236,1,68,0.55)]"
                  nameClassName="text-[10px] uppercase tracking-[0.45em] text-white/70"
                />
                {fieldErrors.dates && (
                  <p className="text-xs text-red-300">{fieldErrors.dates}</p>
                )}
              </div>

              <div className="space-y-3">
                <label className="text-xs uppercase tracking-[0.2em] text-white/60">
                  Where did you hear about the event?
                  <span className="text-red-500 ml-1">*</span>
                </label>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {HEARD_FROM_OPTIONS.map((option) => {
                    const isActive = heardFrom === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => {
                          setHeardFrom(option.value);
                          setFieldErrors((prev) => ({ ...prev, heardFrom: undefined }));
                          setLocalError(null);
                        }}
                        className={clsx(
                          "rounded-2xl border px-4 py-3 text-xs font-semibold uppercase tracking-wide transition-all duration-300",
                          isActive
                            ? "border-primary-pink/70 bg-primary-pink/15 text-white shadow-[0_18px_45px_-30px_rgba(236,1,68,0.35)]"
                            : "border-white/10 bg-black/40 text-white/70 hover:border-white/30 hover:bg-white/10 hover:text-white"
                        )}
                        aria-pressed={isActive}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
                {fieldErrors.heardFrom && (
                  <p className="text-xs text-red-300">{fieldErrors.heardFrom}</p>
                )}
              </div>
            </section>

            <div className="relative">
              <div className="pointer-events-none absolute -inset-2 rounded-2xl bg-[radial-gradient(circle,rgba(236,1,68,0.35),transparent_70%)] blur-2xl" />
              <SubmitButton disabled={loading}>
                {loading ? "Submitting..." : "Register"}
              </SubmitButton>
            </div>
          </div>
            </form>
          </div>
        </div>
      </div>
      </div>

      {success && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => window.location.reload()}
          />
          <div
            className="relative z-10 w-full max-w-md rounded-[28px] p-[1px]"
            style={{
              background:
                "linear-gradient(135deg, rgba(236,1,68,0.6), rgba(203,1,182,0.4))",
            }}
          >
            <div className="rounded-[27px] border border-white/10 bg-[#0a0a12] p-8 text-center shadow-[0_40px_120px_-60px_rgba(236,1,68,0.45)]">
              <h3
                className="text-2xl font-semibold"
                style={{ fontFamily: "var(--font-gaming)" }}
              >
                Registration successful
              </h3>
              <p className="mt-3 text-sm text-white/70">
                We received your registration. Check your email for updates.
              </p>
              <button
                type="button"
                className="mt-6 w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:border-white/30"
                onClick={() => window.location.reload()}
              >
                Register another attendee
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
