'use client';

import { FormEvent, useState } from "react";

import TextInput from "@/features/competition/components/TextInput";
import Checkbox from "@/features/competition/components/Checkbox";
import SubmitButton from "@/features/competition/components/SubmitButton";
import HackathonPicker from "@/features/competition/components/HackathonPicker";
import PhoneInput from "@/features/competition/components/PhoneInput";
import SubmissionSuccess from "@/features/competition/components/SubmissionSuccess";

import { EVENT_DATES } from "@/features/competition/constants/eventDates";

type EventRegistrationData = {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  dates: string[];
  accessibility?: string;
};

type Props = {
  onSubmit: (data: EventRegistrationData) => void;
  loading: boolean;
  error?: string | null;
  success?: boolean;

  initialData?: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  };


};

export default function EventRegistrationForm({
  onSubmit,
  loading,
  error,
  success,
  initialData,
}: Props) {
  const [selectedDates, setSelectedDates] = useState<string[]>([]);
  const [localError, setLocalError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLocalError(null);

    if (selectedDates.length === 0) {
      setLocalError("Please select at least one date.");
      return;
    }

    const formData = new FormData(e.currentTarget);

    const phone =
  String(formData.get("countryCode") || "") +
  String(formData.get("phoneNumber") || "");

    const phoneDigits = phone.replace(/\D/g, "");

    if (!/^\d{12}$/.test(phoneDigits)) {
    setLocalError("Phone number must be exactly 9 digits.");
    return;
    }
;

    const data: EventRegistrationData = {
      firstName: String(formData.get("firstName") || ""),
      lastName: String(formData.get("lastName") || ""),
      email: String(formData.get("email") || ""),
      phone: phone || undefined,
      dates: selectedDates,
      accessibility: String(formData.get("accessibility") || ""),
    };

    onSubmit(data);
  };

  return (
    <main className="min-h-screen bg-[#050505] flex items-center justify-center px-4 py-12">
      <form
        onSubmit={handleSubmit}
className="
       w-full max-w-4xl
  rounded-[28px]
  p-8 md:p-10
  space-y-8

  bg-gradient-to-b
  from-[#3a1022]
  via-[#2a0f1e]
  to-[#12060c]

  border border-white/10
  backdrop-blur-xl

  ring-1 ring-fuchsia-500/20

  shadow-[0_20px_80px_rgba(0,0,0,0.8),0_0_60px_rgba(192,38,211,0.25)]"
       >
        <h1
          className="text-2xl md:text-3xl font-bold tracking-wider"
          style={{ fontFamily: "var(--font-gaming)" }}
        >
          Event Registration
        </h1>

        {(error || localError) && (
          <p className="text-red-500 text-sm">
            {localError || error}
          </p>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          <TextInput label="First Name" name="firstName" required
          defaultValue={initialData?.firstName} />
          <TextInput label="Last Name" name="lastName" required
          defaultValue={initialData?.lastName} />
        </div>

        <TextInput
          label="Email Address"
          name="email"
          type="email"
          required
          placeholder="example@email.com"
          defaultValue={initialData?.email}
        />

        <PhoneInput required/>

        {/* Dates Picker */}
        <HackathonPicker
          name="dates"
          items={EVENT_DATES}
          onChange={setSelectedDates}
        />

        <TextInput
          label="Accessibility needs or special requirements"
          name="accessibility"
          placeholder="Optional"
        />

        <Checkbox
          name="consent"
          required
          label="I agree to the event’s terms & conditions and privacy policy"
        />

        <SubmitButton disabled={loading}>
          {loading ? "Submitting..." : "Register"}
        </SubmitButton>
      </form>
{success && (
  <SubmissionSuccess
    onClose={() => {
      window.location.reload(); // يرجع للفورم
    }}
  />
)}
    </main>
  );
}
