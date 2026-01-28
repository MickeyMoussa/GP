"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import { supabase } from "@/lib/supabase";
import { useLanguage } from "@/hooks/useLanguage";

type MemoryEntry = {
  id: string;
  username: string;
  answer: string;
  created_at: string;
};

type AccountProfile = {
  fullName?: string;
  email?: string;
};

export default function QuestionPage() {
  const { language } = useLanguage();
  const isArabic = language === "ar";
  const typographyClass = isArabic ? "font-mokhtar" : "font-sinter";
  const [entries, setEntries] = useState<MemoryEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [nameInput, setNameInput] = useState("");
  const [answerInput, setAnswerInput] = useState("");
  const [accountProfile, setAccountProfile] = useState<AccountProfile | null>(null);

  const copy = isArabic
    ? {
        title: "سؤال الذكريات",
        subtitle: "شي يذكرك بقيمنق+؟ شاركنا إجابتك وشوف إجابات الآخرين.",
        nameLabel: "اسمك",
        namePlaceholder: "اكتب اسمك",
        answerLabel: "إجابتك",
        answerPlaceholder: "اكتب إجابتك هنا...",
        submit: "أرسل إجابتك",
        submitting: "جاري الإرسال...",
        signedInAs: "مسجل باسم",
        empty: "لا توجد إجابات حتى الآن. كن أول من يشارك!",
        loadError: "تعذر تحميل الإجابات.",
        submitError: "تعذر إرسال الإجابة.",
      }
    : {
        title: "Memory Question",
        subtitle: "What reminds you of Gaming+? Share your answer and see others.",
        nameLabel: "Your name",
        namePlaceholder: "Enter your name",
        answerLabel: "Your answer",
        answerPlaceholder: "Write your answer here...",
        submit: "Submit Answer",
        submitting: "Submitting...",
        signedInAs: "Signed in as",
        empty: "No answers yet. Be the first to share!",
        loadError: "Failed to load answers.",
        submitError: "Failed to submit the answer.",
      };

  const displayName = useMemo(() => {
    if (!accountProfile) return "";
    if (accountProfile.fullName) return accountProfile.fullName;
    if (accountProfile.email) return accountProfile.email.split("@")[0] || accountProfile.email;
    return "";
  }, [accountProfile]);

  const isSignedIn = Boolean(accountProfile?.email);

  const loadEntries = useCallback(async () => {
    setLoading(true);
    setError(null);
    const { data, error: fetchError } = await supabase
      .from("gamingplus_memories")
      .select("id, username, answer, created_at")
      .order("created_at", { ascending: false });

    if (fetchError) {
      setError(copy.loadError);
      setEntries([]);
    } else {
      setEntries((data as MemoryEntry[]) ?? []);
    }
    setLoading(false);
  }, [copy.loadError]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      void loadEntries();
    }, 0);
    return () => clearTimeout(timeoutId);
  }, [loadEntries]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const timeoutId = setTimeout(() => {
      const stored = window.localStorage.getItem("gamingplus-account");
      if (!stored) {
        setAccountProfile(null);
        return;
      }
      try {
        const parsed = JSON.parse(stored) as AccountProfile;
        setAccountProfile(parsed);
      } catch {
        setAccountProfile(null);
      }
    }, 0);
    return () => clearTimeout(timeoutId);
  }, []);

  const handleSubmit = async () => {
    setError(null);
    const answer = answerInput.trim();
    const username = isSignedIn ? displayName : nameInput.trim();

    if (!answer) {
      setError(copy.submitError);
      return;
    }

    if (!isSignedIn && !username) {
      setError(copy.submitError);
      return;
    }

    setSubmitting(true);

    const { error: insertError } = await supabase
      .from("gamingplus_memories")
      .insert([
        {
          username: username || "Gaming+",
          answer,
        },
      ]);

    if (insertError) {
      setError(copy.submitError);
    } else {
      setAnswerInput("");
      await loadEntries();
    }

    setSubmitting(false);
  };

  const dateFormatter = useMemo(
    () =>
      new Intl.DateTimeFormat(isArabic ? "ar" : "en-US", {
        dateStyle: "medium",
        timeStyle: "short",
      }),
    [isArabic]
  );

  return (
    <div className={`min-h-screen relative text-white bg-subtle-glow overflow-hidden ${typographyClass}`}>
      <div className="fixed inset-0 bg-main-gradient z-0" />
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_20%_15%,rgba(236,1,68,0.25),transparent_45%),radial-gradient(circle_at_85%_10%,rgba(203,1,182,0.18),transparent_50%)]" />

      <div className="relative z-10 w-full">
        <Header />

        <main className="w-full pt-28 pb-20">
          <div className="max-w-5xl mx-auto px-4">
            <section className="relative overflow-hidden rounded-[36px] border border-white/10 bg-gradient-to-br from-[#1c0a12]/95 via-[#13070f]/98 to-[#0b060b]/98 p-8 md:p-12 shadow-[0_40px_120px_-70px_rgba(0,0,0,0.9)]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(236,1,68,0.25),transparent_45%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(203,1,182,0.22),transparent_45%)]" />
              <div className="relative z-10 grid gap-10 lg:grid-cols-[1fr_1.05fr]">
                <div className="space-y-6">
                  <h1 className="text-3xl md:text-4xl font-black text-white">
                    {copy.title}
                  </h1>
                  <p className="text-white/75 max-w-xl leading-relaxed">
                    {copy.subtitle}
                  </p>

                  <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
                    <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                      {isArabic ? "شارك الذكرى" : "Share a memory"}
                    </p>
                    <p className="mt-3 text-lg font-semibold text-white leading-relaxed">
                      {isArabic
                        ? "اكتب جملة قصيرة، موقف، أو شعور يذكرك بقيمنق+."
                        : "Write a short line, a moment, or a feeling that reminds you of Gaming+."}
                    </p>
                    <p className="mt-3 text-xs text-white/50">
                      {isArabic ? "إجابات المجتمع تظهر للجميع." : "Community answers are public."}
                    </p>
                  </div>
                </div>

                <div className="rounded-[28px] border border-white/10 bg-black/40 p-6 shadow-[0_25px_60px_-45px_rgba(0,0,0,0.8)]">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                      {isArabic ? "نموذج الإجابة" : "Answer form"}
                    </p>
                    {isSignedIn && (
                      <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                        {copy.signedInAs} {displayName || "Gaming+"}
                      </div>
                    )}
                  </div>

                  <div className="mt-6 grid gap-5">
                    {!isSignedIn && (
                      <label className="space-y-2 text-sm text-white/70">
                        <span className="text-xs uppercase tracking-[0.3em] text-white/50">
                          {copy.nameLabel}
                        </span>
                        <input
                          type="text"
                          value={nameInput}
                          onChange={(event) => setNameInput(event.target.value)}
                          placeholder={copy.namePlaceholder}
                          className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none transition focus:border-primary-pink/60 focus:ring-2 focus:ring-primary-pink/30"
                        />
                      </label>
                    )}

                    <label className="space-y-2 text-sm text-white/70">
                      <span className="text-xs uppercase tracking-[0.3em] text-white/50">
                        {copy.answerLabel}
                      </span>
                      <textarea
                        rows={5}
                        value={answerInput}
                        onChange={(event) => setAnswerInput(event.target.value)}
                        placeholder={copy.answerPlaceholder}
                        className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none transition focus:border-primary-pink/60 focus:ring-2 focus:ring-primary-pink/30"
                      />
                    </label>
                  </div>

                  {error && (
                    <div className="mt-5 rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                      {error}
                    </div>
                  )}

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={handleSubmit}
                      disabled={submitting}
                      className="h-12 rounded-2xl bg-gradient-to-r from-[#ec0144] via-[#ff1a6b] to-[#cb01b6] px-6 text-sm font-semibold text-white shadow-[0_18px_45px_-25px_rgba(236,1,68,0.7)] transition hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {submitting ? copy.submitting : copy.submit}
                    </button>
                    <span className="text-xs text-white/50">
                      {isArabic ? "رسالتك تظهر مباشرة." : "Your answer appears instantly."}
                    </span>
                  </div>
                </div>
              </div>
            </section>

            <section className="mt-12 grid gap-4">
              <h2 className="text-lg font-semibold text-white">
                {isArabic ? "إجابات المجتمع" : "Community Answers"}
              </h2>
              {loading && (
                <div className="rounded-2xl border border-white/10 bg-black/40 px-4 py-6 text-sm text-white/70">
                  {isArabic ? "جارٍ التحميل..." : "Loading..."}
                </div>
              )}
              {!loading && entries.length === 0 && (
                <div className="rounded-2xl border border-white/10 bg-black/40 px-4 py-6 text-sm text-white/70">
                  {copy.empty}
                </div>
              )}
              {!loading &&
                entries.map((entry) => (
                  <div
                    key={entry.id}
                    className="rounded-[24px] border border-white/10 bg-black/40 px-6 py-5 shadow-[0_18px_50px_-40px_rgba(0,0,0,0.7)]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm font-semibold text-white">
                          {entry.username.slice(0, 1).toUpperCase()}
                        </span>
                        <p className="text-sm font-semibold text-white">
                          {entry.username}
                        </p>
                      </div>
                      <p className="text-xs text-white/50">
                        {dateFormatter.format(new Date(entry.created_at))}
                      </p>
                    </div>
                    <p className="mt-3 text-sm text-white/80 leading-relaxed">
                      {entry.answer}
                    </p>
                  </div>
                ))}
            </section>
          </div>
        </main>

        <Footer />
        <ScrollToTop />
      </div>
    </div>
  );
}
