'use client';

import { useState } from "react";
import TextInput from "./TextInput";

type Member = {
  id: number;
};

export default function TeamMembers() {
  const [members, setMembers] = useState<Member[]>([{ id: 1 }]);

  const addMember = () => {
    setMembers((prev) => [...prev, { id: prev.length + 1 }]);
  };

  return (
    <section className="space-y-8 w-full">
      <p className="text-white/80">Add Team Members:</p>

      {members.map((member, index) => (
        <div key={member.id} className="space-y-6">
          <p className="text-sm text-white/60">
            Team Member {index + 1}
          </p>

          <TextInput
            label="Full name"
            name={`member_${index}_fullName`}
            required={index === 0}
          />

          <TextInput
            label="Email"
            name={`member_${index}_email`}
            type="email"
            required={index === 0}
          />

          <TextInput
            label="Role (optional)"
            name={`member_${index}_role`}
          />
        </div>
      ))}

      <button
        type="button"
        onClick={addMember}
        className="h-11 px-6 rounded-xl bg-gradient-to-r from-fuchsia-500 to-rose-500 text-white text-sm font-medium"
      >
        Add Another Member
      </button>
    </section>
  );
}
