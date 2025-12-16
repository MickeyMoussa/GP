'use client';

import TextInput from "./TextInput";

type Props = {
  membersCount: number;
  onAddMember: () => void;
};

export default function HackathonMembers({ membersCount, onAddMember }: Props) {
  const membersArray = Array.from({ length: membersCount }, (_, i) => i);

  return (
    <section className="space-y-6">
      <div className="space-y-6">
        {membersArray.map((index) => (
          <div
            key={index}
            className="space-y-4 pt-6 border-t border-white/10 first:border-t-0 first:pt-0"
          >
            <p className="text-sm font-semibold text-white/80">
              Team Member {index + 1} {index === 3 && "(optional)"}
            </p>

            <div className="grid gap-5 sm:grid-cols-2">
              <TextInput
                label="Full Name"
                name={`member_${index + 1}_full_name`}
                required={index < 3}
              />

              <TextInput
                label="Student ID (KFUPM, if applicable)"
                name={`member_${index + 1}_student_id`}
              />

              <TextInput
                label="National ID (if not KFUPM student)"
                name={`member_${index + 1}_national_id`}
              />

              <TextInput
                label="Personal Email"
                name={`member_${index + 1}_personal_email`}
                type="email"
                required={index < 3}
              />

              <TextInput
                label="KFUPM Email (if applicable)"
                name={`member_${index + 1}_kfupm_email`}
                type="email"
              />

              <TextInput
                label="Mobile Number"
                name={`member_${index + 1}_mobile`}
                type="tel"
              />

              <TextInput
                label="School / University (if not KFUPM)"
                name={`member_${index + 1}_school`}
              />

              <TextInput
                label="Student Standing / Year"
                name={`member_${index + 1}_standing`}
              />
            </div>
          </div>
        ))}
      </div>

      {membersCount < 4 && (
        <div className="flex justify-start">
          <button
            type="button"
            onClick={onAddMember}
            className="h-11 px-6 rounded-xl bg-gradient-to-r from-[#ec0144] to-[#cb01b6] text-white text-sm font-semibold hover:opacity-95 active:opacity-90 shadow-lg shadow-primary-pink/20"
          >
            Add another member
          </button>
        </div>
      )}
    </section>
  );
}
