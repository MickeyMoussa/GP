'use client';

import { useEffect, useState } from "react";
import clsx from "clsx";
import { Track } from "@/components/types/Track";

type Props = {
  items: Track[];
  name: string;
  onChange?: (ids: string[]) => void;
};

export default function HackathonPicker({
  items,
  name,
  onChange,
}: Props) {
  const [selected, setSelected] = useState<string[]>([]);

  const toggleSelect = (id: string) => {
    setSelected((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id]
    );
  };

  useEffect(() => {
    onChange?.(selected);
  }, [selected, onChange]);

  return (
    <section className="space-y-4">
      <p className="text-sm text-white/70">
        Choose the competition
        <span className="text-red-500 ml-1">*</span>
      </p>

      {/* hidden inputs */}
      {selected.map((id) => (
        <input key={id} type="hidden" name={name} value={id} />
      ))}

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {items.map((item) => {
          const isActive = selected.includes(item.id);

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleSelect(item.id)}
              className={clsx(
                `
                relative h-28 rounded-2xl
                flex flex-col items-center justify-center gap-2
                text-sm transition-all duration-300
                border
                `,
                isActive
                  ? `
                    border-fuchsia-500
                    bg-fuchsia-500/10
                    ring-2 ring-fuchsia-500/40
                  `
                  : `
                    border-white/10
                    hover:border-white/30
                    hover:bg-white/5
                  `
              )}
            >
              <span className="text-2xl">{item.icon}</span>
              <span className="text-white/80 text-center">
                {item.name}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
