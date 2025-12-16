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
      <p className="text-white/80">Add Team Members:</p>

      {membersArray.map((index) => (
        <div key={index} className="space-y-4 pt-2 border-t border-white/10 first:border-t-0 first:pt-0">
          <p className="text-sm text-white/60">
            Team Member {index + 1}
            {index === 3 && " (optional)"}
          </p>

          <TextInput
            label="Full Name"
            name={`member_${index + 1}_full_name`}
            required={index === 0}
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
            required={index === 0}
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
      ))}

      {membersCount < 4 && (
        <button
          type="button"
          onClick={onAddMember}
          className="h-11 px-6 rounded-xl bg-gradient-to-r from-fuchsia-500 to-rose-500 text-white text-sm font-medium hover:opacity-95 active:opacity-90"
        >
          Add Another Member
        </button>
      )}
    </section>
  );
}
