"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import MinimalNavBar from "@/components/MinimalNavBar";
import { supabase } from "@/lib/supabase";

type DayCapacityRow = {
  day_code: string;
  capacity: number;
  booked: number;
};

type CapacityDrafts = Record<string, string>;

const formatDayLabel = (code: string) => code.replace("_", " ").toUpperCase();

export default function AngerAngerLaboboSalmanPage() {
  const [rows, setRows] = useState<DayCapacityRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);
  const [savingAll, setSavingAll] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [drafts, setDrafts] = useState<CapacityDrafts>({});

  const sortedRows = useMemo(
    () => [...rows].sort((a, b) => a.day_code.localeCompare(b.day_code)),
    [rows]
  );
  const totals = useMemo(() => {
    const totalBooked = rows.reduce((sum, row) => sum + row.booked, 0);
    const totalCapacity = rows.reduce((sum, row) => sum + row.capacity, 0);
    return { totalBooked, totalCapacity };
  }, [rows]);

  const loadCapacity = useCallback(async () => {
    setLoading(true);
    setError(null);
    const { data, error: fetchError } = await supabase
      .from("day_capacity")
      .select("day_code, capacity, booked")
      .order("day_code", { ascending: true });

    if (fetchError) {
      setError("Failed to load day capacity.");
    } else if (data) {
      setRows(data as DayCapacityRow[]);
      const nextDrafts: CapacityDrafts = {};
      data.forEach((row) => {
        nextDrafts[row.day_code] = String(row.capacity);
      });
      setDrafts(nextDrafts);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      void loadCapacity();
    }, 0);
    return () => clearTimeout(timeoutId);
  }, [loadCapacity]);

  const handleCapacityChange = (dayCode: string, value: string) => {
    if (!/^\d*$/.test(value)) return;
    setDrafts((prev) => ({ ...prev, [dayCode]: value }));
  };

  const handleSave = async (row: DayCapacityRow) => {
    const rawValue = drafts[row.day_code];
    const nextCapacity = Number(rawValue);

    if (!Number.isFinite(nextCapacity) || nextCapacity <= 0) {
      setError("Capacity must be a positive number.");
      return;
    }

    if (nextCapacity < row.booked) {
      setError("Capacity cannot be below booked.");
      return;
    }

    setSaving(row.day_code);
    setError(null);

    const { error: updateError } = await supabase
      .from("day_capacity")
      .update({ capacity: nextCapacity })
      .eq("day_code", row.day_code);

    if (updateError) {
      setError("Failed to update capacity.");
    } else {
      await loadCapacity();
    }

    setSaving(null);
  };

  const handleSaveAll = async () => {
    setError(null);
    const updates: DayCapacityRow[] = [];

    for (const row of rows) {
      const rawValue = drafts[row.day_code];
      const nextCapacity = Number(rawValue);

      if (!Number.isFinite(nextCapacity) || nextCapacity <= 0) {
        setError("Capacity must be a positive number.");
        return;
      }

      if (nextCapacity < row.booked) {
        setError("Capacity cannot be below booked.");
        return;
      }

      updates.push({ ...row, capacity: nextCapacity });
    }

    setSavingAll(true);

    for (const row of updates) {
      const { error: updateError } = await supabase
        .from("day_capacity")
        .update({ capacity: row.capacity })
        .eq("day_code", row.day_code);

      if (updateError) {
        setSavingAll(false);
        setError("Failed to update capacity.");
        return;
      }
    }

    await loadCapacity();
    setSavingAll(false);
  };

  const [bulkCapacity, setBulkCapacity] = useState("");

  const handleBulkChange = (value: string) => {
    if (!/^\d*$/.test(value)) return;
    setBulkCapacity(value);
  };

  const applyBulkCapacity = () => {
    const nextCapacity = Number(bulkCapacity);
    if (!Number.isFinite(nextCapacity) || nextCapacity <= 0) {
      setError("Capacity must be a positive number.");
      return;
    }

    const nextDrafts: CapacityDrafts = {};
    rows.forEach((row) => {
      nextDrafts[row.day_code] = String(nextCapacity);
    });
    setDrafts((prev) => ({ ...prev, ...nextDrafts }));
  };

  const handleBulkSave = async () => {
    const nextCapacity = Number(bulkCapacity);
    if (!Number.isFinite(nextCapacity) || nextCapacity <= 0) {
      setError("Capacity must be a positive number.");
      return;
    }

    for (const row of rows) {
      if (nextCapacity < row.booked) {
        setError("Capacity cannot be below booked.");
        return;
      }
    }

    setSavingAll(true);
    setError(null);

    for (const row of rows) {
      const { error: updateError } = await supabase
        .from("day_capacity")
        .update({ capacity: nextCapacity })
        .eq("day_code", row.day_code);

      if (updateError) {
        setSavingAll(false);
        setError("Failed to update capacity.");
        return;
      }
    }

    await loadCapacity();
    setSavingAll(false);
  };

  return (
    <main className="min-h-screen bg-subtle-glow text-white">
      <div className="fixed inset-0 bg-main-gradient z-0" />
      <div className="fixed inset-0 z-0 bg-[radial-gradient(circle_at_20%_20%,rgba(236,1,68,0.22),transparent_45%),radial-gradient(circle_at_80%_10%,rgba(203,1,182,0.2),transparent_50%),radial-gradient(circle_at_60%_80%,rgba(236,1,68,0.18),transparent_55%)]" />
      <MinimalNavBar />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 pt-28 pb-16">
        <header className="mb-10 space-y-6">
          <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.35em] text-white/70">
            Admin Console
            <span className="h-1 w-10 rounded-full bg-gradient-to-r from-[#ec0144] via-[#cb01b6] to-[#ec0144]" />
          </div>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h1
                className="text-3xl sm:text-4xl font-black text-white"
                style={{ fontFamily: "var(--font-gaming)" }}
              >
                Day Capacity Control
              </h1>
              <p className="mt-3 max-w-xl text-white/70">
                Review booked tickets and adjust capacity per day.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-center">
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/50">
                  Total Booked
                </p>
                <p className="text-2xl font-bold text-white">
                  {totals.totalBooked}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-center">
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/50">
                  Total Capacity
                </p>
                <p className="text-2xl font-bold text-white">
                  {totals.totalCapacity}
                </p>
              </div>
              <button
                type="button"
                className="h-12 rounded-2xl bg-gradient-to-r from-[#ec0144] via-[#ff1a6b] to-[#cb01b6] px-5 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-[0_18px_45px_-25px_rgba(236,1,68,0.7)] transition hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed"
                disabled={savingAll || loading}
                onClick={handleSaveAll}
              >
                {savingAll ? "Saving..." : "Save All"}
              </button>
            </div>
          </div>
        </header>

        {error && (
          <div className="mb-6 rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            {error}
          </div>
        )}

        <div className="grid gap-6">
          {loading ? (
            <div className="rounded-3xl border border-white/10 bg-black/40 px-6 py-10 text-sm text-white/70">
              Loading...
            </div>
          ) : (
            sortedRows.map((row) => {
              const ratio = row.capacity ? row.booked / row.capacity : 0;
              const percent = Math.min(100, Math.round(ratio * 100));
              const remaining = Math.max(0, row.capacity - row.booked);
              const isFull = remaining === 0;

              return (
                <div
                  key={row.day_code}
                  className="relative overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-[#1b0b12]/95 via-[#12070e]/98 to-[#0c070c]/98 p-6 shadow-[0_30px_90px_-60px_rgba(0,0,0,0.85)]"
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(236,1,68,0.18),transparent_45%)]" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_90%_15%,rgba(203,1,182,0.18),transparent_40%)]" />

                  <div className="relative z-10 grid gap-6 lg:grid-cols-[1.2fr_1fr_1.2fr] lg:items-center">
                    <div className="space-y-3">
                      <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                        Day
                      </p>
                      <div className="flex items-center gap-4">
                        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-black/40 text-lg font-bold">
                          {formatDayLabel(row.day_code).split(" ")[1]}
                        </span>
                        <div>
                          <p className="text-2xl font-bold text-white">
                            {formatDayLabel(row.day_code)}
                          </p>
                          <p className="text-sm text-white/60">
                            {isFull ? "Closed" : `${remaining} remaining`}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                        Booked
                      </p>
                      <div className="flex items-end gap-4">
                        <p className="text-3xl font-black text-white">
                          {row.booked}
                        </p>
                        <p className="text-sm text-white/60">
                          / {row.capacity}
                        </p>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className={`h-full rounded-full ${
                            isFull
                              ? "bg-gradient-to-r from-[#ec0144] to-[#ff1a6b]"
                              : "bg-gradient-to-r from-[#cb01b6] to-[#ec0144]"
                          }`}
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                          Capacity
                        </p>
                        <input
                          type="text"
                          inputMode="numeric"
                          className="mt-2 w-32 rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-sm text-white outline-none transition focus:border-primary-pink/60 focus:ring-2 focus:ring-primary-pink/30"
                          value={drafts[row.day_code] ?? ""}
                          onChange={(event) =>
                            handleCapacityChange(row.day_code, event.target.value)
                          }
                        />
                      </div>
                      <button
                        type="button"
                        className="h-12 rounded-2xl bg-gradient-to-r from-[#ec0144] via-[#ff1a6b] to-[#cb01b6] px-6 text-sm font-semibold text-white shadow-[0_18px_45px_-25px_rgba(236,1,68,0.7)] transition hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed"
                        disabled={saving === row.day_code}
                        onClick={() => handleSave(row)}
                      >
                        {saving === row.day_code ? "Saving..." : "Save"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="mt-10 rounded-3xl border border-white/10 bg-black/40 p-6 backdrop-blur-sm">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                Bulk Update
              </p>
              <h2 className="mt-2 text-xl font-semibold text-white">
                Set capacity for all days
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="h-12 rounded-2xl border border-white/15 bg-white/5 px-5 text-xs font-semibold uppercase tracking-[0.2em] text-white/80 transition hover:border-white/30 hover:text-white"
                onClick={applyBulkCapacity}
              >
                Apply
              </button>
              <button
                type="button"
                className="h-12 rounded-2xl bg-gradient-to-r from-[#ec0144] via-[#ff1a6b] to-[#cb01b6] px-5 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-[0_18px_45px_-25px_rgba(236,1,68,0.7)] transition hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed"
                disabled={savingAll || loading}
                onClick={handleBulkSave}
              >
                {savingAll ? "Saving..." : "Save All"}
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
            <input
              type="text"
              inputMode="numeric"
              placeholder="Enter capacity"
              className="h-12 w-full rounded-2xl border border-white/10 bg-black/40 px-4 text-sm text-white outline-none transition focus:border-primary-pink/60 focus:ring-2 focus:ring-primary-pink/30 sm:max-w-xs"
              value={bulkCapacity}
              onChange={(event) => handleBulkChange(event.target.value)}
            />
            <p className="text-sm text-white/60">
              Applies to all days. Review and click Save All to persist.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
