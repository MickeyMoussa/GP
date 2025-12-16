'use client';

import { useState } from "react";
import clsx from "clsx";

import TextInput from "./fields/TextInput";
import PhoneInput from "./fields/PhoneInput";
import DateCard from "./fields/DateCard";
import Checkbox from "./fields/Checkbox";
import SubmitButton from "./fields/SubmitButton";
import SuccessMessage from "./fields/SuccessMessage";

type DateItem = { id: string; lines: string[] };

const DATES: DateItem[] = [
  { id: "d1", lines: ["27 sep 2025", "8:00 am – 2:55 pm"] },
  { id: "d2", lines: ["28 sep 2025", "8:00 am – 2:55 pm"] },
  { id: "d3", lines: ["29 sep 2025", "8:00 am – 2:55 pm"] },
  { id: "d4", lines: ["30 sep 2025", "8:00 am – 2:55 pm"] },
];

export default function EventRegistrationForm() {
  const [selectedDates, setSelectedDates] = useState<string[]>([]);
  const [dateError, setDateError] = useState<string | null>(null);

  // حالة إظهار شاشة النجاح
  const [submitted, setSubmitted] = useState(false);

  const toggleDate = (id: string) => {
    setSelectedDates((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
    setDateError(null);
  };

  // النسخة الحالية: بدون API، فقط تعرض شاشة النجاح
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (selectedDates.length === 0) {
      setDateError("Please select at least one date.");
      return;
    }

    // مستقبلاً تقدرين ترجعين تشغلين الكود اللي تحت (مع Supabase أو API)
    /*
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries());

    const payload = {
      firstName: data.firstName as string,
      lastName: data.lastName as string,
      email: data.email as string,
      phone: data.phone as string,
      notes: (data.notes as string) || "",
      dates: selectedDates,
      agreed: data["terms"] === "on" || true,
    };

    const res = await fetch("/api/event-registration", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      alert("Something went wrong, please try again.");
      return;
    }

    alert("Registered successfully ");
    */

    // حالياً فقط نعتبره ناجح ونظهر شاشة النجاح
    setSubmitted(true);
  };

  // لو تم التسليم → نعرض شاشة النجاح بدال الفورم
  if (submitted) {
    return (
      <main className="min-h-screen bg-black text-white px-4 py-8 flex justify-center items-center">
        <SuccessMessage
          title="Registration completed!"
          message="Your event registration has been received. You’ll get a confirmation email soon."
          onReset={() => {
            setSubmitted(false);
            setSelectedDates([]);
            setDateError(null);
          }}
        />
      </main>
    );
  }

  // شاشة الفورم الأساسية
  return (
    <main className="min-h-screen bg-black text-white px-4 py-8 flex justify-center">
      <form
        dir="ltr"
        onSubmit={onSubmit}
        className="w-full max-w-4xl glass-box rounded-3xl p-6 md:p-10 space-y-8"
      >
        <h1 className="text-2xl md:text-3xl font-semibold">
          Event Registration
        </h1>

        {/* First & Last name */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <TextInput label="First name" name="firstName" required />
          <TextInput label="Last name" name="lastName" required />
        </div>

        {/* Email & Phone */}
        <TextInput label="Email" type="email" name="email" required />
        <PhoneInput required />

        {/* Dates (multi-select) */}
        <section>
          <div
            className={clsx(
              "input-underline",
              dateError && "input-underline--error"
            )}
          >
            <label className="block text-sm text-white/80 mb-3">
              Which date(s) will you attend?
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {DATES.map((d) => (
                <DateCard
                  key={d.id}
                  id={d.id}
                  lines={d.lines}
                  selected={selectedDates.includes(d.id)}
                  onToggle={toggleDate}
                />
              ))}
            </div>
          </div>

          {dateError && (
            <div className="input-error-text mt-1">
              Please select at least one date.
            </div>
          )}
        </section>

        {/* Hidden fields لو حبيتي تحتفظي بها لاحقاً */}
        {selectedDates.map((id) => (
          <input key={id} type="hidden" name="selectedDates[]" value={id} />
        ))}

        <div className="input-underline">
          <textarea
            rows={2}
            className="w-full bg-transparent outline-none py-2 placeholder-white/40 resize-y text-left"
            name="notes"
            placeholder="Do you have any accessibility needs or special requirements? (optional)"
          />
        </div>

        <Checkbox
          required
          label={
            <>
              I agree to the event’s terms &amp; conditions / privacy policy.
            </>
          }
        />

        <SubmitButton>Register</SubmitButton>
      </form>
    </main>
  );
}


