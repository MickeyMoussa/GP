'use client';

import { useEffect, useRef, useState, type ReactNode } from "react";
import clsx from "clsx";
import { Track } from "@/components/types/Track";

type Props = {
  items: Track[];
  name: string;
  onChange?: (ids: string[]) => void;
  selectedIds?: string[];
  label?: string;
  required?: boolean;
  labelClassName?: string;
  gridClassName?: string;
  itemClassName?: string;
  activeClassName?: string;
  inactiveClassName?: string;
  iconClassName?: string;
  nameClassName?: string;
  disabledIds?: string[];
  getItemBadge?: (item: Track, isActive: boolean) => ReactNode;
};

export default function HackathonPicker({
  items,
  name,
  onChange,
  selectedIds,
  label,
  required = true,
  labelClassName,
  gridClassName,
  itemClassName,
  activeClassName,
  inactiveClassName,
  iconClassName,
  nameClassName,
  disabledIds,
  getItemBadge,
}: Props) {
  const isControlled = selectedIds !== undefined;
  const [internalSelected, setInternalSelected] = useState<string[]>(
    () => selectedIds ?? []
  );
  const selected = isControlled ? selectedIds ?? [] : internalSelected;
  const onChangeRef = useRef(onChange);

  const updateSelected = (updater: (prev: string[]) => string[]) => {
    if (isControlled) {
      const next = updater(selectedIds ?? []);
      onChangeRef.current?.(next);
      return;
    }
    setInternalSelected((prev) => {
      const next = updater(prev);
      onChangeRef.current?.(next);
      return next;
    });
  };

  const toggleSelect = (id: string) => {
    updateSelected((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id]
    );
  };

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  return (
    <section className="space-y-4">
      <p className={clsx("text-sm text-white/70", labelClassName)}>
        {label ?? "Choose the competition"}
        {required && <span className="text-red-500 ml-1">*</span>}
      </p>

      {/* hidden inputs */}
      {selected.map((id) => (
        <input key={id} type="hidden" name={name} value={id} />
      ))}

      <div className={clsx("grid grid-cols-2 sm:grid-cols-3 gap-4", gridClassName)}>
        {items.map((item) => {
          const isActive = selected.includes(item.id);
          const isDisabled = disabledIds?.includes(item.id) ?? false;

          const activeClasses =
            activeClassName ??
            `
                    border-fuchsia-500
                    bg-fuchsia-500/10
                    ring-2 ring-fuchsia-500/40
                  `;
          const inactiveClasses =
            inactiveClassName ??
            `
                    border-white/10
                    hover:border-white/30
                    hover:bg-white/5
                  `;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                if (!isDisabled) toggleSelect(item.id);
              }}
              disabled={isDisabled}
              className={clsx(
                `
                relative h-28 rounded-2xl
                flex flex-col items-center justify-center gap-2
                text-sm transition-all duration-300
                border
                `,
                itemClassName,
                isActive ? activeClasses : inactiveClasses,
                isDisabled && "opacity-50 cursor-not-allowed"
              )}
            >
              <span className={clsx("text-2xl", iconClassName)}>{item.icon}</span>
              <span className={clsx("text-white/80 text-center", nameClassName)}>
                {item.name}
              </span>
              {getItemBadge && (
                <div className="pointer-events-none absolute inset-0">
                  {getItemBadge(item, isActive)}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
