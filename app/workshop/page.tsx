'use client';

import { useState } from "react";
import clsx from "clsx";

import HackathonPicker from "@/components/fields/HackathonPicker";
import DateCard from "@/components/fields/DateCard";
import TextInput from "@/components/fields/TextInput";
import Checkbox from "@/components/fields/Checkbox";
import SubmitButton from "@/components/fields/SubmitButton";

const WORKSHOPS = [
  { id: "w1", icon: "🎮", name: "Gameplay" },
  { id: "w2", icon: "🎨", name: "Art & UI" },
  { id: "w3", icon: "🧠", name: "AI / ML" },
  { id: "w4", icon: "🛠️", name: "Tools" },
];

type DateItem = { id: string; lines: string[] };

const DATES: DateItem[] = [
  { id: "d1", lines: ["27 sep 2025", "8:00 am – 2:55 pm"] },
  { id: "d2", lines: ["28 sep 2025", "8:00 am – 2:55 pm"] },
  { id: "d3", lines: ["29 sep 2025", "8:00 am – 2:55 pm"] },
  { id: "d4", lines: ["30 sep 2025", "8:00 am – 2:55 pm"] },
];

export default function WorkshopPage() {
  const [workshop, setWorkshop] = useState<string | null>(null);
  const [workshopError, setWorkshopError] = useState<string | null>(null);

  const [selectedDates, setSelectedDates] = useState<string[]>([]);
  const [dateError, setDateError] = useState<string | null>(null);

  const toggleDate = (id: string) => {
    setSelectedDates((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
    setDateError(null);
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    let hasError = false;

    if (!workshop) {
      setWorkshopError("Please choose a workshop.");
      hasError = true;
    }

    if (selectedDates.length === 0) {
      setDateError("Please select at least one date.");
      hasError = true;
    }

    if (hasError) return;

    const fd = new FormData(e.currentTarget);
    fd.append("workshop", workshop!);
    fd.append("dates", JSON.stringify(selectedDates));

    alert(
      "Workshop registration submitted ✅\n\n" +
        JSON.stringify(Object.fromEntries(fd.entries()), null, 2)
    );
  };

  return (
    <main className="min-h-screen bg-black text-white px-4 py-8 flex justify-center">
      <form
        dir="ltr"
        onSubmit={onSubmit}
        className="w-full max-w-4xl glass-box rounded-3xl p-6 md:p-10 space-y-8"
      >
        <h1 className="text-2xl md:text-3xl font-semibold">
          Workshop Registration
        </h1>

        <HackathonPicker
          hackathons={WORKSHOPS}
          selected={workshop}
          onSelect={(id) => {
            setWorkshop(id);
            setWorkshopError(null);
          }}
          error={workshopError}
          title="Choose the workshop"
        />

        <section>
          <div
            className={clsx(
              "input-underline",
              dateError && "input-underline--error"
            )}
          >
            <label className="block text-sm text-white/80 mb-3">
              Select date(s) you’ll attend
            </label>

            <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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

        <TextInput
          label="Email for confirmation"
          type="email"
          name="email"
          required
        />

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
            <>I agree to the event’s terms &amp; conditions / privacy policy.</>
          }
        />

        <SubmitButton>Register</SubmitButton>
      </form>
    </main>
  );
}
