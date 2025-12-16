'use client';

type Props = {
  label?: string;
  name?: string;
  rows?: number;
  placeholder?: string;
};

export default function NotesInput({
  label,
  name = "notes",
  rows = 1,
  placeholder,
}: Props) {
  return (
    <div className="input-underline">
      {label && (
        <label className="block text-sm text-white/80 mb-2">
          {label}
        </label>
      )}

      <textarea
        name={name}
        rows={rows}
        placeholder={placeholder}
        className="notes-input w-full bg-transparent outline-none text-left placeholder-white/40 resize-none"
      />
    </div>
  );
}


