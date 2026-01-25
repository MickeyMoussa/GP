'use client';

import { useEffect, useMemo, useState } from 'react';

import { supabase } from '@/lib/supabase';
import { useTranslation } from '@/hooks/useLanguage';
import Header from '@/components/Header';
import ClosedPageNotice from '@/components/ClosedPageNotice';
import Footer from '@/components/Footer';
import { infoBackgroundStyle } from '@/components/InfoContent';

type LeaderboardRow = {
  rank: number;
  visitor_id: number;
  first_name: string | null;
  last_name: string | null;
  email: string | null;
  current_points: number | null;
  lifetime_points: number | null;
  is_me: boolean;
};

const cellBase = 'px-4 py-4 text-sm md:text-base flex items-center gap-3';
const gridLayout =
  'grid-cols-[minmax(72px,110px)_1.3fr_150px_110px] md:grid-cols-[minmax(90px,130px)_1.6fr_200px_140px]';

const BASE_MS = 10_000;
const JITTER_MS = 2_000;
const TOP_LIMIT = 10;
const ME_VISITOR_ID = 12;
const isClose = true;

export default function Leaderboard() {
  const { t, language } = useTranslation();
  const isArabic = language === 'ar';
  const fontFamily = isArabic ? 'font-mokhtar' : 'font-sinter';
  const headingStyle = isArabic
    ? {}
    : { fontFamily: '"PixelAE", "Sinter", sans-serif' };
  const [topRows, setTopRows] = useState<LeaderboardRow[]>([]);
  const [meRow, setMeRow] = useState<LeaderboardRow | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;
    let stopped = false;
    let firstRun = true;

    const computeDelay = () =>
      BASE_MS + (Math.random() * 2 - 1) * JITTER_MS;

    const fetchLeaderboard = async () => {
      setError(null);

      try {
        const { data, error } = await supabase.rpc(
          'get_leaderboard_top10_plus_me',
          {
            p_me: ME_VISITOR_ID,
            p_limit: TOP_LIMIT,
          }
        );

        if (error) {
          const message = error.message || 'Failed to fetch leaderboard';
          console.error('Supabase leaderboard error:', error);
          setError(message);
          setTopRows([]);
          setMeRow(null);
          return;
        }

        const rows = (data || []) as LeaderboardRow[];
        const top = rows
          .filter((row) => row.rank <= TOP_LIMIT)
          .sort((a, b) => a.rank - b.rank);
        const me = rows.find((row) => row.is_me) ?? null;

        setTopRows(top);
        setMeRow(me);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Failed to fetch leaderboard';
        console.error('Supabase leaderboard fetch error:', err);
        setError(message);
        setTopRows([]);
        setMeRow(null);
      }
    };

    const tick = async () => {
      if (stopped) return;
      if (firstRun) setLoading(true);

      await fetchLeaderboard();

      firstRun = false;
      setLoading(false);
      if (!stopped) {
        timer = setTimeout(tick, computeDelay());
      }
    };

    tick();
    return () => {
      stopped = true;
      if (timer) clearTimeout(timer);
    };
  }, []);

  const numberFormatter = new Intl.NumberFormat(isArabic ? 'ar' : 'en-US');

  const formatName = (row: LeaderboardRow) => {
    const fullName = [row.first_name, row.last_name]
      .filter(Boolean)
      .join(' ')
      .trim();
    return fullName || row.email || 'Anonymous';
  };

  const formatRank = (row: LeaderboardRow) =>
    `#${numberFormatter.format(row.rank)}`;

  const getInitials = (row: LeaderboardRow) => {
    const first = row.first_name?.trim().slice(0, 1) ?? '';
    const last = row.last_name?.trim().slice(0, 1) ?? '';
    const emailInitial = row.email?.trim().slice(0, 1) ?? '';
    return (first + last || emailInitial || 'P').toUpperCase();
  };

  const rowTone = (row: LeaderboardRow) => {
    if (row.is_me) {
      return 'bg-white/[0.08] ring-1 ring-[#ec0144]/60';
    }
    if (row.rank === 1) {
      return 'bg-[linear-gradient(90deg,rgba(245,199,106,0.22),rgba(255,74,98,0.12))]';
    }
    if (row.rank === 2) {
      return 'bg-[linear-gradient(90deg,rgba(215,221,229,0.18),rgba(148,156,175,0.08))]';
    }
    if (row.rank === 3) {
      return 'bg-[linear-gradient(90deg,rgba(216,156,106,0.22),rgba(152,96,58,0.1))]';
    }
    return row.rank % 2 ? 'bg-white/[0.03]' : 'bg-transparent';
  };

  const rankBadge = (row: LeaderboardRow) => {
    if (row.rank === 1) {
      return 'bg-[#f5c76a] text-black shadow-[0_0_16px_rgba(245,199,106,0.55)]';
    }
    if (row.rank === 2) {
      return 'bg-[#d7dde5] text-black shadow-[0_0_14px_rgba(215,221,229,0.45)]';
    }
    if (row.rank === 3) {
      return 'bg-[#d89c6a] text-black shadow-[0_0_12px_rgba(216,156,106,0.45)]';
    }
    if (row.is_me) {
      return 'bg-[#ec0144] text-black shadow-[0_0_16px_rgba(236,1,68,0.45)]';
    }
    return 'bg-white/10 text-white/80';
  };

  const podiumTone = (rank: number) => {
    if (rank === 1) {
      return 'from-[#f5c76a]/35 via-[#ff4a62]/20 to-[#ec0144]/15';
    }
    if (rank === 2) {
      return 'from-[#d7dde5]/25 via-[#9aa3b2]/15 to-transparent';
    }
    if (rank === 3) {
      return 'from-[#d89c6a]/25 via-[#b6764a]/15 to-transparent';
    }
    return 'from-white/10 to-white/5';
  };

  const renderRow = (row: LeaderboardRow) => (
    <div
      key={`${row.visitor_id}-${row.rank}`}
      className={`grid ${gridLayout} ${rowTone(row)} transition-colors`}
    >
      <div className={cellBase}>
        <span
          className={`inline-flex min-w-[52px] items-center justify-center rounded-full px-3 py-1 text-sm font-black ${rankBadge(
            row
          )}`}
        >
          {formatRank(row)}
        </span>
      </div>
      <div className={`${cellBase} min-w-0`}>
        <div className="flex min-w-0 items-center gap-3">
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-sm font-bold text-white/80 ${
              row.is_me ? 'ring-2 ring-[#ec0144]/60' : ''
            }`}
          >
            {getInitials(row)}
          </div>
          <div className="min-w-0">
            <div className="truncate font-semibold text-white">
              {formatName(row)}
            </div>
            {row.is_me && (
              <div className="mt-1 inline-flex items-center rounded-full border border-[#ec0144]/40 bg-[#ec0144]/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#ec0144]">
                You
              </div>
            )}
          </div>
        </div>
      </div>
      <div className={`${cellBase} flex-col items-start`}>
        <span className="text-sm font-semibold text-white">
          {numberFormatter.format(row.current_points ?? 0)}
        </span>
        <div className="mt-2 h-1.5 w-full rounded-full bg-white/10">
          <div
            className="h-1.5 rounded-full bg-[linear-gradient(90deg,#ec0144,#ff4a62,#f5c76a)]"
            style={{
              width: `${Math.min(
                100,
                Math.round(
                  ((row.current_points ?? 0) / (maxPoints || 1)) * 100
                )
              )}%`,
            }}
          />
        </div>
      </div>
      <div className={`${cellBase} justify-end text-end font-semibold text-white`}>
        {numberFormatter.format(row.lifetime_points ?? 0)}
      </div>
    </div>
  );

  const showMeRow = useMemo(
    () => (meRow ? meRow.rank > TOP_LIMIT : false),
    [meRow]
  );
  const topThree = useMemo(() => topRows.slice(0, 3), [topRows]);
  const maxPoints = useMemo(() => {
    const scores = [
      ...topRows.map((row) => row.current_points ?? 0),
      meRow?.current_points ?? 0,
    ];
    return Math.max(...scores, 1);
  }, [topRows, meRow]);

  return (
    <>
      <Header />
      {isClose ? (
        <section
          className={`leaderboard-root relative w-full overflow-hidden bg-subtle-glow px-4 pb-16 pt-24 text-white sm:pb-20 sm:pt-28 ${fontFamily}`}
          aria-label={t('leaderboard.title')}
          dir={isArabic ? 'rtl' : 'ltr'}
        >
          <div className="fixed inset-0 z-0 bg-main-gradient" />
          <div className="relative z-10 mx-auto max-w-7xl">
            <main className="w-full pt-8 pb-16">
              <ClosedPageNotice
                title="Leaderboard Temporarily Closed"
                message="We will reopen the leaderboard soon. Stay tuned for upcoming updates."
              />
            </main>
          </div>
        </section>
      ) : (
      <section
        id="leaderboard"
        className={`leaderboard-root relative w-full overflow-hidden px-4 pb-16 pt-24 text-white sm:pb-20 sm:pt-28 ${fontFamily}`}
        style={infoBackgroundStyle}
        aria-label={t('leaderboard.title')}
        dir={isArabic ? 'rtl' : 'ltr'}
      >
        <style jsx>{`
          .leaderboard-root {
            --lb-bg: #0b0b10;
            --lb-accent: #ff4a62;
            --lb-cyan: #ec0144;
            --lb-gold: #f5c76a;
          }
          @keyframes fadeUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          .fade-up {
            animation: fadeUp 0.9s ease both;
          }
          .delay-2 {
            animation-delay: 0.16s;
          }
          .delay-3 {
            animation-delay: 0.28s;
          }
        `}</style>

        <div className="relative mx-auto max-w-7xl">
          <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6 fade-up">
              <div>
                <h1 className="text-4xl font-black tracking-tight text-white md:text-6xl">
                  {t('leaderboard.title')}
                </h1>
                <p
                  className="mt-3 text-2xl font-black uppercase tracking-[0.25em] text-transparent md:text-3xl"
                  style={{
                    ...headingStyle,
                    backgroundImage:
                      'linear-gradient(90deg, #ff4a62, #f5c76a, #ec0144)',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                  }}
                >
                  {t('leaderboard.top10')}
                </p>
              </div>
              <p className="max-w-xl text-sm text-white/70 md:text-base">
                Points surge in real time. Track the climb and the 24h pace.
              </p>
              <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.25em] text-white/60">
                <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
                  Auto refresh
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
                  {t('leaderboard.last24h')}
                </span>
              </div>
            </div>

            <div className="fade-up delay-2">
              <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl shadow-[0_30px_80px_-50px_rgba(0,0,0,0.8)]">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                    Snapshot
                  </p>
                  <button
                    type="button"
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-white/70"
                  >
                    {t('leaderboard.day1')}
                  </button>
                </div>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
                    <p className="text-[11px] uppercase tracking-[0.25em] text-white/50">
                      {t('leaderboard.place')}
                    </p>
                    <p className="mt-2 text-2xl font-black text-white">
                      {meRow ? formatRank(meRow) : '--'}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
                    <p className="text-[11px] uppercase tracking-[0.25em] text-white/50">
                      {t('leaderboard.score')}
                    </p>
                    <p className="mt-2 text-2xl font-black text-white">
                      {meRow
                        ? numberFormatter.format(meRow.lifetime_points ?? 0)
                        : '--'}
                    </p>
                  </div>
                </div>
                <div className="mt-4 rounded-2xl border border-white/10 bg-[linear-gradient(110deg,rgba(255,74,98,0.25),rgba(245,199,106,0.12),rgba(236,1,68,0.2))] p-4">
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.25em] text-white/60">
                    <span>{t('leaderboard.last24h')}</span>
                    <span className="text-white/80">
                      {meRow
                        ? numberFormatter.format(meRow.current_points ?? 0)
                        : '--'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {topThree.map((row, index) => (
              <div
                key={`${row.visitor_id}-podium`}
                className={`relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl shadow-[0_25px_60px_-35px_rgba(0,0,0,0.8)] fade-up ${
                  index === 0 ? 'md:-translate-y-4' : ''
                }`}
                style={{ animationDelay: `${0.15 + index * 0.1}s` }}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${podiumTone(
                    row.rank
                  )} opacity-70`}
                />
                <div className="relative">
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-white/60">
                    <span>{formatRank(row)}</span>
                    <span>{t('leaderboard.last24h')}</span>
                  </div>
                  <div className="mt-6 flex items-center gap-4">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-black/30 text-lg font-black ${rankBadge(
                        row
                      )}`}
                    >
                      {getInitials(row)}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-lg font-semibold text-white">
                        {formatName(row)}
                      </p>
                      <p className="text-xs uppercase tracking-[0.2em] text-white/50">
                        Elite
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 text-3xl font-black text-white">
                    {numberFormatter.format(row.current_points ?? 0)}
                  </div>
                  <div className="mt-2 text-xs text-white/60">
                    Lifetime {numberFormatter.format(row.lifetime_points ?? 0)}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 overflow-hidden rounded-[28px] border border-white/10 bg-[#0f1118]/80 shadow-[0_35px_80px_-50px_rgba(0,0,0,0.85)] backdrop-blur-xl fade-up delay-3">
            <header className="flex flex-col gap-4 border-b border-white/10 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-2xl bg-[conic-gradient(from_120deg,#ff4a62,#f5c76a,#ec0144,#ff4a62)] p-[1px]">
                  <div className="flex h-full w-full items-center justify-center rounded-2xl bg-[#0b0b12] text-lg font-black text-white">
                    #
                  </div>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-white/50">
                    {t('leaderboard.title')}
                  </p>
                  <p className="text-2xl font-black text-white md:text-3xl">
                    {t('leaderboard.top10')}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.25em] text-white/60">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ec0144] shadow-[0_0_12px_rgba(236,1,68,0.9)]" />
                  Auto refresh
                </span>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-white/70"
                >
                  {t('leaderboard.day1')}
                </button>
              </div>
            </header>

            <div
              className={`grid ${gridLayout} bg-white/5 px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/70`}
            >
              <div className="px-2">{t('leaderboard.place')}</div>
              <div className="px-2">{t('leaderboard.player')}</div>
              <div className="px-2">{t('leaderboard.last24h')}</div>
              <div className="px-2 text-end">{t('leaderboard.score')}</div>
            </div>

            <div className="divide-y divide-white/5">
              {loading && (
                <div className="px-4 py-6 text-center text-sm text-white/70">
                  {t('loading') ?? 'Loading...'}
                </div>
              )}
              {error && (
                <div className="px-4 py-6 text-center text-sm text-rose-300">
                  {t('error') ?? 'Error loading leaderboard'}: {error}
                </div>
              )}
              {!loading && !error && topRows.length === 0 && (
                <div className="px-4 py-6 text-center text-sm text-white/70">
                  {t('empty') ?? 'No data yet'}
                </div>
              )}
              {!loading && !error && topRows.map((row) => renderRow(row))}
            </div>

            {showMeRow && meRow && (
              <div className="border-t border-white/10 px-6 pb-8 pt-6">
                <div className="text-xs uppercase tracking-[0.3em] text-white/50">
                  {t('leaderboard.yourPlace')}
                </div>

                <div className="mt-4 overflow-hidden rounded-2xl bg-white/5 ring-1 ring-[#ec0144]/60 shadow-[0_20px_40px_-30px_rgba(236,1,68,0.5)]">
                  {renderRow(meRow)}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
      )}
      <Footer />
    </>
  );
}
