'use client';

import { ChangeEvent, CSSProperties, FormEvent, useCallback, useEffect, useState } from "react";
import clsx from "clsx";

import TextInput from "@/components/TextInput";
import SubmitButton from "@/components/SubmitButton";
import HackathonPicker from "@/components/HackathonPicker";
import { EVENT_DATES } from "@/components/constants/eventDates";
import type { EventRegistrationData } from "@/components/repository/EventRegistrationDbRepository";
import { supabase } from "@/lib/supabase";
import { useLanguage } from "@/hooks/useLanguage";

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

const AGE_OPTIONS = {
  en: [
    { value: "under_18", label: "Under 18" },
    { value: "18_30", label: "18 to 30" },
    { value: "above_30", label: "Above 30" },
  ],
  ar: [
    { value: "under_18", label: "أقل من 18" },
    { value: "18_30", label: "18 إلى 30" },
    { value: "above_30", label: "أكثر من 30" },
  ],
};

const STUDY_OPTIONS = {
  en: [
    { value: "kfupm_student", label: "KFUPM student" },
    { value: "school_student", label: "School student" },
    { value: "non_kfupm_student", label: "Non-KFUPM student" },
    { value: "non_student", label: "Non-student" },
    { value: "faculty_family", label: "Faculty and their family" },
    { value: "other", label: "Other" },
  ],
  ar: [
    { value: "kfupm_student", label: "طالب في جامعة الملك فهد" },
    { value: "school_student", label: "طالب مدرسة" },
    { value: "non_kfupm_student", label: "طالب غير تابع لجامعة الملك فهد" },
    { value: "non_student", label: "غير طالب" },
    { value: "faculty_family", label: "هيئة التدريس وعائلاتهم" },
    { value: "other", label: "أخرى" },
  ],
};

const ATTENDED_OPTIONS = {
  en: [
    { value: "yes", label: "Yes" },
    { value: "no", label: "No" },
  ],
  ar: [
    { value: "yes", label: "نعم" },
    { value: "no", label: "لا" },
  ],
};

const HEARD_FROM_OPTIONS = {
  en: [
    { value: "email", label: "Email" },
    { value: "friend", label: "Friend" },
    { value: "social_media", label: "Social media" },
    { value: "posters", label: "Posters" },
    { value: "past_gaming_plus", label: "Past Gaming Plus" },
    { value: "other", label: "Other" },
  ],
  ar: [
    { value: "email", label: "البريد الإلكتروني" },
    { value: "friend", label: "صديق" },
    { value: "social_media", label: "وسائل التواصل الاجتماعي" },
    { value: "posters", label: "الملصقات" },
    { value: "past_gaming_plus", label: "قيمنق+ سابقًا" },
    { value: "other", label: "أخرى" },
  ],
};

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

  const { language } = useLanguage();
  const isArabic = language === "ar";
  const typographyClass = isArabic ? "font-arabic" : "font-sinter";
  const eventDates = isArabic
    ? EVENT_DATES.map((date) => ({ ...date, name: "يونيو" }))
    : EVENT_DATES;
  const ageOptions = isArabic ? AGE_OPTIONS.ar : AGE_OPTIONS.en;
  const studyOptions = isArabic ? STUDY_OPTIONS.ar : STUDY_OPTIONS.en;
  const attendedOptions = isArabic ? ATTENDED_OPTIONS.ar : ATTENDED_OPTIONS.en;
  const heardFromOptions = isArabic ? HEARD_FROM_OPTIONS.ar : HEARD_FROM_OPTIONS.en;
  const genderOptions = isArabic
    ? [
        { value: "male", label: "ذكر" },
        { value: "female", label: "أنثى" },
      ]
    : [
        { value: "male", label: "Male" },
        { value: "female", label: "Female" },
      ];
  const copy = isArabic
    ? {
        accountPromptTitle: "هل لديك حساب قيمنق+؟",
        accountPromptBody: "سجّل الدخول لاستخدام بياناتك المحفوظة وإكمال التسجيل بشكل أسرع.",
        accountPromptCta: "إذا كان لديك حساب، سجّل الدخول",
        badge: "فعالية قيمنق+",
        title: "سجّل في الفعالية",
        intro:
          "عرّفنا عليك شوي، وحدد الأيام اللي بتجي فيها، وقل لنا كيف سمعت عن الفعالية. مكانك محجوز.",
        dateRange: "28-31 يونيو",
        daysCount: "4 أيام",
        eventWindow: "فترة الفعالية",
        selectEveryDay: "اختر كل يوم تخطط لحضوره.",
        selectedCountSuffix: "مختارة",
        signedIn: "تم تسجيل الدخول",
        accountDetails: "بيانات الحساب",
        accountDetailsBody:
          "هذه الأسئلة مطابقة لنموذج حساب Gaming+. بعد التسجيل سيكون لديك حساب جاهز.",
        registrationProgress: "تقدم التسجيل",
        accountDetailsShort: "بيانات الحساب",
        ready: "جاهز",
        required: "مطلوب",
        addAccountInfo: "أضف بيانات حسابك",
        eventPreferences: "تفضيلات الفعالية",
        pickDaysAndSource: "اختر الأيام والمصدر",
        selectedDays: "الأيام المختارة",
        heardFrom: "مصدر المعرفة",
        step1: "الخطوة 1",
        createAccount: "أنشئ حسابك",
        firstName: "الاسم الأول",
        lastName: "اسم العائلة",
        emailAddress: "البريد الإلكتروني",
        emailPlaceholder: "name@example.com",
        gender: "الجنس",
        ageRange: "الفئة العمرية",
        select: "اختر",
        studyStatus: "الحالة الدراسية",
        attendedQuestion: "هل حضرت النسخة الأولى من Gaming+؟",
        step2: "الخطوة 2",
        daySelection: "اختيار الأيام",
        selectDays: "اختر الأيام التي ستحضرها",
        heardQuestion: "كيف سمعت عن الفعالية؟",
        submit: "تسجيل",
        submitting: "جارٍ الإرسال...",
        successTitle: "تم التسجيل بنجاح",
        successBody: "تم استلام تسجيلك. سجّل دخولك عشان تشوف تذكرتك.",
        registerAnother: "تسجيل مشارك آخر",
        chooseDays: "اختر الأيام",
        chooseSource: "اختر المصدر",
        allDays: `كل ${eventDates.length} أيام`,
        errorDay: "يرجى اختيار يوم واحد على الأقل.",
        errorHeard: "يرجى اختيار كيف سمعت عن الفعالية.",
        errorGender: "يرجى اختيار الجنس.",
        errorRequired: "يرجى إكمال الحقول المطلوبة.",
        errorEmailRequired: "البريد الإلكتروني مطلوب.",
        errorEmailVerify: "تعذر التحقق من البريد الإلكتروني. حاول مرة أخرى.",
        errorEmailUsed: "البريد الإلكتروني مرتبط بحساب. سجّل الدخول.",
      }
    : {
        accountPromptTitle: "Already have a Gaming+ account?",
        accountPromptBody:
          "Sign in to use your saved details and complete registration faster.",
        accountPromptCta: "If you have an account, sign in",
        badge: "Gaming+ Event",
        title: "Event Registration",
        intro:
          "Tell us a bit about you, pick the days you will attend, and let us know how you discovered the event. We will keep your spot ready.",
        dateRange: "Jun 28-31",
        daysCount: "4 days",
        eventWindow: "Event window",
        selectEveryDay: "Select every day you plan to attend.",
        selectedCountSuffix: "selected",
        signedIn: "Signed in",
        accountDetails: "Account details",
        accountDetailsBody:
          "These questions match the Gaming+ account form. Once you register, you will have an account ready.",
        registrationProgress: "Registration progress",
        accountDetailsShort: "Account details",
        ready: "Ready",
        required: "Required",
        addAccountInfo: "Add your account info",
        eventPreferences: "Event preferences",
        pickDaysAndSource: "Pick your days and source",
        selectedDays: "Selected days",
        heardFrom: "Heard from",
        step1: "Step 1",
        createAccount: "Create your account",
        firstName: "First name",
        lastName: "Last name",
        emailAddress: "Email address",
        emailPlaceholder: "name@example.com",
        gender: "Gender",
        ageRange: "Age range",
        select: "Select",
        studyStatus: "Study status",
        attendedQuestion: "Did you attend the first Gaming+ edition?",
        step2: "Step 2",
        daySelection: "Day selection",
        selectDays: "Select the days you will attend",
        heardQuestion: "Where did you hear about the event?",
        submit: "Register",
        submitting: "Submitting...",
        successTitle: "Registration successful",
        successBody: "We received your registration. Sign in to view your ticket.",
        registerAnother: "Register another attendee",
        chooseDays: "Choose days",
        chooseSource: "Choose a source",
        allDays: `All ${eventDates.length} days`,
        errorDay: "Please select at least one day.",
        errorHeard: "Please choose how you heard about the event.",
        errorGender: "Please select a gender.",
        errorRequired: "Please complete the required fields.",
        errorEmailRequired: "Email is required.",
        errorEmailVerify: "Unable to verify email. Please try again.",
        errorEmailUsed: "Email is used to an account. Sign in.",
      };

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
  const selectedDateLabels = eventDates
    .filter((date) => selectedDates.includes(date.id))
    .map((date) => `${date.icon} ${date.name}`);
  const selectedDateSummary =
    selectedDateLabels.length === 0
      ? copy.chooseDays
      : selectedDateLabels.length === eventDates.length
      ? copy.allDays
      : selectedDateLabels.join(isArabic ? "، " : ", ");
  const heardFromLabel =
    heardFromOptions.find((option) => option.value === heardFrom)?.label ??
    copy.chooseSource;
  const progressPercentLabel = isArabic
    ? `جاهزية ${progressPercent}%`
    : `${progressPercent}% ready`;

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
    const target = event.target as EventTarget | null;
    if (!(target instanceof HTMLInputElement || target instanceof HTMLSelectElement || target instanceof HTMLTextAreaElement)) {
      return;
    }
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
      nextErrors.dates = copy.errorDay;
    }

    if (!heardFrom) {
      nextErrors.heardFrom = copy.errorHeard;
    }

    if (!isSignedIn && !gender) {
      nextErrors.gender = copy.errorGender;
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setLocalError(copy.errorRequired);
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
      setLocalError(copy.errorEmailRequired);
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) {
      setLocalError(copy.errorEmailRequired);
      return;
    }

    if (!isSignedIn) {
      const { data, error: emailError } = await supabase
        .from("visitors")
        .select("email")
        .eq("email", normalizedEmail)
        .limit(1);

      if (emailError) {
        setLocalError(copy.errorEmailVerify);
        return;
      }

      if (data && data.length > 0) {
        setLocalError(copy.errorEmailUsed);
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
      className={`relative min-h-screen overflow-hidden text-white bg-subtle-glow ${typographyClass}`}
      style={rootStyle}
      dir={isArabic ? "rtl" : "ltr"}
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
                <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                  {copy.accountPromptTitle}
                </p>
                <p className="mt-2 text-sm text-white/75">
                  {copy.accountPromptBody}
                </p>
              </div>
              <button
                type="button"
                onClick={openAccountModal}
                className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:border-white/30 hover:bg-white/20"
              >
                {copy.accountPromptCta}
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
                {copy.badge}
              </div>

              <h1
                className="mt-4 text-3xl font-bold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-[var(--accent)] md:text-4xl"
                style={isArabic ? undefined : { fontFamily: "var(--font-gaming)" }}
              >
                {copy.title}
              </h1>

              <p className="mt-4 text-sm text-white/70 md:text-base">
                {copy.intro}
              </p>

              <div className="mt-5 flex flex-wrap gap-2 text-[11px] uppercase tracking-[0.2em] text-white/60">
                <span className="rounded-full border border-white/10 bg-black/40 px-3 py-1">
                  {copy.dateRange}
                </span>
                <span className="rounded-full border border-white/10 bg-black/40 px-3 py-1">
                  {copy.daysCount}
                </span>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <div className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-[#24101d]/90 via-[#150a13]/95 to-[#0f070d]/95 p-4 shadow-[0_20px_70px_-50px_rgba(236,1,68,0.35)]">
              <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#ec0144]/35 to-transparent" />
              <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                {copy.eventWindow}
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2">
                {eventDates.map((date) => (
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
                <span>{copy.selectEveryDay}</span>
                <span className="rounded-full border border-white/10 bg-black/40 px-2 py-1 text-[11px] font-semibold text-white/70">
                  {selectedDates.length}/{eventDates.length} {copy.selectedCountSuffix}
                </span>
              </div>
            </div>

            {isSignedIn ? (
              <div className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-[#24101d]/90 via-[#150a13]/95 to-[#0f070d]/95 p-4 shadow-[0_20px_70px_-50px_rgba(236,1,68,0.35)]">
                <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#ec0144]/35 to-transparent" />
                <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                  {copy.signedIn}
                </p>
                <p className="mt-2 text-sm font-semibold text-white">{displayName}</p>
                <p className="text-xs text-white/60">{accountProfile?.email}</p>
              </div>
            ) : (
              <div className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-[#24101d]/90 via-[#150a13]/95 to-[#0f070d]/95 p-4 shadow-[0_20px_70px_-50px_rgba(236,1,68,0.35)]">
                <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#ec0144]/35 to-transparent" />
                <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                  {copy.accountDetails}
                </p>
                <p className="mt-2 text-sm text-white/70">
                  {copy.accountDetailsBody}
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
                    <span>{copy.registrationProgress}</span>
                    <span className="text-[11px] font-semibold text-white/70">
                      {progressPercentLabel}
                    </span>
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
                        <span>{copy.accountDetailsShort}</span>
                        <span className={stepOneComplete ? "text-emerald-200" : "text-white/50"}>
                          {stepOneComplete ? copy.ready : copy.required}
                        </span>
                      </div>
                      <p className="mt-2 text-xs text-white/70">
                        {isSignedIn ? copy.signedIn : copy.addAccountInfo}
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-black/30 px-3 py-2">
                      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-white/50">
                        <span>{copy.eventPreferences}</span>
                        <span className={stepTwoComplete ? "text-emerald-200" : "text-white/50"}>
                          {stepTwoComplete ? copy.ready : copy.required}
                        </span>
                      </div>
                      <p className="mt-2 text-xs text-white/70">{copy.pickDaysAndSource}</p>
                    </div>
                  </div>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-white/10 bg-black/30 px-3 py-2">
                      <p className="text-[11px] uppercase tracking-[0.2em] text-white/50">
                        {copy.selectedDays}
                      </p>
                      <p className="mt-2 text-xs font-semibold text-white/80">{selectedDateSummary}</p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-black/30 px-3 py-2">
                      <p className="text-[11px] uppercase tracking-[0.2em] text-white/50">
                        {copy.heardFrom}
                      </p>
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
                          <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                            {copy.step1}
                          </p>
                          <h2 className="text-lg font-semibold text-white">{copy.createAccount}</h2>
                        </div>
                      </div>
                      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-white/60">
                        {copy.required}
                      </span>
                    </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <TextInput label={copy.firstName} name="firstName" required />
                  <TextInput label={copy.lastName} name="lastName" required />
                </div>

                <TextInput
                  label={copy.emailAddress}
                  name="email"
                  type="email"
                  required
                  placeholder={copy.emailPlaceholder}
                />

                <div className="space-y-3">
                  <label className="text-xs uppercase tracking-[0.2em] text-white/60">
                    {copy.gender}
                    <span className="text-red-500 ml-1">*</span>
                  </label>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {genderOptions.map((option) => {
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
                      {copy.ageRange}
                      <span className="text-red-500 ml-1">*</span>
                    </label>
                    <select
                      name="age"
                      required
                      className="w-full rounded-2xl border border-white/15 bg-black/50 px-4 py-3 text-sm text-white outline-none transition focus:border-primary-pink/60 focus:ring-2 focus:ring-primary-pink/30"
                    >
                      <option value="">{copy.select}</option>
                      {ageOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-[0.2em] text-white/60">
                      {copy.studyStatus}
                      <span className="text-red-500 ml-1">*</span>
                    </label>
                    <select
                      name="study"
                      required
                      className="w-full rounded-2xl border border-white/15 bg-black/50 px-4 py-3 text-sm text-white outline-none transition focus:border-primary-pink/60 focus:ring-2 focus:ring-primary-pink/30"
                    >
                      <option value="">{copy.select}</option>
                      {studyOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-[0.2em] text-white/60">
                    {copy.attendedQuestion}
                    <span className="text-red-500 ml-1">*</span>
                  </label>
                  <select
                    name="attended"
                    required
                    className="w-full rounded-2xl border border-white/15 bg-black/50 px-4 py-3 text-sm text-white outline-none transition focus:border-primary-pink/60 focus:ring-2 focus:ring-primary-pink/30"
                  >
                    <option value="">{copy.select}</option>
                    {attendedOptions.map((option) => (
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
                    <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                      {copy.step2}
                    </p>
                    <h2 className="text-lg font-semibold text-white">{copy.eventPreferences}</h2>
                  </div>
                </div>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-white/60">
                  {copy.required}
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-white/60">
                  <span>{copy.daySelection}</span>
                  <span className="rounded-full border border-primary-pink/30 bg-primary-pink/10 px-2 py-1 text-[11px] font-semibold text-white/80 shadow-[0_10px_24px_-14px_rgba(236,1,68,0.6)]">
                    {selectedDates.length}/{eventDates.length} {copy.selectedCountSuffix}
                  </span>
                </div>
                <HackathonPicker
                  name="dates"
                  items={eventDates}
                  onChange={(dates) => {
                    setSelectedDates(dates);
                    setFieldErrors((prev) => ({ ...prev, dates: undefined }));
                    setLocalError(null);
                  }}
                  label={copy.selectDays}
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
                  {copy.heardQuestion}
                  <span className="text-red-500 ml-1">*</span>
                </label>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {heardFromOptions.map((option) => {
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
                {loading ? copy.submitting : copy.submit}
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
                style={isArabic ? undefined : { fontFamily: "var(--font-gaming)" }}
              >
                {copy.successTitle}
              </h3>
              <p className="mt-3 text-sm text-white/70">
                {copy.successBody}
              </p>
              <button
                type="button"
                className="mt-6 w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:border-white/30"
                onClick={() => window.location.reload()}
              >
                {copy.registerAnother}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
