'use client';

import TextInput from "./TextInput";

export type Member = { id: number };

type Props = {
  members: Member[];
  onAdd: () => void;
};

export default function TeamMembers({ members, onAdd }: Props) {
  return (
    <section className="space-y-8 w-full">
      <p className="text-white/80">Add Team Members:</p>

      {members.map((m, index) => (
        <div
          key={m.id}
          className="space-y-6 pb-6 last:border-b-0 last:pb-0"
        >
          <p className="text-sm text-white/60">Team Member {index + 1}</p>

          <TextInput
            label="Full name"
            name={`member_${index + 1}_name`}
            required={index === 0}
          />

          <TextInput
            label="email@gmail"
            name={`member_${index + 1}_email`}
            type="email"
            required={index === 0}
          />

          <TextInput
            label="Role (optional)"
            name={`member_${index + 1}_role`}
          />
        </div>
      ))}

      <div className="pt-2">
        <button
          type="button"
          onClick={onAdd}
          className="h-11 px-6 rounded-xl bg-gradient-to-r from-fuchsia-500 to-rose-500 text-white text-sm font-medium hover:opacity-95 active:opacity-90"
        >
          Add Another Member
        </button>
      </div>
    </section>
  );
}
