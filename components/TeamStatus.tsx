'use client';

type Option = {
  label: string;
  value: string;
};

type Props = {
  name: string;
  title: string;
  value: string | null;
  onChange: (value: string) => void;
  options: Option[];
};

export default function TeamStatus({
  name,
  title,
  value,
  onChange,
  options,
}: Props) {
  return (
    <section className="space-y-3">
      <p className="text-white/80">
        {title}
        <span className="text-red-500 ml-1">*</span>
      </p>

      <div className="flex flex-col md:flex-row gap-4 text-sm text-white/80">
        {options.map((opt) => (
          <label
            key={opt.value}
            className="flex items-center gap-2 cursor-pointer"
          >
            <input
              type="radio"
              name={name}
              value={opt.value}
              checked={value === opt.value}
              onChange={() => onChange(opt.value)}
              className="accent-fuchsia-500"
            />
            <span>{opt.label}</span>
          </label>
        ))}
      </div>
    </section>
  );
}
