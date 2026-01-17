'use client';

import { useEffect, useMemo, useState } from 'react';
import { FiArrowDownRight, FiArrowUpRight, FiMinus } from 'react-icons/fi';

import { supabase } from '@/lib/supabase';
import { useTranslation } from '@/hooks/useLanguage';

type LeaderboardEntry = {
  name: string;
  points: number;
  change?: number; // positive means up, negative means down, 0 is no change
};

const cellBase =
  'px-3 py-3 text-sm md:text-base border-b border-white/10 last:border-0 flex items-center gap-2';

// Edit these for the "Your place" row
const YOUR_PLACE_USER: LeaderboardEntry = {
  name: 'Gaming+ Player',
  points: 123,
  change: 15,
};

const YOUR_PLACE_RANK = 23;

export default function Leaderboard() {
  const { t, language } = useTranslation();
  const isArabic = language === 'ar';
  const [rows, setRows] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);

      const { data, error } = await supabase
        .from('leaderboard')
        .select('name, points')
        .order('points', { ascending: false })
        .limit(15);

      if (error) {
        console.error('Supabase leaderboard error:', error);
        setError(error.message);
        setRows([]);
      } else {
        setRows(data || []);
      }

      setLoading(false);
    };

    load();
  }, []);

  const numberFormatter = new Intl.NumberFormat(isArabic ? 'ar' : 'en-US');

  const renderChange = (change = 0) => {
    if (change == 0)
      return (
        <FiMinus
          className="text-white/70"
          aria-label={t('leaderboard.steady')}
        />
      );

    const Icon = change > 0 ? FiArrowUpRight : FiArrowDownRight;
    const color = change > 0 ? 'text-green-400' : 'text-rose-400';
    return (
      <span
        className={`flex items-center gap-1 ${color}`}
        aria-label={t('leaderboard.change', { value: change })}
      >
        <Icon />
        <span className="font-semibold">
          {numberFormatter.format(Math.abs(change))}
        </span>
      </span>
    );
  };

  const renderRow = (entry: LeaderboardEntry, index: number) => (
    <div
      key={`${entry.name}-${index}`}
      className={`grid grid-cols-[80px_1.3fr_150px_110px] md:grid-cols-[100px_1.5fr_180px_140px] ${
        index % 2 ? 'bg-white/5' : 'bg-white/0'
      }`}
    >
      <div className={`${cellBase} font-black text-lg md:text-xl text-white/90`}>
        {numberFormatter.format(index + 1)}
      </div>
      <div className={`${cellBase} font-semibold text-white/90`}>
        {entry.name}
      </div>
      <div className={`${cellBase} justify-start`}>
        {renderChange(entry.change)}
      </div>
      <div
        className={`${cellBase} font-semibold text-white/90 justify-end`}
      >
        {numberFormatter.format(entry.points)}
      </div>
    </div>
  );

  const topPlayers = useMemo(() => rows.slice(0, 10), [rows]);

  return (
    <section
      id="leaderboard"
      className="relative w-full py-12 px-4"
      aria-label={t('leaderboard.title')}
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#2b162f,transparent_55%)] opacity-50 blur-3xl pointer-events-none" />
      <div className="relative max-w-6xl mx-auto rounded-xl border border-white/10 bg-black/60 shadow-2xl overflow-hidden backdrop-blur">
        <header className="flex flex-col sm:flex-row items-stretch">
          <div className="flex-1 bg-[#e5006c] text-black px-5 py-4 text-center uppercase tracking-widest">
            <p className="text-xs md:text-sm font-bold">
              {t('leaderboard.title')}
            </p>
            <p className="text-xl md:text-2xl font-extrabold">
              {t('leaderboard.top10')}
            </p>
          </div>
          <div className="min-w-[140px] bg-[#c0005d] text-black px-4 py-4 flex items-center justify-between font-extrabold text-lg md:text-xl">
            <span>{t('leaderboard.day1')}</span>
            <span className="rotate-180 text-2xl leading-none">v</span>
          </div>
        </header>

        <div className="bg-white/5 px-3 md:px-4 py-3 text-xs md:text-sm font-semibold uppercase tracking-wide text-white/80 grid grid-cols-[80px_1.3fr_150px_110px] md:grid-cols-[100px_1.5fr_180px_140px]">
          <div className="px-2">{t('leaderboard.place')}</div>
          <div className="px-2">{t('leaderboard.player')}</div>
          <div className="px-2">{t('leaderboard.last24h')}</div>
          <div className="px-2 text-right">{t('leaderboard.score')}</div>
        </div>

        <div className="divide-y divide-white/5">
          {loading && (
            <div className="px-4 py-6 text-center text-white/70 text-sm">
              {t('loading') ?? 'Loading...'}
            </div>
          )}
          {error && (
            <div className="px-4 py-6 text-center text-rose-300 text-sm">
              {t('error') ?? 'Error loading leaderboard'}: {error}
            </div>
          )}
          {!loading && !error && topPlayers.length === 0 && (
            <div className="px-4 py-6 text-center text-white/70 text-sm">
              {t('empty') ?? 'No data yet'}
            </div>
          )}
          {!loading &&
            !error &&
            topPlayers.map((entry, idx) => renderRow(entry, idx))}
        </div>

        <div className="mt-12 border-t border-white/10 px-4 pb-8 pt-6">
          <div className="text-xs md:text-sm uppercase tracking-wide text-white/60 mb-4">
            {t('leaderboard.yourPlace')}
          </div>

          <div className="rounded-xl bg-white/10 ring-1 ring-[#e5006c]/70 shadow-lg overflow-hidden">
            {renderRow(
              {
                ...YOUR_PLACE_USER,
                name: YOUR_PLACE_USER.name || t('leaderboard.yourPlace'),
              },
              YOUR_PLACE_RANK - 1
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
