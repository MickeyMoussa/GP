'use client';

import clsx from "clsx";

type Props = {
  value: string | null;
  onChange: (value: string) => void;
  error?: string | null;
};

export default function TeamStatus({ value, onChange, error }: Props) {
  return (
    <section>
      <div className={clsx("input-underline", error && "input-underline--error")}>
        <p className="text-white/80 mb-3">
          Do you already have a team or need one?
        </p>

        <div className="flex flex-col md:flex-row md:flex-wrap gap-3 md:gap-6 text-sm text-white/80">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              value="have"
              checked={value === "have"}
              onChange={() => onChange("have")}
              className="accent-fuchsia-500"
            />
            <span>Yes, I already have a team</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              value="need"
              checked={value === "need"}
              onChange={() => onChange("need")}
              className="accent-fuchsia-500"
            />
            <span>No, I need a team</span>
          </label>
        </div>
      </div>

      {error && <div className="input-error-text mt-1">{error}</div>}
    </section>
  );
}
