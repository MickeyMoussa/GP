"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import MinimalNavBar from "@/components/MinimalNavBar";
import { useLanguage } from "@/hooks/useLanguage";


const DAY_ORDER = ["jan_28", "jan_29", "jan_30", "jan_31"];
const TICKET_MAP: Record<
  string,
  {
    file: string;
    label: { ar: string; en: string };
  }
> = {
  jan_28: { file: "day-1.png", label: { ar: "اليوم الأول", en: "Day 1" } },
  jan_29: { file: "day-2.png", label: { ar: "اليوم الثاني", en: "Day 2" } },
  jan_30: { file: "day-3.png", label: { ar: "اليوم الثالث", en: "Day 3" } },
  jan_31: { file: "day-4.png", label: { ar: "اليوم الرابع", en: "Day 4" } },
};

type TicketResponse = {
  firstName: string | null;
  lastName: string | null;
  attendingDays: string[];
};

export default function TicketPage() {
  const { language } = useLanguage();
  const isArabic = language === "ar";
  const typographyClass = isArabic ? "font-arabic" : "font-sinter";

  const [email, setEmail] = useState("");
  const [tickets, setTickets] = useState<TicketResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const labels = useMemo(
    () =>
      isArabic
        ? {
            title: "تذاكر الفعالية",
            subtitle: "أدخل بريدك الإلكتروني لعرض التذاكر حسب الأيام اللي اخترتها.",
            emailLabel: "البريد الإلكتروني",
            emailPlaceholder: "name@example.com",
            load: "تحديث التذاكر",
            loading: "جارٍ التحميل...",
            empty: "ما لقينا تذاكر لهذا البريد.",
            download: "تحميل التذكرة",
            nameFallback: "ضيفنا",
            emailRequired: "الرجاء إدخال البريد الإلكتروني.",
            notSignedIn: "سجّل دخولك عشان تظهر تذاكرك.",
            openAccount: "الذهاب للحساب",
          }
        : {
            title: "Event Tickets",
            subtitle: "Enter your email to see the tickets for your selected days.",
            emailLabel: "Email address",
            emailPlaceholder: "name@example.com",
            load: "Refresh tickets",
            loading: "Loading...",
            empty: "No tickets found for this email.",
            download: "Download ticket",
            nameFallback: "Guest",
            emailRequired: "Please enter your email.",
            notSignedIn: "Sign in to see your tickets.",
            openAccount: "Go to account",
          },
    [isArabic]
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    const loadStoredEmail = () => {
      const stored = window.localStorage.getItem("gamingplus-account");
      if (!stored) {
        setEmail("");
        return;
      }
      try {
        const parsed = JSON.parse(stored) as { email?: string | null };
        if (parsed?.email) {
          setEmail(parsed.email);
        } else {
          setEmail("");
        }
      } catch {
        setEmail("");
      }
    };
    loadStoredEmail();
    window.addEventListener("gamingplus-account-updated", loadStoredEmail);
    return () => {
      window.removeEventListener("gamingplus-account-updated", loadStoredEmail);
    };
  }, []);

  const fetchTickets = useCallback(async (targetEmail?: string) => {
    const normalized = (targetEmail ?? email).trim().toLowerCase();
    if (!normalized) {
      setError(labels.emailRequired);
      return;
    }

    setLoading(true);
    setError(null);
    setTickets(null);

    try {
      const response = await fetch("/api/event-registration/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: normalized }),
      });

      if (!response.ok) {
        const body = (await response.json()) as { error?: string };
        throw new Error(body?.error || labels.empty);
      }

      const data = (await response.json()) as TicketResponse;
      setTickets(data);
      if (!data.attendingDays || data.attendingDays.length === 0) {
        setError(labels.empty);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : labels.empty);
    } finally {
      setLoading(false);
    }
  }, [email, labels.emailRequired, labels.empty]);

  useEffect(() => {
    if (!email) return;
    fetchTickets(email);
  }, [email, fetchTickets]);

  const orderedTickets = DAY_ORDER.filter((day) =>
    tickets?.attendingDays?.includes(day)
  )
    .map((day) => ({
      day,
      ...TICKET_MAP[day],
    }))
    .filter((ticket) => ticket.file);

  const displayName = tickets
    ? [tickets.firstName, tickets.lastName].filter(Boolean).join(" ").trim()
    : "";

  return (
    <main
      className={`relative min-h-screen text-white bg-subtle-glow overflow-x-hidden ${typographyClass}`}
      dir={isArabic ? "rtl" : "ltr"}
    >
      <div className="fixed inset-0 bg-main-gradient z-0" />
      <MinimalNavBar />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="mx-auto max-w-4xl space-y-8">
          <header className="space-y-4 text-center">
            <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-wide">
              Gaming+
            </span>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight">
              {labels.title}
            </h1>
            <p className="text-base sm:text-lg text-white/70 max-w-2xl mx-auto">
              {labels.subtitle}
            </p>
          </header>

          <div className="rounded-2xl border border-white/10 bg-black/40 p-6 backdrop-blur-sm">
            {email ? (
              <div className="flex flex-col gap-4 text-center sm:flex-row sm:items-center sm:justify-center sm:gap-8">
                <div>
                  <p className="text-sm text-white/70">{labels.emailLabel}</p>
                  <p className="mt-1 text-sm text-white">{email}</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => fetchTickets()}
                    disabled={loading}
                    className="rounded-full bg-gradient-to-r from-[#ec0144] via-[#cb01b6] to-[#ec0144] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-pink/30 transition hover:opacity-95"
                  >
                    {loading ? labels.loading : labels.load}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (typeof window === "undefined") return;
                      window.dispatchEvent(new Event("gamingplus-account-open"));
                    }}
                    className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white/80 transition hover:border-white/40 hover:text-white"
                  >
                    {labels.openAccount}
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-4 text-center sm:flex-row sm:items-center sm:justify-center sm:gap-8">
                <p className="text-sm text-white/70">{labels.notSignedIn}</p>
                <button
                  type="button"
                  onClick={() => {
                    if (typeof window === "undefined") return;
                    window.dispatchEvent(new Event("gamingplus-account-open"));
                  }}
                  className="rounded-full bg-gradient-to-r from-[#ec0144] via-[#cb01b6] to-[#ec0144] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-pink/30 transition hover:opacity-95"
                >
                  {labels.openAccount}
                </button>
              </div>
            )}

            {error && (
              <p className="mt-4 text-center text-sm text-red-300">{error}</p>
            )}
          </div>

          {tickets && orderedTickets.length > 0 && (
            <section className="space-y-4">
              <div className="text-center text-sm text-white/70">
                {isArabic ? "أهلًا" : "Hi"}{" "}
                <span className="text-white">
                  {displayName || labels.nameFallback}
                </span>
                {isArabic ? "، هذه تذاكرك:" : ", here are your tickets:"}
              </div>

              <div className="grid gap-6">
                {orderedTickets.map((ticket) => (
                  <div
                    key={ticket.day}
                    className="overflow-hidden rounded-2xl border border-white/10 bg-black/40"
                  >
                    <Image
                      src={`/tickets/${ticket.file}`}
                      alt={ticket.label[language]}
                      width={1200}
                      height={675}
                      className="h-auto w-full"
                      sizes="100vw"
                    />
                    <div className="flex flex-wrap items-center justify-center gap-3 px-4 py-3 text-center text-sm">
                      <span className="text-white/80">
                        {ticket.label[language]}
                      </span>
                      <a
                        href={`/tickets/${ticket.file}`}
                        download
                        className="rounded-full border border-white/20 px-4 py-1.5 text-xs font-semibold text-white/80 transition hover:border-white/40 hover:text-white"
                      >
                        {labels.download}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}
