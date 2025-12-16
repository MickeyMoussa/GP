'use client';

import TextInput from "./TextInput";

export default function EmergencyInput() {
  return (
    <TextInput
      label="Emergency contact"
      name="emergencyContact"
      required
    />
  );
}
