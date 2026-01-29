'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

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

const getScore = (row: LeaderboardRow) =>
  row.lifetime_points ?? row.current_points ?? 0;

const cellBase =
  'relative z-10 px-4 py-4 text-sm md:text-base flex items-center gap-3';
const gridLayout =
  'grid-cols-[minmax(52px,80px)_1.6fr_110px] md:grid-cols-[minmax(68px,90px)_1.85fr_150px]';

const BASE_MS = 10_000;
const JITTER_MS = 2_000;
const DEFAULT_LIMIT = 10;
const isClose = false;

export default function Leaderboard() {
  const { t, language } = useTranslation();
  const isArabic = language === 'ar';
  const fontFamily = isArabic ? 'font-mokhtar' : 'font-sinter';
  const headingStyle = isArabic
    ? {}
    : { fontFamily: '"PixelAE", "Sinter", sans-serif' };
  const [topRows, setTopRows] = useState<LeaderboardRow[]>([]);
  const [meRow, setMeRow] = useState<LeaderboardRow | null>(null);
  const [meVisitorId, setMeVisitorId] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [limit, setLimit] = useState<number>(DEFAULT_LIMIT);
  const [refreshInMs, setRefreshInMs] = useState<number>(BASE_MS);
  const nextRefreshAtRef = useRef<number | null>(null);

  useEffect(() => {
    const storageKey = 'gamingplus-account';
    const readVisitorId = () => {
      if (typeof window === 'undefined') return;
      const stored = window.localStorage.getItem(storageKey);
      if (!stored) {
        setMeVisitorId(null);
        return;
      }
      try {
        const parsed = JSON.parse(stored) as { visitorId?: number | string | null };
        const rawId = parsed?.visitorId;
        const numericId =
          typeof rawId === 'number' ? rawId : rawId ? Number(rawId) : null;
        setMeVisitorId(Number.isFinite(numericId) ? numericId : null);
      } catch (error) {
        console.error('Failed to read visitor id', error);
        setMeVisitorId(null);
      }
    };

    const timeoutId = setTimeout(readVisitorId, 0);
    window.addEventListener('gamingplus-account-updated', readVisitorId);
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('gamingplus-account-updated', readVisitorId);
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!nextRefreshAtRef.current) return;
      const remaining = Math.max(nextRefreshAtRef.current - Date.now(), 0);
      setRefreshInMs(remaining);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;
    let kickoff: ReturnType<typeof setTimeout> | null = null;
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
            p_me: meVisitorId ?? 0,
            p_limit: limit,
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
        const me = rows.find((row) => row.is_me) ?? null;
        const top = [...rows]
          .sort((a, b) => {
            const scoreDelta = getScore(b) - getScore(a);
            if (scoreDelta !== 0) return scoreDelta;
            const rankDelta = a.rank - b.rank;
            if (rankDelta !== 0) return rankDelta;
            return a.visitor_id - b.visitor_id;
          })
          .slice(0, limit)
          .map((row, index) => ({ ...row, rank: index + 1 }));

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

    const scheduleNext = (delay: number) => {
      if (stopped) return;
      nextRefreshAtRef.current = Date.now() + delay;
      setRefreshInMs(delay);
      timer = setTimeout(tick, delay);
    };

    const tick = async () => {
      if (stopped) return;
      if (firstRun) setLoading(true);

      await fetchLeaderboard();

      firstRun = false;
      setLoading(false);
      if (!stopped) scheduleNext(computeDelay());
    };

    kickoff = setTimeout(() => {
      const initialDelay = computeDelay();
      scheduleNext(initialDelay);
      void tick();
    }, 0);
    return () => {
      stopped = true;
      if (timer) clearTimeout(timer);
      if (kickoff) clearTimeout(kickoff);
    };
  }, [limit, meVisitorId]);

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
      return 'bg-[linear-gradient(115deg,rgba(245,199,106,0.32),rgba(236,1,68,0.22),rgba(120,40,160,0.2))]';
    }
    if (row.rank === 2) {
      return 'bg-[linear-gradient(115deg,rgba(215,221,229,0.28),rgba(120,132,158,0.18),rgba(66,76,104,0.14))]';
    }
    if (row.rank === 3) {
      return 'bg-[linear-gradient(115deg,rgba(216,156,106,0.28),rgba(186,96,58,0.2),rgba(120,58,40,0.16))]';
    }
    return row.rank % 2
      ? 'bg-[linear-gradient(120deg,rgba(255,255,255,0.04),rgba(12,12,20,0.4))]'
      : 'bg-[linear-gradient(120deg,rgba(255,255,255,0.02),rgba(12,12,20,0.32))]';
  };

  const rankBadge = (row: LeaderboardRow) => {
    if (row.rank === 1) {
      return 'bg-[linear-gradient(135deg,#f5c76a,#ff9f1c)] text-black shadow-[0_0_18px_rgba(245,199,106,0.6)]';
    }
    if (row.rank === 2) {
      return 'bg-[linear-gradient(135deg,#d7dde5,#b0b8c6)] text-black shadow-[0_0_16px_rgba(215,221,229,0.5)]';
    }
    if (row.rank === 3) {
      return 'bg-[linear-gradient(135deg,#d89c6a,#c07a4a)] text-black shadow-[0_0_14px_rgba(216,156,106,0.5)]';
    }
    if (row.is_me) {
      return 'bg-[linear-gradient(135deg,#ec0144,#cb01b6)] text-black shadow-[0_0_16px_rgba(236,1,68,0.55)]';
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
      className={`relative w-full grid ${gridLayout} ${rowTone(
        row
      )} overflow-hidden rounded-2xl border border-white/10 shadow-[0_18px_40px_-30px_rgba(0,0,0,0.8)] transition-colors`}
    >
      <div
        className={`absolute left-0 top-0 h-full w-1 ${
          row.rank === 1
            ? 'bg-[linear-gradient(180deg,#f5c76a,#ff9f1c)] shadow-[0_0_18px_rgba(245,199,106,0.8)]'
            : row.rank === 2
            ? 'bg-[linear-gradient(180deg,#d7dde5,#9aa3b2)] shadow-[0_0_14px_rgba(215,221,229,0.6)]'
            : row.rank === 3
            ? 'bg-[linear-gradient(180deg,#d89c6a,#c07a4a)] shadow-[0_0_12px_rgba(216,156,106,0.6)]'
            : row.is_me
            ? 'bg-[linear-gradient(180deg,#ec0144,#cb01b6)] shadow-[0_0_16px_rgba(236,1,68,0.7)]'
            : 'bg-[linear-gradient(180deg,rgba(255,255,255,0.2),rgba(255,255,255,0))]'
        }`}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.08),transparent_35%,transparent_60%,rgba(255,255,255,0.05))]"
        aria-hidden="true"
      />
      <div className={`${cellBase} pr-0`}>
        <span
          className={`inline-flex min-w-[36px] items-center justify-center rounded-full px-1.5 py-1 text-sm font-black ${rankBadge(
            row
          )}`}
        >
          {formatRank(row)}
        </span>
      </div>
      <div className={`${cellBase} min-w-0 pl-0`}>
        <div className="flex min-w-0 items-center gap-1">
          <div
            className={`flex h-9 w-9 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-sm font-bold text-white/80 shadow-[0_0_20px_rgba(236,1,68,0.12)] ${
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
              <div className="mt-1 inline-flex items-center rounded-full border border-[#ec0144]/40 bg-[#ec0144]/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#ec0144] shadow-[0_0_12px_rgba(236,1,68,0.35)]">
                You
              </div>
            )}
          </div>
        </div>
      </div>
      <div className={`${cellBase} justify-end text-end font-semibold text-white`}>
        <span className="inline-flex items-center rounded-full border border-white/20 bg-[linear-gradient(135deg,rgba(236,1,68,0.18),rgba(255,255,255,0.08))] px-3 py-1 text-sm font-black tracking-[0.08em] shadow-[0_0_18px_rgba(203,1,182,0.25)]">
          {numberFormatter.format(getScore(row))}
        </span>
      </div>
    </div>
  );

  const showMeRow = useMemo(() => {
    if (!meRow) return false;
    return !topRows.some((row) => row.is_me);
  }, [meRow, topRows]);
  const topThree = useMemo(() => topRows.slice(0, 3), [topRows]);

  const topLabel = isArabic ? `أفضل ${limit}` : `Top ${limit}`;
  const tasksLabel = isArabic ? 'المهام' : 'Quests';
  const refreshCountdown = () => {
    const totalSeconds = Math.max(Math.ceil(refreshInMs / 1000), 0);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${String(seconds).padStart(2, '0')}`;
  };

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
      <div
        className={`leaderboard-root relative w-full overflow-hidden text-white ${fontFamily}`}
        style={infoBackgroundStyle}
        dir={isArabic ? 'rtl' : 'ltr'}
      >
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#05060b_0%,#0b0b16_45%,#0a0a13_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(900px_circle_at_20%_0%,rgba(236,1,68,0.18),transparent_60%),radial-gradient(800px_circle_at_85%_20%,rgba(203,1,182,0.16),transparent_60%),radial-gradient(700px_circle_at_50%_110%,rgba(245,199,106,0.12),transparent_70%)]" />
          <div className="absolute inset-0 opacity-[0.35] mix-blend-screen bg-[linear-gradient(120deg,rgba(236,1,68,0.12),rgba(203,1,182,0.08),rgba(245,199,106,0.06),transparent_70%)]" />
          <div className="absolute inset-0 opacity-[0.08] bg-[linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:120px_100%]" />
          <div className="absolute inset-0 opacity-[0.06] mix-blend-soft-light bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.7)_1px,transparent_0)] [background-size:4px_4px]" />
          <div className="absolute inset-0 bg-[radial-gradient(1200px_circle_at_50%_120%,rgba(0,0,0,0.8),transparent_60%)]" />
        </div>
        <style jsx>{`
          .leaderboard-root {
            --lb-bg: #0b0b10;
            --lb-accent: #ff4a62;
            --lb-cyan: #ec0144;
            --lb-gold: #f5c76a;
            --lb-ink: #0f0e18;
            --lb-surface: #121321;
            --lb-stroke: rgba(255, 255, 255, 0.12);
          }
          .no-spin::-webkit-outer-spin-button,
          .no-spin::-webkit-inner-spin-button {
            -webkit-appearance: none;
            margin: 0;
          }
          .no-spin {
            -moz-appearance: textfield;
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

        <section
          id="leaderboard"
          className="relative z-10 w-full px-4 pb-16 pt-24 sm:pb-20 sm:pt-28"
          aria-label={t('leaderboard.title')}
        >
          <div className="mx-auto max-w-7xl">
            <div className="grid items-start gap-10 justify-items-center">
              <div className="space-y-4 text-center fade-up">
                <div className="flex justify-center">
                  <Image
                    src="/registration_icons/leaderboard_icon.png"
                    alt={t('leaderboard.title')}
                    width={220}
                    height={220}
                  />
                </div>
                <h1
                  className="text-2xl font-black tracking-[0.18em] text-white drop-shadow-[0_6px_16px_rgba(0,0,0,0.65)] sm:text-3xl md:text-4xl"
                  style={headingStyle}
                >
                  {t('leaderboard.title')}
                </h1>
                <p className="mx-auto max-w-xl text-sm text-white/70 md:text-base">
                  Every point tells the story of the event. Watch the leaders rise and the standings shift.
                </p>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-3 sm:gap-4">
            {topThree.map((row, index) => (
              <div
                key={`${row.visitor_id}-podium`}
                className={`relative overflow-hidden rounded-2xl border border-white/15 bg-white/5 p-4 sm:rounded-3xl sm:p-6 backdrop-blur-xl shadow-[0_25px_60px_-35px_rgba(0,0,0,0.8)] ${
                  index === 0 ? 'order-2 -translate-y-2 md:-translate-y-4' : ''
                } ${index === 1 ? 'order-1' : ''} ${
                  index === 2 ? 'order-3 translate-y-1 md:translate-y-3' : ''
                } ${
                  row.rank === 1
                    ? 'ring-1 ring-[#f5c76a]/40 shadow-[0_35px_80px_-35px_rgba(245,199,106,0.45)]'
                    : ''
                } ${row.rank === 2 ? '-translate-y-1' : ''}`}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${podiumTone(
                    row.rank
                  )} opacity-70`}
                />
                <div className="absolute inset-[1px] rounded-[inherit] border border-white/10" />
                <div className="relative">
                  <div className="flex items-center justify-center text-[10px] sm:text-xs uppercase tracking-[0.22em] sm:tracking-[0.3em] text-white/60 text-center">
                    <span>{formatRank(row)}</span>
                  </div>
                  <div className="mt-4 sm:mt-6 flex flex-col items-center text-center gap-3">
                    <div
                      className={`flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-xl sm:rounded-2xl border border-white/10 bg-black/30 text-base sm:text-lg font-black text-white sm:text-[unset] ${rankBadge(
                        row
                      )}`}
                    >
                      {getInitials(row)}
                    </div>
                    <div className="min-w-0 w-full">
                      <p className="truncate text-base sm:text-lg font-semibold text-white">
                        {formatName(row)}
                      </p>
                      <p className="text-[10px] sm:text-xs uppercase tracking-[0.18em] sm:tracking-[0.2em] text-white/50">
                        Elite
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 sm:mt-4 text-2xl sm:text-3xl font-black text-white text-center">
                    {numberFormatter.format(getScore(row))}
                  </div>
                </div>
              </div>
            ))}
          </div>

            <div className="mt-10 overflow-hidden rounded-[28px] border border-[#2a1f2f]/80 bg-[radial-gradient(circle_at_top,rgba(236,1,68,0.12),transparent_55%),linear-gradient(135deg,rgba(18,19,33,0.96),rgba(9,10,18,0.96))] shadow-[0_35px_80px_-50px_rgba(0,0,0,0.9)] backdrop-blur-xl fade-up delay-3">
            <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#2a1f2f] px-6 py-5">
              <div className="flex items-center gap-4">
                <p
                  className="text-3xl sm:text-2xl font-black tracking-[0.12em] md:text-3xl drop-shadow-[0_0_14px_rgba(236,1,68,0.35)]"
                  style={{
                    ...headingStyle,
                    background: 'linear-gradient(135deg, #cb01b6 0%, #ec0144 100%)',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    color: 'transparent'
                  }}
                >
                  {topLabel}
                </p>
              </div>
              <div className="flex flex-nowrap items-center gap-2">
                <Link
                  href="/quests"
                  className="inline-flex h-11 items-center justify-center rounded-full border border-white/15 bg-white/5 px-4 text-[10px] uppercase tracking-[0.18em] text-white/70 shadow-[0_0_18px_rgba(236,1,68,0.18)] transition hover:border-white/30 hover:text-white sm:text-xs sm:tracking-[0.25em]"
                >
                  {tasksLabel}
                </Link>
                <span className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 text-[10px] uppercase tracking-[0.18em] text-white/60 shadow-[0_0_18px_rgba(236,1,68,0.15)] sm:px-4 sm:text-xs sm:tracking-[0.25em]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ec0144] shadow-[0_0_12px_rgba(236,1,68,0.9)]" />
                  Refresh in {refreshCountdown()}
                </span>
                <label className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 text-[10px] uppercase tracking-[0.18em] text-white/60 shadow-[0_0_18px_rgba(203,1,182,0.12)] sm:px-4 sm:text-xs sm:tracking-[0.25em]">
                  <span>Rows</span>
                  <select
                    value={limit}
                    onChange={(event) => {
                      const next = Number(event.target.value);
                      if (Number.isFinite(next)) {
                        setLimit(next);
                      }
                    }}
                    className="h-8 w-16 rounded-md border border-white/20 bg-white/10 px-2 py-1 text-white/90 focus:outline-none focus:ring-2 focus:ring-primary-pink/40"
                    aria-label="Rows to show"
                  >
                    {[10, 15, 20, 25, 30].map((value) => (
                      <option key={value} value={value} className="bg-[#0f1118]">
                        {value}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </header>

            <div
              className={`grid ${gridLayout} bg-[linear-gradient(90deg,rgba(203,1,182,0.2),rgba(236,1,68,0.12),rgba(255,255,255,0.06))] px-4 py-3 text-xs font-semibold uppercase tracking-[0.24em] text-white/80`}
            >
              <div className="px-2">{t('leaderboard.place')}</div>
              <div className="px-2">{t('leaderboard.player')}</div>
              <div className="px-2 text-end">{t('leaderboard.score')}</div>
            </div>

            <div className="space-y-2 px-2 py-3">
              {loading && (
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-6 text-center text-sm text-white/70">
                  {t('loading') ?? 'Loading...'}
                </div>
              )}
              {error && (
                <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-6 text-center text-sm text-rose-200">
                  {t('error') ?? 'Error loading leaderboard'}: {error}
                </div>
              )}
              {!loading && !error && topRows.length === 0 && (
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-6 text-center text-sm text-white/70">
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
        <div className="relative z-10">
          <Footer />
        </div>
      </div>
      )}
      {isClose && <Footer />}
    </>
  );
}
