'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { infoBackgroundStyle } from '@/components/InfoContent';
import { useTranslation } from '@/hooks/useLanguage';
import { supabase } from '@/lib/supabase';

type LanguageKey = 'ar' | 'en';

type StatusType = 'info' | 'success' | 'error';

type StatusState = {
  type: StatusType;
  message: string;
};

type TagParseResult =
  | {
      ok: true;
      value: bigint;
      valueString: string;
      source: 'decimal' | 'hex_last4';
      last8?: string;
    }
  | { ok: false; reason: 'empty' | 'decimal_parse_error' | 'invalid_hex_length' };

type SerialPortLike = {
  readable?: ReadableStream<Uint8Array> | null;
  open: (options: { baudRate: number }) => Promise<void>;
  close: () => Promise<void>;
};

type SerialLike = {
  requestPort: () => Promise<SerialPortLike>;
};

const parseTagId = (value: string): TagParseResult => {
  const raw = value.trim();
  if (!raw) return { ok: false, reason: 'empty' };

  if (/^[0-9]+$/.test(raw)) {
    try {
      const asBig = BigInt(raw);
      return { ok: true, value: asBig, valueString: asBig.toString(10), source: 'decimal' };
    } catch {
      return { ok: false, reason: 'decimal_parse_error' };
    }
  }

  const normalized = raw.replace(/^0x/i, '').replace(/[^a-fA-F0-9]/g, '');
  if (normalized.length < 8 || normalized.length % 2 !== 0) {
    return { ok: false, reason: 'invalid_hex_length' };
  }

  const last8 = normalized.slice(-8);
  const asBig = BigInt(`0x${last8}`);
  return {
    ok: true,
    value: asBig,
    valueString: asBig.toString(10),
    source: 'hex_last4',
    last8,
  };
};

const extractUidHex = (line: string) => {
  const bytes = line.match(/[0-9A-Fa-f]{2}/g);
  if (!bytes || bytes.length < 4) return null;
  return bytes.join('');
};

const isLikelyUidLine = (line: string) => {
  const upper = line.toUpperCase();
  if (upper.includes('UID')) return true;
  if (upper.includes('PAGE')) return false;
  const stripped = upper.replace(/[\s:,-]/g, '');
  if (!stripped || /[^0-9A-F]/.test(stripped)) return false;
  return stripped.length >= 8;
};

export default function NfcLinkPage() {
  const { language } = useTranslation();
  const languageKey: LanguageKey = language === 'ar' ? 'ar' : 'en';
  const isArabic = languageKey === 'ar';
  const textAlign = isArabic ? 'text-right' : 'text-left';
  const fontFamily = isArabic ? 'font-mokhtar' : 'font-sinter';

  const labels = useMemo(
    () => ({
      title: {
        ar: 'ربط وسم NFC مع المستخدم',
        en: 'Link NFC Tag to User',
      },
      subtitle: {
        ar: 'اربط UID من القارئ مباشرة مع حساب المستخدم بسرعة ووضوح.',
        en: 'Link a reader UID directly to a user account quickly and clearly.',
      },
      about: {
        ar: 'هنا تربط ID المستخدم مع وسم NFC بسرعة. نقوم بقراءة UID والتحقق منه قبل الإرسال إلى قاعدة البيانات.',
        en: 'Use this page to link a user ID to an NFC tag. We validate the UID before sending it to the database.',
      },
      userId: { ar: 'ID المستخدم', en: 'User ID' },
      tagId: { ar: 'Tag ID', en: 'Tag ID' },
      hint: {
        ar: 'الصق UID أو الرقم العشري للوسم؛ نحول آخر 4 بايت من hex إلى رقم عشري.',
        en: 'Paste a UID or decimal tag ID; we convert the last 4 bytes of hex to decimal.',
      },
      connect: { ar: 'اتصل بالجهاز', en: 'Connect device' },
      disconnect: { ar: 'فصل الاتصال', en: 'Disconnect' },
      submit: { ar: 'إرسال الآن', en: 'Submit now' },
      details: { ar: 'تفاصيل سريعة', en: 'Quick details' },
      connection: { ar: 'حالة الاتصال', en: 'Connection status' },
      lastSubmit: { ar: 'آخر إرسال', en: 'Last submit' },
      lastLinked: { ar: 'آخر ربط', en: 'Last linked' },
      notLinked: { ar: 'ما فيه ربط حتى الآن', en: 'No links yet' },
      name: { ar: 'الاسم', en: 'Name' },
      note: { ar: 'ملاحظة', en: 'Note' },
      noteText: {
        ar: 'تأكد تختار المنفذ الصح قبل الإرسال.',
        en: 'Make sure you pick the correct port before submitting.',
      },
      connected: { ar: 'الجهاز: متصل', en: 'Device: connected' },
      disconnected: { ar: 'الجهاز: مو متصل', en: 'Device: disconnected' },
      noSubmit: { ar: 'لسه ما صار إرسال', en: 'No submissions yet' },
      required: { ar: 'هذا الحقل مطلوب', en: 'This field is required' },
      invalidTag: {
        ar: 'ID الـNFC مو صحيح. حط UID بصيغة hex أو رقم عشري فيه 4 بايت على الأقل.',
        en: 'Invalid NFC ID. Provide a hex UID or decimal with at least 4 bytes.',
      },
      sending: { ar: 'بنرسل الآن...', en: 'Sending now...' },
      ready: { ar: 'جاهزين للربط. عبي البيانات المطلوبة.', en: 'Ready to link. Fill in the required fields.' },
      success: {
        ar: '✅ تم الربط! تم حفظ البيانات.',
        en: '✅ Linked successfully! Data saved.',
      },
      fail: {
        ar: '❌ فيه خطأ أثناء الإرسال.',
        en: '❌ Something went wrong during submission.',
      },
      serialUnsupported: {
        ar: 'متصفحك ما يدعم Web Serial.',
        en: 'Your browser does not support Web Serial.',
      },
      serialConnected: { ar: 'اتصلنا بالجهاز. ننتظر UID...', en: 'Device connected. Waiting for UID...' },
      serialReadError: { ar: 'صار خطأ في قراءة الجهاز:', en: 'Device read error:' },
      serialConnectError: { ar: 'ما ضبط الاتصال بالجهاز:', en: 'Could not connect to device:' },
    }),
    []
  );

  const [userId, setUserId] = useState('');
  const [tagIdInput, setTagIdInput] = useState('');
  const [errors, setErrors] = useState<{ userId?: string; tagId?: string }>({});
  const [status, setStatus] = useState<StatusState>({
    type: 'info',
    message: labels.ready[languageKey],
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serialActive, setSerialActive] = useState(false);
  const [serialSupported, setSerialSupported] = useState(true);
  const [lastSubmit, setLastSubmit] = useState(labels.noSubmit[languageKey]);
  const [lastLinked, setLastLinked] = useState<{
    userId: string;
    tagId: string;
    time: string;
    name?: string | null;
  } | null>(null);

  const serialPortRef = useRef<SerialPortLike | null>(null);
  const serialReaderRef = useRef<ReadableStreamDefaultReader<Uint8Array> | null>(null);
  const serialActiveRef = useRef(false);

  useEffect(() => {
    setSerialSupported(typeof navigator !== 'undefined' && 'serial' in navigator);
  }, []);

  useEffect(() => {
    setStatus({ type: 'info', message: labels.ready[languageKey] });
    setLastSubmit(labels.noSubmit[languageKey]);
    setLastLinked(null);
  }, [labels, languageKey]);

  const handleSerialLine = useCallback(
    (line: string) => {
      const trimmed = line.trim();
      if (!trimmed) return;
      if (!isLikelyUidLine(trimmed)) return;

      let candidate = trimmed;
      let parsed = parseTagId(candidate);
      const hex = extractUidHex(trimmed);
      if (hex) {
        candidate = hex;
        parsed = parseTagId(hex);
      }

      if (parsed.ok) {
        setTagIdInput(parsed.valueString);
        setStatus({
          type: 'info',
          message: `${labels.serialConnected[languageKey]}\n${candidate}\n${labels.tagId[languageKey]}: ${parsed.valueString}`,
        });
      }
    },
    [labels, languageKey]
  );

  const readSerialLoop = useCallback(async () => {
    const readable = serialPortRef.current?.readable;
    if (!readable) return;
    const decoder = new TextDecoder();
    const reader = readable.getReader();
    serialReaderRef.current = reader;
    let buffer = '';

    try {
      while (serialActiveRef.current) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split(/\r?\n/);
        buffer = lines.pop() ?? '';
        for (const line of lines) {
          handleSerialLine(line);
        }
      }
    } catch (error) {
      if (serialActiveRef.current) {
        const message = error instanceof Error ? error.message : String(error);
        setStatus({
          type: 'error',
          message: `${labels.serialReadError[languageKey]}\n${message}`,
        });
      }
    } finally {
      reader.releaseLock();
    }
  }, [handleSerialLine, labels, languageKey]);

  const connectSerial = useCallback(async () => {
    if (!serialSupported) {
      setStatus({ type: 'error', message: labels.serialUnsupported[languageKey] });
      return;
    }

    try {
      const serial = (navigator as Navigator & { serial?: SerialLike }).serial;
      if (!serial) {
        setStatus({ type: 'error', message: labels.serialUnsupported[languageKey] });
        return;
      }

      const port = await serial.requestPort();
      await port.open({ baudRate: 115200 });
      serialPortRef.current = port;
      serialActiveRef.current = true;
      setSerialActive(true);
      setStatus({ type: 'info', message: labels.serialConnected[languageKey] });
      void readSerialLoop();
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      setStatus({
        type: 'error',
        message: `${labels.serialConnectError[languageKey]}\n${message}`,
      });
    }
  }, [labels, languageKey, readSerialLoop, serialSupported]);

  const disconnectSerial = useCallback(async () => {
    serialActiveRef.current = false;
    setSerialActive(false);
    if (serialReaderRef.current) {
      await serialReaderRef.current.cancel();
      serialReaderRef.current = null;
    }
    if (serialPortRef.current) {
      await serialPortRef.current.close();
      serialPortRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      void disconnectSerial();
    };
  }, [disconnectSerial]);

  const validate = () => {
    const nextErrors: { userId?: string; tagId?: string } = {};
    if (!userId.trim()) {
      nextErrors.userId = labels.required[languageKey];
    }
    if (!tagIdInput.trim()) {
      nextErrors.tagId = labels.required[languageKey];
    } else if (!parseTagId(tagIdInput).ok) {
      nextErrors.tagId = labels.invalidTag[languageKey];
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const resolveVisitorName = useCallback(async (rawUserId: string) => {
    const trimmed = rawUserId.trim();
    if (!trimmed) return null;

    const isNumeric = /^[0-9]+$/.test(trimmed);
    const isEmail = trimmed.includes('@');
    if (!isNumeric && !isEmail) return null;

    const query = supabase.from('visitors').select('first_name,last_name,email').limit(1);
    const { data, error } = isNumeric
      ? await query.eq('visitor_id', Number(trimmed))
      : await query.eq('email', trimmed.toLowerCase());

    if (error) {
      console.error('Failed to fetch visitor name', error);
      return null;
    }

    const record = data?.[0];
    if (!record) return null;

    const name = [record.first_name, record.last_name].filter(Boolean).join(' ').trim();
    return name || record.email || null;
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    const parsedTag = parseTagId(tagIdInput);
    if (!parsedTag.ok) {
      setStatus({ type: 'error', message: labels.invalidTag[languageKey] });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: 'info', message: labels.sending[languageKey] });

    try {
      const { data, error } = await supabase.rpc('update_visitor_tag', {
        p_tag_id: parsedTag.valueString,
        p_user_id: userId.trim(),
      });

      if (error) {
        console.error(error);
        setStatus({
          type: 'error',
          message: `${labels.fail[languageKey]}\n${error.message || ''}`.trim(),
        });
        return;
      }

      const payload = Array.isArray(data) ? data[0] : data;
      if (payload && payload.success === true) {
        setStatus({ type: 'success', message: labels.success[languageKey] });
        const timeLabel = new Date().toLocaleTimeString(isArabic ? 'ar' : 'en-US');
        setLastSubmit(timeLabel);
        const name = await resolveVisitorName(userId);
        setLastLinked({
          userId: userId.trim(),
          tagId: parsedTag.valueString,
          time: timeLabel,
          name,
        });
        setUserId('');
        setTagIdInput('');
        setErrors({});
      } else {
        const reason = payload?.error || labels.fail[languageKey];
        setStatus({ type: 'error', message: String(reason) });
      }
    } catch (error) {
      console.error(error);
      const message = error instanceof Error ? error.message : String(error);
      setStatus({
        type: 'error',
        message: `${labels.fail[languageKey]}\n${message}`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const statusTone =
    status.type === 'success'
      ? 'border-emerald-400/40 text-emerald-200 bg-emerald-500/10'
      : status.type === 'error'
      ? 'border-rose-400/40 text-rose-200 bg-rose-500/10'
      : 'border-white/10 text-white/70 bg-white/5';

  return (
    <div
      className={`relative min-h-screen overflow-hidden text-white ${fontFamily}`}
      style={infoBackgroundStyle}
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#05060b_0%,#0b0b16_45%,#0a0a13_100%)] opacity-60" />
        <div className="absolute inset-0 bg-[radial-gradient(900px_circle_at_20%_0%,rgba(236,1,68,0.2),transparent_60%),radial-gradient(800px_circle_at_80%_15%,rgba(203,1,182,0.18),transparent_60%),radial-gradient(700px_circle_at_50%_100%,rgba(245,199,106,0.12),transparent_70%)]" />
        <div className="absolute inset-0 opacity-[0.08] bg-[linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:120px_100%]" />
      </div>

      <div className="relative z-10">
        <Header />
        <main className="w-full px-4 pb-20 pt-24 sm:pt-28">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-10">
            <header className="text-center">
              <h1 className="text-2xl font-black tracking-[0.12em] sm:text-3xl md:text-4xl">
                {labels.title[languageKey]}
              </h1>
              <p className="mt-3 text-sm text-white/70 sm:text-base">
                {labels.subtitle[languageKey]}
              </p>
            </header>

            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <section className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(236,1,68,0.15),transparent_55%),linear-gradient(135deg,rgba(43,15,53,0.95),rgba(12,7,16,0.96))] p-6 shadow-[0_30px_70px_-40px_rgba(0,0,0,0.7)] sm:p-8">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_55%)]" />
                <div className="relative z-10 space-y-6">
                  <div className="flex items-center gap-3">
                    <span className="h-1 w-12 rounded-full bg-[linear-gradient(90deg,#ff2f86,#ff5bb2)]" />
                    <h2 className={`text-xl font-extrabold ${textAlign}`}>
                      {labels.title[languageKey]}
                    </h2>
                  </div>
                  <p className={`text-sm text-white/70 ${textAlign}`}>
                    {labels.about[languageKey]}
                  </p>

                  <form onSubmit={handleSubmit} className="grid gap-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="flex flex-col gap-2">
                        <label className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
                          {labels.userId[languageKey]}
                        </label>
                        <input
                          value={userId}
                          onChange={(event) => setUserId(event.target.value)}
                          placeholder={isArabic ? 'مثال: 123 أو UUID' : 'Example: 123 or UUID'}
                          className="h-12 rounded-2xl border border-white/10 bg-black/30 px-4 text-sm text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)] focus:outline-none focus:ring-2 focus:ring-[#ff2f86]/40"
                        />
                        {errors.userId && (
                          <span className="text-xs text-rose-200">{errors.userId}</span>
                        )}
                      </div>
                      <div className="flex flex-col gap-2 sm:col-span-2">
                        <label className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
                          {labels.tagId[languageKey]}
                        </label>
                        <input
                          value={tagIdInput}
                          onChange={(event) => setTagIdInput(event.target.value)}
                          placeholder={isArabic ? 'مثال: 305419896' : 'Example: 305419896'}
                          className="h-12 rounded-2xl border border-white/10 bg-black/30 px-4 text-sm text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)] focus:outline-none focus:ring-2 focus:ring-[#ff2f86]/40"
                          dir="ltr"
                        />
                        {errors.tagId && (
                          <span className="text-xs text-rose-200">{errors.tagId}</span>
                        )}
                      </div>
                    </div>

                    <p className={`text-xs text-white/50 ${textAlign}`}>
                      {labels.hint[languageKey]}
                    </p>

                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          if (serialActive) {
                            void disconnectSerial();
                          } else {
                            void connectSerial();
                          }
                        }}
                        className={`h-12 rounded-full border px-5 text-xs font-semibold uppercase tracking-[0.2em] transition shadow-[0_12px_24px_-12px_rgba(255,47,134,0.45)] ${
                          serialActive
                            ? 'border-[#ff2f86]/60 bg-[#ff2f86]/20 text-white'
                            : 'border-white/20 bg-white/5 text-white/70 hover:bg-white/10'
                        } ${!serialSupported ? 'opacity-60' : ''}`}
                        disabled={!serialSupported}
                      >
                        {serialActive
                          ? labels.disconnect[languageKey]
                          : labels.connect[languageKey]}
                      </button>
                      <button
                        type="submit"
                        className="h-12 rounded-full bg-[linear-gradient(135deg,#ff2f86,#ff5bb2)] px-6 text-xs font-bold uppercase tracking-[0.2em] text-[#12060f] shadow-[0_16px_30px_-16px_rgba(255,47,134,0.6)] transition hover:-translate-y-0.5"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? labels.sending[languageKey] : labels.submit[languageKey]}
                      </button>
                    </div>

                    <div className={`rounded-2xl border px-4 py-4 text-sm whitespace-pre-line ${statusTone}`}>
                      {status.message}
                    </div>
                  </form>
                </div>
              </section>

              <aside className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[linear-gradient(160deg,rgba(23,12,30,0.96),rgba(10,6,14,0.96))] p-6 shadow-[0_25px_60px_-40px_rgba(0,0,0,0.7)] sm:p-8">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.06),transparent_60%)]" />
                <div className="relative z-10 space-y-5">
                  <div className="flex items-center gap-3">
                    <span className="h-1 w-10 rounded-full bg-[linear-gradient(90deg,#ff2f86,#ff5bb2)]" />
                    <h3 className={`text-lg font-extrabold ${textAlign}`}>
                      {labels.details[languageKey]}
                    </h3>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/30 px-4 py-4">
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
                        {labels.connection[languageKey]}
                      </span>
                      <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white">
                        {serialActive ? labels.connected[languageKey] : labels.disconnected[languageKey]}
                      </span>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-black/30 px-4 py-4 text-sm text-white/80">
                      <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
                        {labels.lastLinked[languageKey]}
                      </span>
                      {lastLinked ? (
                        <div className="mt-2 space-y-1">
                          <div className="text-sm font-semibold text-white">
                            {lastLinked.name ?? lastLinked.userId}
                          </div>
                          <div className="text-xs text-white/70">
                            {labels.userId[languageKey]}: {lastLinked.userId}
                          </div>
                          <div className="text-xs text-white/70">
                            {labels.tagId[languageKey]}: {lastLinked.tagId}
                          </div>
                          <div className="text-xs text-white/60">
                            {lastLinked.time}
                          </div>
                        </div>
                      ) : (
                        <p className="mt-2 text-xs text-white/60">{labels.notLinked[languageKey]}</p>
                      )}
                    </div>
                    <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/30 px-4 py-4">
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
                        {labels.lastSubmit[languageKey]}
                      </span>
                      <span className="text-sm font-semibold text-white">{lastSubmit}</span>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-black/30 px-4 py-4 text-sm text-white/70">
                      <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
                        {labels.note[languageKey]}
                      </span>
                      <p className="mt-2 leading-relaxed">{labels.noteText[languageKey]}</p>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
}
