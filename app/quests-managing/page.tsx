'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { infoBackgroundStyle } from '@/components/InfoContent';
import { useTranslation } from '@/hooks/useLanguage';

type QuestRow = {
  quest_id: number;
  quest_name: string;
  quest_name_ar: string | null;
  quest_points: number;
  quest_description: string | null;
  repeat_limit: number | null;
  is_special: boolean;
  zone_id: number | null;
  visibility: boolean | null;
};

type QuestForm = {
  quest_id: number | null;
  quest_name: string;
  quest_name_ar: string;
  quest_points: string;
  quest_description: string;
  repeat_limit: string;
  is_special: boolean;
  zone_id: string;
  visibility: boolean;
};

const emptyForm: QuestForm = {
  quest_id: null,
  quest_name: '',
  quest_name_ar: '',
  quest_points: '',
  quest_description: '',
  repeat_limit: '',
  is_special: false,
  zone_id: '',
  visibility: true,
};

const getSupabaseClient = async () => {
  const { supabase } = await import('@/app/lib/supabase-browser');
  return supabase;
};

const toNumberOrNull = (value: string) => {
  if (!value.trim()) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
};

const buildFormFromQuest = (quest: QuestRow): QuestForm => ({
  quest_id: quest.quest_id,
  quest_name: quest.quest_name ?? '',
  quest_name_ar: quest.quest_name_ar ?? '',
  quest_points: String(quest.quest_points ?? ''),
  quest_description: quest.quest_description ?? '',
  repeat_limit:
    quest.repeat_limit === null || quest.repeat_limit === undefined
      ? ''
      : String(quest.repeat_limit),
  is_special: Boolean(quest.is_special),
  zone_id:
    quest.zone_id === null || quest.zone_id === undefined ? '' : String(quest.zone_id),
  visibility: quest.visibility ?? true,
});

export default function QuestsManagingPage() {
  const { language } = useTranslation();
  const isArabic = language === 'ar';
  const fontFamily = isArabic ? 'font-mokhtar' : 'font-sinter';
  const headingStyle = isArabic
    ? {}
    : { fontFamily: '"PixelAE", "Sinter", sans-serif' };

  const [quests, setQuests] = useState<QuestRow[]>([]);
  const [status, setStatus] = useState<'idle' | 'loading' | 'saving' | 'error'>('idle');
  const [error, setError] = useState('');
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [form, setForm] = useState<QuestForm>(emptyForm);

  const pageTitle = isArabic ? 'إدارة المهام' : 'Quests Manager';
  const pageSubtitle =
    isArabic
      ? 'تعديل المهام الحالية أو إضافة مهام جديدة.'
      : 'Edit existing quests or add new ones.';

  const loadQuests = useCallback(async () => {
    setStatus('loading');
    setError('');
    try {
      const supabase = await getSupabaseClient();
      const { data, error: fetchError } = await supabase
        .from('quests')
        .select(
          'quest_id,quest_name,quest_name_ar,quest_points,quest_description,repeat_limit,is_special,zone_id,visibility'
        )
        .order('quest_id', { ascending: true });

      if (fetchError) {
        setStatus('error');
        setError(fetchError.message || 'Failed to load quests.');
        return;
      }

      setQuests((data ?? []) as QuestRow[]);
      setStatus('idle');
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Failed to load quests.');
    }
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      void loadQuests();
    }, 0);

    return () => clearTimeout(timeoutId);
  }, [loadQuests]);

  const startNewQuest = () => {
    setSelectedId(null);
    setForm(emptyForm);
  };

  const selectQuest = (quest: QuestRow) => {
    setSelectedId(quest.quest_id);
    setForm(buildFormFromQuest(quest));
  };

  const handleChange = <T extends keyof QuestForm>(key: T, value: QuestForm[T]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    if (!form.quest_name.trim()) {
      setError(isArabic ? 'الاسم الإنجليزي مطلوب.' : 'English name is required.');
      setStatus('error');
      return;
    }

    setStatus('saving');
    setError('');

    const payload = {
      quest_name: form.quest_name.trim(),
      quest_name_ar: form.quest_name_ar.trim() || null,
      quest_points: Number(form.quest_points || 0),
      quest_description: form.quest_description.trim() || null,
      repeat_limit: toNumberOrNull(form.repeat_limit),
      is_special: form.is_special,
      zone_id: toNumberOrNull(form.zone_id),
      visibility: form.visibility,
    };

    try {
      const supabase = await getSupabaseClient();
      if (form.quest_id) {
        const { error: updateError } = await supabase
          .from('quests')
          .update(payload)
          .eq('quest_id', form.quest_id);

        if (updateError) {
          setStatus('error');
          setError(updateError.message || 'Failed to update quest.');
          return;
        }
      } else {
        const { error: insertError } = await supabase.from('quests').insert(payload);
        if (insertError) {
          setStatus('error');
          setError(insertError.message || 'Failed to add quest.');
          return;
        }
      }

      await loadQuests();
      setStatus('idle');
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Failed to save quest.');
    }
  };

  const handleToggleVisibility = async (quest: QuestRow) => {
    setStatus('saving');
    setError('');
    try {
      const supabase = await getSupabaseClient();
      const { error: updateError } = await supabase
        .from('quests')
        .update({ visibility: !(quest.visibility ?? true) })
        .eq('quest_id', quest.quest_id);

      if (updateError) {
        setStatus('error');
        setError(updateError.message || 'Failed to update visibility.');
        return;
      }

      setQuests((prev) =>
        prev.map((item) =>
          item.quest_id === quest.quest_id
            ? { ...item, visibility: !(quest.visibility ?? true) }
            : item
        )
      );
      setStatus('idle');
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Failed to update visibility.');
    }
  };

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
          <div className="mx-auto flex max-w-6xl flex-col gap-10">
            <div className="text-center">
              <div className="flex justify-center">
                <Image
                  src="/registration_icons/quests_icon.png"
                  alt={pageTitle}
                  width={200}
                  height={200}
                />
              </div>
              <h1
                className={`mt-4 text-2xl font-black text-white sm:text-3xl md:text-4xl ${
                  isArabic ? 'tracking-[0.02em]' : 'tracking-[0.12em]'
                }`}
                style={{
                  ...headingStyle,
                  textShadow: '0 3px 14px rgba(0,0,0,0.6)',
                }}
              >
                {pageTitle}
              </h1>
              <p className="mx-auto mt-3 max-w-2xl text-sm text-white/70 md:text-base">
                {pageSubtitle}
              </p>
            </div>

            <div className="grid items-start gap-6 lg:grid-cols-[1.2fr_1.8fr]">
              <div className="rounded-[24px] border border-white/10 bg-white/5 p-5 shadow-[0_20px_55px_-35px_rgba(0,0,0,0.8)] backdrop-blur-sm">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-white/80">
                    {isArabic ? 'قائمة المهام' : 'Quest list'}
                  </p>
                  <button
                    type="button"
                    onClick={startNewQuest}
                    className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white/70 transition hover:text-white"
                  >
                    {isArabic ? 'إضافة مهمة' : 'New quest'}
                  </button>
                </div>
                <div className="mt-4 space-y-2">
                  {status === 'loading' ? (
                    <p className="text-sm text-white/60">{isArabic ? 'جارٍ التحميل...' : 'Loading...'}</p>
                  ) : null}
                  {error ? <p className="text-sm text-red-300">{error}</p> : null}
                  {quests.map((quest) => (
                    <div
                      key={quest.quest_id}
                      className={`w-full rounded-xl border px-3 py-3 text-left text-sm transition ${
                        selectedId === quest.quest_id
                          ? 'border-primary-pink/50 bg-primary-pink/10 text-white'
                          : 'border-white/10 bg-black/40 text-white/70 hover:text-white'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => selectQuest(quest)}
                          className="flex-1 text-left"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-semibold">
                              {isArabic
                                ? quest.quest_name_ar || quest.quest_name
                                : quest.quest_name}
                            </span>
                            <span className="text-xs text-white/50">#{quest.quest_id}</span>
                          </div>
                          <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-white/50">
                            <span>
                              {isArabic ? 'النقاط' : 'Points'}: {quest.quest_points}
                            </span>
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleToggleVisibility(quest)}
                          aria-label={isArabic ? 'تبديل الظهور' : 'Toggle visibility'}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full border transition ${
                            quest.visibility
                              ? 'border-emerald-400/60 bg-emerald-400/20'
                              : 'border-white/15 bg-white/5'
                          }`}
                        >
                          <span
                            className={`absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-white transition ${
                              quest.visibility ? 'left-1' : 'right-1'
                            }`}
                          />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="self-start rounded-[24px] border border-white/10 bg-white/5 p-6 shadow-[0_20px_55px_-35px_rgba(0,0,0,0.8)] backdrop-blur-sm">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-white/80">
                    {form.quest_id
                      ? isArabic
                        ? `تعديل المهمة #${form.quest_id}`
                        : `Edit quest #${form.quest_id}`
                      : isArabic
                      ? 'إضافة مهمة جديدة'
                      : 'Add new quest'}
                  </p>
                  <button
                    type="button"
                    onClick={handleSave}
                    disabled={status === 'saving'}
                    className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-white/80 transition hover:text-white disabled:opacity-50"
                  >
                    {status === 'saving'
                      ? isArabic
                        ? 'جارٍ الحفظ...'
                        : 'Saving...'
                      : isArabic
                      ? 'حفظ'
                      : 'Save'}
                  </button>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <label className="space-y-2 text-sm text-white/70">
                    {isArabic ? 'رقم المهمة' : 'Quest ID'}
                    <input
                      type="text"
                      value={form.quest_id ?? ''}
                      disabled
                      className="w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-sm text-white/70"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-white/70">
                    {isArabic ? 'النقاط' : 'Quest points'}
                    <input
                      type="number"
                      value={form.quest_points}
                      onChange={(event) => handleChange('quest_points', event.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-sm text-white"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-white/70 sm:col-span-2">
                    {isArabic ? 'اسم المهمة (EN)' : 'Quest name (EN)'}
                    <input
                      type="text"
                      value={form.quest_name}
                      onChange={(event) => handleChange('quest_name', event.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-sm text-white"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-white/70 sm:col-span-2">
                    {isArabic ? 'اسم المهمة (AR)' : 'Quest name (AR)'}
                    <input
                      type="text"
                      value={form.quest_name_ar}
                      onChange={(event) => handleChange('quest_name_ar', event.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-sm text-white"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-white/70 sm:col-span-2">
                    {isArabic ? 'وصف المهمة' : 'Quest description'}
                    <textarea
                      value={form.quest_description}
                      onChange={(event) => handleChange('quest_description', event.target.value)}
                      rows={3}
                      className="w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-sm text-white"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-white/70">
                    {isArabic ? 'حد التكرار' : 'Repeat limit'}
                    <input
                      type="number"
                      value={form.repeat_limit}
                      onChange={(event) => handleChange('repeat_limit', event.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-sm text-white"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-white/70">
                    {isArabic ? 'رقم المنطقة' : 'Zone ID'}
                    <input
                      type="number"
                      value={form.zone_id}
                      onChange={(event) => handleChange('zone_id', event.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-sm text-white"
                    />
                  </label>
                  <label className="flex items-center gap-3 text-sm text-white/70">
                    <input
                      type="checkbox"
                      checked={form.is_special}
                      onChange={(event) => handleChange('is_special', event.target.checked)}
                      className="h-4 w-4 rounded border-white/20 bg-black/40 text-primary-pink focus:ring-primary-pink/40"
                    />
                    {isArabic ? 'مهمة خاصة' : 'Special quest'}
                  </label>
                  <label className="flex items-center gap-3 text-sm text-white/70">
                    <input
                      type="checkbox"
                      checked={form.visibility}
                      onChange={(event) => handleChange('visibility', event.target.checked)}
                      className="h-4 w-4 rounded border-white/20 bg-black/40 text-primary-pink focus:ring-primary-pink/40"
                    />
                    {isArabic ? 'مرئية' : 'Visible'}
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="relative z-10">
        <Footer />
      </div>
    </>
  );
}
