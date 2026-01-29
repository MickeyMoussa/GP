'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Image from 'next/image';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { infoBackgroundStyle } from '@/components/InfoContent';
import { useTranslation } from '@/hooks/useLanguage';

type QuestRow = {
  quest_id: number;
  quest_name: string;
  quest_name_ar?: string | null;
  quest_points: number;
  quest_description: string | null;
  quest_description_ar?: string | null;
  repeat_limit: number | null;
  is_special: boolean;
  zone_id: number | null;
  visibility?: boolean | null;
};

type QuestProgress = QuestRow & {
  doneCount: number;
  requiredCount: number;
  isComplete: boolean;
};

type StoredAccount = {
  email?: string | null;
  visitorId?: number | string | null;
};

type PointsRow = {
  current_points?: number | null;
  lifetime_points?: number | null;
};

const STORAGE_KEY = 'gamingplus-account';

const normalizeVisitorId = (value: unknown): number | null => {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : null;
  }
  if (typeof value === 'string') {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
};

const getSupabaseClient = async () => {
  const { supabase } = await import('@/app/lib/supabase-browser');
  return supabase;
};

export default function TasksPage() {
  const { language } = useTranslation();
  const isArabic = language === 'ar';
  const fontFamily = isArabic ? 'font-mokhtar' : 'font-sinter';
  const headingStyle = isArabic
    ? {}
    : { fontFamily: '"PixelAE", "Sinter", sans-serif' };

  const [profileEmail, setProfileEmail] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<number | null>(null);
  const [questProgress, setQuestProgress] = useState<QuestProgress[]>([]);
  const [questsStatus, setQuestsStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [questsError, setQuestsError] = useState('');
  const [questTrackingNote, setQuestTrackingNote] = useState('');
  const [questFilter, setQuestFilter] = useState<'all' | 'complete' | 'incomplete'>('all');
  const [currentPoints, setCurrentPoints] = useState<number | null>(null);
  const [lifetimePoints, setLifetimePoints] = useState<number | null>(null);
  const [pointsStatus, setPointsStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [pointsError, setPointsError] = useState('');
  const [pointsTrackingNote, setPointsTrackingNote] = useState('');

  const tasksTitle = isArabic ? 'المهام' : 'Quests';
  const tasksIntro = isArabic ? 'تابع تقدمك في المهام.' : 'Track your quest progress.';
  const tasksLoadingLabel = isArabic ? 'جارٍ تحميل المهام...' : 'Loading quests...';
  const tasksEmptyLabel = isArabic ? 'لا توجد مهام حالياً.' : 'No quests right now.';
  const tasksErrorLabel = isArabic ? 'تعذر تحميل المهام.' : 'Could not load quests.';
  const tasksMissingIdLabel =
    isArabic
      ? 'لم نعثر على رقم الزائر لتتبع التقدم.'
      : 'We could not find your visitor ID to track progress.';
  const tasksSignInLabel =
    isArabic ? 'سجّل الدخول لعرض المهام.' : 'Sign in to view your quests.';
  const questDoneLabel = isArabic ? 'مكتملة' : 'Done';
  const questInProgressLabel = isArabic ? 'قيد التنفيذ' : 'In progress';
  const questProgressLabel = isArabic ? 'التقدم' : 'Progress';
  const questPointsLabel = isArabic ? 'النقاط' : 'Points';
  const questSpecialLabel = isArabic ? 'مميزة' : 'Special';
  const questsFilterAll = isArabic ? 'الكل' : 'All';
  const questsFilterComplete = isArabic ? 'مكتملة' : 'Completed';
  const questsFilterIncomplete = isArabic ? 'غير مكتملة' : 'Uncompleted';
  const questsFilterTitle = isArabic ? 'حالة المهام' : 'Quest status';
  const questsFilterHint =
    isArabic ? 'اختر حالة المهام للعرض.' : 'Show quests by status.';
  const earnedPointsTitle = isArabic ? 'النقاط المكتسبة' : 'Earned points';
  const earnedCurrentLabel = isArabic ? 'الحالية' : 'Current';
  const earnedLifetimeLabel = isArabic ? 'المكتسبة' : 'Earned';
  const pointsLoadingLabel = isArabic ? 'جارٍ تحميل النقاط...' : 'Loading points...';
  const pointsErrorLabel = isArabic ? 'تعذر تحميل النقاط.' : 'Could not load points.';
  const pointsMissingIdLabel =
    isArabic
      ? 'لم نعثر على رقم الزائر لعرض النقاط.'
      : 'We could not find your visitor ID to show points.';
  const pointsSignInLabel =
    isArabic ? 'سجّل الدخول لعرض النقاط.' : 'Sign in to view your points.';

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const readAccount = () => {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        setProfileEmail(null);
        setVisitorId(null);
        return;
      }

      try {
        const parsed = JSON.parse(stored) as StoredAccount;
        const nextEmail = typeof parsed?.email === 'string' ? parsed.email : null;
        const nextVisitorId = normalizeVisitorId(parsed?.visitorId);
        setProfileEmail(nextEmail);
        setVisitorId(nextVisitorId);
      } catch (error) {
        console.error('Failed to read account from storage', error);
        setProfileEmail(null);
        setVisitorId(null);
      }
    };

    readAccount();
    window.addEventListener('gamingplus-account-updated', readAccount);

    return () => {
      window.removeEventListener('gamingplus-account-updated', readAccount);
    };
  }, []);

  const fetchVisitorId = useCallback(async (email: string): Promise<number | null> => {
    try {
      const supabase = await getSupabaseClient();
      const { data, error } = await supabase
        .from('visitors')
        .select('visitor_id')
        .eq('email', email)
        .limit(1);

      if (error) {
        console.error('Failed to fetch visitor id', error);
        return null;
      }

      return normalizeVisitorId(data?.[0]?.visitor_id);
    } catch (error) {
      console.error('Failed to fetch visitor id', error);
      return null;
    }
  }, []);

  const resolveVisitorId = useCallback(async (): Promise<number | null> => {
    if (!profileEmail) return null;
    if (visitorId) return visitorId;
    const fetchedId = await fetchVisitorId(profileEmail);
    if (fetchedId) {
      setVisitorId(fetchedId);
    }
    return fetchedId;
  }, [fetchVisitorId, profileEmail, visitorId]);

  const refreshQuests = useCallback(async () => {
    if (!profileEmail) {
      setQuestProgress([]);
      setQuestTrackingNote(tasksSignInLabel);
      setQuestsStatus('idle');
      return;
    }

    setQuestsStatus('loading');
    setQuestsError('');
    setQuestTrackingNote('');

    try {
      const supabase = await getSupabaseClient();
      const baseSelect =
        'quest_id,quest_name,quest_name_ar,quest_points,quest_description,repeat_limit,is_special,zone_id,visibility';
      const selectWithArabicDescription = `${baseSelect},quest_description_ar`;

      let questsData: QuestRow[] | null = null;
      let questsFetchError: Error | null = null;

      const primary = await supabase
        .from('quests')
        .select(selectWithArabicDescription)
        .order('quest_id', { ascending: true });

      if (primary.error) {
        const fallback = await supabase
          .from('quests')
          .select(baseSelect)
          .order('quest_id', { ascending: true });
        if (fallback.error) {
          questsFetchError = fallback.error;
        } else {
          questsData = (fallback.data ?? []) as QuestRow[];
        }
      } else {
        questsData = (primary.data ?? []) as QuestRow[];
      }

      if (questsFetchError) {
        setQuestsStatus('error');
        setQuestsError(tasksErrorLabel);
        return;
      }

      const resolvedVisitorId = await resolveVisitorId();
      const doneCounts: Record<number, number> = {};

      if (resolvedVisitorId) {
        const { data: doneData, error: doneError } = await supabase
          .from('quests_done')
          .select('quest_id')
          .eq('visitor_id', resolvedVisitorId);

        if (doneError) {
          setQuestsStatus('error');
          setQuestsError(tasksErrorLabel);
          return;
        }

        doneData?.forEach((row) => {
          doneCounts[row.quest_id] = (doneCounts[row.quest_id] ?? 0) + 1;
        });
      } else {
        setQuestTrackingNote(tasksMissingIdLabel);
      }

      const nextQuests = (questsData ?? [])
        .filter((quest) => quest.visibility !== false)
        .map((quest) => {
        const requiredCount = quest.repeat_limit && quest.repeat_limit > 0 ? quest.repeat_limit : 1;
        const doneCount = doneCounts[quest.quest_id] ?? 0;
        return {
          ...quest,
          doneCount,
          requiredCount,
          isComplete: doneCount >= requiredCount,
        };
      });

      setQuestProgress(nextQuests);
      setQuestsStatus('idle');
    } catch (error) {
      console.error('Failed to load quests', error);
      setQuestsStatus('error');
      setQuestsError(tasksErrorLabel);
    }
  }, [profileEmail, resolveVisitorId, tasksErrorLabel, tasksMissingIdLabel, tasksSignInLabel]);

  const refreshPoints = useCallback(async () => {
    if (!profileEmail) {
      setCurrentPoints(null);
      setLifetimePoints(null);
      setPointsTrackingNote(pointsSignInLabel);
      setPointsStatus('idle');
      return;
    }

    setPointsStatus('loading');
    setPointsError('');
    setPointsTrackingNote('');

    try {
      const supabase = await getSupabaseClient();
      const resolvedVisitorId = await resolveVisitorId();

      if (!resolvedVisitorId) {
        setCurrentPoints(null);
        setLifetimePoints(null);
        setPointsTrackingNote(pointsMissingIdLabel);
        setPointsStatus('idle');
        return;
      }

      const primary = await supabase
        .from('pointtable')
        .select('current_points,lifetime_points')
        .eq('visitor_id', resolvedVisitorId)
        .limit(1);

      let row: PointsRow | null = null;

      if (primary.error) {
        const fallback = await supabase
          .from('pointtable')
          .select('current_points')
          .eq('visitor_id', resolvedVisitorId)
          .limit(1);
        if (fallback.error) {
          setPointsStatus('error');
          setPointsError(pointsErrorLabel);
          return;
        }
        row = (fallback.data?.[0] as PointsRow | null) ?? null;
      } else {
        row = (primary.data?.[0] as PointsRow | null) ?? null;
      }

      const current =
        typeof row?.current_points === 'number' ? row.current_points : null;
      const lifetime =
        typeof row?.lifetime_points === 'number' ? row.lifetime_points : null;

      setCurrentPoints(current);
      setLifetimePoints(lifetime);
      setPointsStatus('idle');
    } catch (error) {
      console.error('Failed to load points', error);
      setPointsStatus('error');
      setPointsError(pointsErrorLabel);
    }
  }, [
    profileEmail,
    pointsErrorLabel,
    pointsMissingIdLabel,
    pointsSignInLabel,
    resolveVisitorId,
  ]);

  useEffect(() => {
    let isCancelled = false;

    const load = async () => {
      if (isCancelled) return;
      await refreshQuests();
    };

    load();

    return () => {
      isCancelled = true;
    };
  }, [refreshQuests]);

  useEffect(() => {
    let isCancelled = false;

    const load = async () => {
      if (isCancelled) return;
      await refreshPoints();
    };

    load();

    return () => {
      isCancelled = true;
    };
  }, [refreshPoints]);

  const filteredQuests = useMemo(() => {
    if (questFilter === 'complete') {
      return questProgress.filter((quest) => quest.isComplete);
    }
    if (questFilter === 'incomplete') {
      return questProgress.filter((quest) => !quest.isComplete);
    }
    return questProgress;
  }, [questFilter, questProgress]);

  const pointsFormatter = useMemo(
    () => new Intl.NumberFormat(isArabic ? 'ar' : 'en-US'),
    [isArabic]
  );
  const currentPointsDisplay =
    pointsStatus === 'loading'
      ? '...'
      : currentPoints !== null
      ? pointsFormatter.format(currentPoints)
      : '—';
  const lifetimePointsDisplay =
    pointsStatus === 'loading'
      ? '...'
      : lifetimePoints !== null
      ? pointsFormatter.format(lifetimePoints)
      : '—';

  return (
    <>
      <Header />
      <section
        className={`relative w-full overflow-hidden text-white ${fontFamily}`}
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

        <div className="relative z-10 w-full px-4 pb-16 pt-24 sm:pb-20 sm:pt-28">
          <div className="mx-auto flex max-w-5xl flex-col gap-10">
            <div className="text-center">
              <div className="flex justify-center">
                <Image
                  src="/registration_icons/quests_icon.png"
                  alt={tasksTitle}
                  width={220}
                  height={220}
                />
              </div>
              <h1
                className={`mt-4 text-2xl font-black text-white drop-shadow-[0_6px_16px_rgba(0,0,0,0.65)] sm:text-3xl md:text-4xl ${
                  isArabic ? 'tracking-[0.02em]' : 'tracking-[0.18em]'
                }`}
                style={{
                  ...headingStyle,
                  color: '#ffffff',
                  textShadow: isArabic
                    ? '0 3px 14px rgba(0,0,0,0.6), 0 0 3px rgba(255,255,255,0.35)'
                    : undefined,
                }}
              >
                {tasksTitle}
              </h1>
              <p className="mx-auto mt-3 max-w-xl text-sm text-white/70 md:text-base">
                {tasksIntro}
              </p>
            </div>

            <div className="overflow-hidden rounded-[28px] border border-[#2a1f2f]/80 bg-[radial-gradient(circle_at_top,rgba(236,1,68,0.12),transparent_55%),linear-gradient(135deg,rgba(18,19,33,0.96),rgba(9,10,18,0.96))] shadow-[0_35px_80px_-50px_rgba(0,0,0,0.9)] backdrop-blur-xl">
              <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#2a1f2f] px-6 py-5">
                <div>
                  <p className="text-sm font-semibold text-white/80">{questsFilterTitle}</p>
                  <p className="mt-1 text-xs text-white/60">{questsFilterHint}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="min-w-[220px] rounded-2xl border border-white/15 bg-white/5 px-4 py-2 text-xs text-white/70">
                    <div
                      className={`mt-1 flex flex-wrap items-center gap-2 text-sm font-semibold ${
                        isArabic ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      <span className="text-white/70">{earnedCurrentLabel}</span>
                      <span className="text-white">{currentPointsDisplay}</span>
                      <span className="text-white/40">•</span>
                      <span className="text-white/70">{earnedLifetimeLabel}</span>
                      <span className="text-white">{lifetimePointsDisplay}</span>
                    </div>
                    {pointsStatus === 'loading' ? (
                      <p className="mt-1 text-[11px] text-white/50">{pointsLoadingLabel}</p>
                    ) : null}
                    {pointsStatus === 'error' ? (
                      <p className="mt-1 text-[11px] text-rose-300">
                        {pointsError || pointsErrorLabel}
                      </p>
                    ) : null}
                    {pointsTrackingNote ? (
                      <p className="mt-1 text-[11px] text-white/50">{pointsTrackingNote}</p>
                    ) : null}
                  </div>
                </div>
              </header>

              <div className="flex flex-wrap items-center gap-2 border-b border-white/5 px-6 py-4">
                {(
                  [
                    { id: 'all', label: questsFilterAll },
                    { id: 'complete', label: questsFilterComplete },
                    { id: 'incomplete', label: questsFilterIncomplete },
                  ] as const
                ).map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setQuestFilter(option.id)}
                    className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.18em] transition ${
                      questFilter === option.id
                        ? 'border border-white/30 bg-white/10 text-white shadow-[0_0_18px_rgba(236,1,68,0.25)]'
                        : 'border border-white/10 bg-white/5 text-white/60 hover:text-white'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>

              <div className="space-y-4 px-6 py-6">
                {questsStatus === 'loading' ? (
                  <p className="text-sm text-white/70">{tasksLoadingLabel}</p>
                ) : null}
                {questsStatus === 'error' ? (
                  <p className="text-sm text-red-300">{questsError || tasksErrorLabel}</p>
                ) : null}
                {questTrackingNote ? (
                  <p className="text-sm text-white/60">{questTrackingNote}</p>
                ) : null}

                {questsStatus !== 'loading' &&
                questsStatus !== 'error' &&
                !questProgress.length &&
                !questTrackingNote ? (
                  <p className="text-sm text-white/60">{tasksEmptyLabel}</p>
                ) : null}
                {questsStatus !== 'loading' &&
                questsStatus !== 'error' &&
                questProgress.length > 0 &&
                !filteredQuests.length ? (
                  <p className="text-sm text-white/60">{tasksEmptyLabel}</p>
                ) : null}

                <div className="space-y-4" dir={isArabic ? 'rtl' : 'ltr'}>
                  {filteredQuests.map((quest) => (
                    <div
                      key={quest.quest_id}
                      className="rounded-2xl border border-white/15 bg-white/5 px-5 py-5 shadow-[0_25px_50px_-40px_rgba(0,0,0,0.8)]"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <p className="text-base font-semibold text-white sm:text-lg">
                            {isArabic ? quest.quest_name_ar || quest.quest_name : quest.quest_name}
                          </p>
                          {(isArabic
                            ? quest.quest_description_ar || quest.quest_description
                            : quest.quest_description) ? (
                            <p className="mt-1 text-sm text-white/80">
                              {isArabic
                                ? quest.quest_description_ar || quest.quest_description
                                : quest.quest_description}
                            </p>
                          ) : null}
                        </div>
                        <div className="flex shrink-0 flex-col items-end gap-2 text-right">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] ${
                              quest.isComplete
                                ? 'bg-emerald-400/20 text-emerald-100'
                                : 'bg-white/10 text-white/80'
                            }`}
                          >
                            {quest.isComplete ? questDoneLabel : questInProgressLabel}
                          </span>
                          <span className="text-xs text-white/80">
                            {questPointsLabel}: {quest.quest_points}
                          </span>
                        </div>
                      </div>
                      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-white/80">
                        <span>{questProgressLabel}</span>
                        <span className="text-white">
                          {quest.doneCount}/{quest.requiredCount}
                        </span>
                        {quest.is_special ? (
                          <span className="rounded-full border border-white/25 bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-white/85">
                            {questSpecialLabel}
                          </span>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="relative z-10">
          <Footer />
        </div>
      </section>
    </>
  );
}
