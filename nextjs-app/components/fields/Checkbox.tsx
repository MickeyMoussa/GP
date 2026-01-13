'use client';

type Props = {
  label: React.ReactNode;
  name?: string;
  required?: boolean;
};

export default function Checkbox({ label, name, required }: Props) {
  return (
    <label className="flex items-center gap-3 text-sm text-white/80 select-none">
      <input
        type="checkbox"
        name={name}
        required={required}
        className="h-4 w-4 accent-fuchsia-500"
      />
      <span>{label}</span>
    </label>
  );
}
