"use client";

import Link from 'next/link';
import Image from 'next/image';
import { FaBars, FaMars, FaVenus } from 'react-icons/fa';
import { useState, useEffect, useRef, useCallback, useDeferredValue, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { createPortal } from 'react-dom';
import type { FormEvent } from 'react';
import { motion, AnimatePresence } from './CssMotion';
import { usePathname } from 'next/navigation';
import LanguageSwitcher from './LanguageSwitcher';
import { useTranslation, useLanguage } from '../hooks/useLanguage';
import type { Member } from '@/lib/supabase';
import RegistrationOptions from './RegistrationOptions'; 

const EMAIL_DOMAINS = ['gmail.com', 'outlook.com', 'hotmail.com', 'yahoo.com', 'icloud.com'];
const SHOW_QUESTS = false;

type GamerTypeResult = { gamerType: string | null; gamerCode: string | null };
type LanguageKey = 'ar' | 'en';
type SegmentCode = 'MOB' | 'SHO' | 'SPO' | 'LOY' | 'HIS' | 'EXP' | 'TRE' | 'SOC' | 'STO' | 'CHI';
type MemberBadge = {
  roleAr: string | null;
  roleEn: string | null;
  committeeAr: string | null;
  committeeEn: string | null;
  committeeId: number | string | null;
};

type FriendProfile = {
  email: string;
  fullName: string;
  gamerType: string | null;
};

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
};

type QuestProgress = QuestRow & {
  doneCount: number;
  requiredCount: number;
  isComplete: boolean;
};

type JsQrReader = (data: Uint8ClampedArray, width: number, height: number) => { data: string } | null;

type AccountProfile = {
  fullName: string;
  email: string;
  gamerType: string | null;
  gamerCode: string | null;
  member?: MemberBadge | null;
  visitorId?: number | null;
  friends?: string[];
};

const getEmailSuggestions = (value: string) => {
  const trimmed = value.trim();
  const atIndex = trimmed.indexOf('@');
  if (atIndex <= 0) return [];
  const local = trimmed.slice(0, atIndex);
  const domainInput = trimmed.slice(atIndex + 1).toLowerCase();
  if (EMAIL_DOMAINS.includes(domainInput)) return [];
  return EMAIL_DOMAINS.filter((domain) => domain.startsWith(domainInput)).map(
    (domain) => `${local}@${domain}`
  );
};

const GAMER_TYPE_CODE_LOOKUP: Record<string, SegmentCode> = {
  'mobile gamer': 'MOB',
  'weapons expert': 'SHO',
  'weapon specialist': 'SHO',
  'digital athlete': 'SPO',
  'loyal wolf': 'LOY',
  'retro gamer': 'HIS',
  'the explorer': 'EXP',
  explorer: 'EXP',
  mainstreamer: 'TRE',
  'social gamer': 'SOC',
  'story taster': 'STO',
  'chill gamer': 'CHI',
  'اللاعب النقال': 'MOB',
  'خبير التسلح': 'SHO',
  'الرياضي الرقمي': 'SPO',
  'اللاعب الوفي': 'LOY',
  'مؤرخ الألعاب': 'HIS',
  'المستكشف': 'EXP',
  'لاعب الهبة': 'TRE',
  'اللاعب الاجتماعي': 'SOC',
  'متذوق القصة': 'STO',
  'اللاعب الرائق': 'CHI',
};

const isSegmentCode = (value: string | null): value is SegmentCode =>
  !!value && Object.prototype.hasOwnProperty.call(GAMER_TYPE_LABELS.en, value);

const GAMER_TYPE_LABELS: Record<LanguageKey, Record<SegmentCode, string>> = {
  en: {
    CHI: 'Chill gamer',
    SPO: 'Digital Athlete',
    EXP: 'The explorer',
    HIS: 'Retro Gamer',
    LOY: 'Loyal Wolf',
    MOB: 'Mobile Gamer',
    TRE: 'Mainstreamer',
    STO: 'Story taster',
    SOC: 'Social Gamer',
    SHO: 'Weapon specialist',
  },
  ar: {
    CHI: 'اللاعب الرائق',
    SPO: 'الرياضي الرقمي',
    EXP: 'المستكشف',
    HIS: 'مؤرخ الألعاب',
    LOY: 'اللاعب الوفي',
    MOB: 'اللاعب النقال',
    TRE: 'لاعب الهبة',
    STO: 'متذوق القصة',
    SOC: 'اللاعب الاجتماعي',
    SHO: 'خبير التسلح',
  },
};

const resolveGamerCode = (gamerType: string | null, gamerCode: string | null): SegmentCode | null => {
  if (isSegmentCode(gamerCode)) return gamerCode;
  if (!gamerType) return null;
  const key = gamerType.trim().toLowerCase();
  return GAMER_TYPE_CODE_LOOKUP[key] ?? null;
};

const COMMITTEE_COLOR_BY_ID: Record<string, string> = {};

const COMMITTEE_COLOR_MATCHES: Array<{ match: RegExp; color: string }> = [
  { match: /(tech|technology|technical|software|engineering|تقنية|التقنية|تقني|برمجة)/i, color: '#3B82F6' },
  { match: /(marketing|media|التسويق|الإعلام)/i, color: '#03E0DE' },
  { match: /(partnership|public relations|pr|الشراكات|العلاقات العامة)/i, color: '#CB01B6' },
  { match: /(pmo|project management|مكتب إدارة المشاريع)/i, color: '#21D083' },
  { match: /(competitions|stage|المسابقات|المنصة)/i, color: '#EC0144' },
  { match: /(events|exhibitions|الفعاليات|المعارض)/i, color: '#21D083' },
  { match: /(operations|logistics|العمليات|اللوجستيات)/i, color: '#03E0DE' },
];

const resolveCommitteeColor = (
  committeeId: number | string | null,
  committeeName: string | null
): string => {
  if (committeeId !== null && committeeId !== undefined) {
    const fromId = COMMITTEE_COLOR_BY_ID[String(committeeId)];
    if (fromId) return fromId;
  }

  if (committeeName) {
    const match = COMMITTEE_COLOR_MATCHES.find((entry) => entry.match.test(committeeName));
    if (match) return match.color;
  }

  return '#94A3B8';
};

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

const normalizeEmail = (value: string) => value.trim().toLowerCase();

const normalizeFriendList = (value: unknown): string[] => {
  if (!Array.isArray(value)) return [];
  const normalized = value
    .filter((item): item is string => typeof item === 'string')
    .map((item) => normalizeEmail(item))
    .filter(Boolean);
  return Array.from(new Set(normalized)).sort((a, b) => a.localeCompare(b));
};

const removeEmailFromList = (list: string[], email: string) => {
  const normalizedEmail = normalizeEmail(email);
  return normalizeFriendList(list.filter((item) => normalizeEmail(item) !== normalizedEmail));
};

const FRIEND_QR_PREFIX = 'gp:friend:';
const FRIEND_QR_VERSION = 'v1';

const encodeFriendPayload = (visitorId: number) => {
  const raw = `${visitorId}|${FRIEND_QR_VERSION}`;
  try {
    return `${FRIEND_QR_PREFIX}${btoa(raw)}`;
  } catch {
    return `${FRIEND_QR_PREFIX}${raw}`;
  }
};

const decodeFriendPayload = (payload: string): number | null => {
  if (!payload.startsWith(FRIEND_QR_PREFIX)) return null;
  const encoded = payload.slice(FRIEND_QR_PREFIX.length);
  let decoded = encoded;
  try {
    decoded = atob(encoded);
  } catch {
    // Fallback to raw string if not base64-encoded.
  }
  const [idPart] = decoded.split('|');
  const id = Number(idPart);
  return Number.isFinite(id) ? id : null;
};

const parseFriendQrValue = (value: string): number | null => {
  const trimmed = value.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith(FRIEND_QR_PREFIX)) {
    return decodeFriendPayload(trimmed);
  }
  if (/^\d+$/.test(trimmed)) {
    const id = Number(trimmed);
    return Number.isFinite(id) ? id : null;
  }
  return null;
};

const loadImage = (src: string): Promise<HTMLImageElement> =>
  new Promise((resolve, reject) => {
    if (typeof window === 'undefined') {
      reject(new Error('Image loading is only available in the browser'));
      return;
    }
    const img = new window.Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });

const getSupabaseClient = async () => {
  const { supabase } = await import('@/app/lib/supabase-browser');
  return supabase;
};

// QR rendering helpers live inside handleGenerateQr to keep dependencies localized.

// Logo component - smaller size
const Logo = () => (
  <Link href="/" className="flex items-center gap-3 group h-fit w-fit" dir="ltr">
    <div className="w-fit h-fit overflow-hidden">
      <Image
        src="/gaming-plus-kfupm-logo.png"
        alt="Gaming Plus KFUPM Logo"
        width={220}
        height={64}
        className="h-12 sm:h-14 lg:h-16 w-auto object-contain max-w-none drop-shadow-[0_0_3px_rgba(236,1,68,0.3)] group-hover:drop-shadow-[0_0_8px_rgba(236,1,68,0.5)] transition-transform duration-300 group-hover:scale-105"
        sizes="(max-width: 1024px) 160px, 220px"
        priority
      />
    </div>
    <span className="h-10 sm:h-12 lg:h-14 w-px bg-white/20" aria-hidden="true" />
    <div className="w-fit h-fit overflow-hidden">
      <Image
        src="/DSA.png"
        alt="DSA Logo"
        width={220}
        height={64}
        className="h-10 sm:h-12 lg:h-14 w-auto object-contain max-w-none drop-shadow-[0_0_3px_rgba(255,255,255,0.2)] transition-transform duration-300 group-hover:scale-105"
        sizes="(max-width: 1024px) 160px, 220px"
        priority
      />
    </div>
  </Link>
);

export const AccountMenu = ({ className = '' }: { className?: string }) => {
  const { language } = useLanguage();
  const isArabic = language === 'ar';
  const [isOpen, setIsOpen] = useState(false);
  const [isQuickQrOpen, setIsQuickQrOpen] = useState(false);
  const [view, setView] = useState<'sign-in' | 'create' | 'profile'>('sign-in');
  const [signInEmail, setSignInEmail] = useState('');
  const [signInStatus, setSignInStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [signInFeedback, setSignInFeedback] = useState('');
  const [createEmail, setCreateEmail] = useState('');
  const [createGender, setCreateGender] = useState('');
  const [createStatus, setCreateStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [createFeedback, setCreateFeedback] = useState('');
  const storageKey = 'gamingplus-account';
  const [profile, setProfile] = useState<AccountProfile | null>(() => {
    if (typeof window === 'undefined') return null;
    const stored = window.localStorage.getItem(storageKey);
    if (!stored) return null;
    try {
      const parsed = JSON.parse(stored) as {
        fullName?: string;
        email?: string;
        gamerType?: string | null;
        gamerCode?: string | null;
        member?: MemberBadge | null;
        visitorId?: number | null;
      };
      if (!parsed?.email) return null;
      const gamerType = parsed.gamerType ?? null;
      const member =
        parsed.member && typeof parsed.member === 'object'
          ? (parsed.member as MemberBadge)
          : null;
      const visitorId =
        typeof parsed.visitorId === 'number'
          ? parsed.visitorId
          : parsed.visitorId
          ? Number(parsed.visitorId)
          : null;
      const parsedFriends =
        (parsed as { friends?: unknown; friend?: unknown }).friends ??
        (parsed as { friend?: unknown }).friend;
      const friends = normalizeFriendList(parsedFriends);
      return {
        fullName: parsed.fullName || parsed.email,
        email: parsed.email,
        gamerType,
        gamerCode: resolveGamerCode(gamerType, parsed.gamerCode ?? null),
        member,
        visitorId: Number.isFinite(visitorId) ? visitorId : null,
        friends,
      };
    } catch (error) {
      console.error('Failed to restore account', error);
      window.localStorage.removeItem(storageKey);
      return null;
    }
  });
  const [qrStatus, setQrStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [qrError, setQrError] = useState('');
  const [profileTab, setProfileTab] = useState<'profile' | 'friends'>('profile');
  const [eventRegistrationStatus, setEventRegistrationStatus] = useState<
    'unknown' | 'registered' | 'missing' | 'error'
  >('unknown');
  const [friendsStatus, setFriendsStatus] = useState<'idle' | 'loading' | 'saving' | 'success' | 'error'>('idle');
  const [friendsFeedback, setFriendsFeedback] = useState('');
  const [friendEmailInput, setFriendEmailInput] = useState('');
  const [friendQrStatus, setFriendQrStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const [friendQrDataUrl, setFriendQrDataUrl] = useState<string | null>(null);
  const [friendQrError, setFriendQrError] = useState('');
  const [isFriendScanActive, setIsFriendScanActive] = useState(false);
  const [friendScanError, setFriendScanError] = useState('');
  const [incomingFriendRequests, setIncomingFriendRequests] = useState<string[]>([]);
  const [outgoingFriendRequests, setOutgoingFriendRequests] = useState<string[]>([]);
  const [friendDetails, setFriendDetails] = useState<Record<string, FriendProfile>>({});
  const [friendDetailsStatus, setFriendDetailsStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [expandedFriendEmail, setExpandedFriendEmail] = useState<string | null>(null);
  const [questProgress, setQuestProgress] = useState<QuestProgress[]>([]);
  const [questsStatus, setQuestsStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [questsError, setQuestsError] = useState('');
  const [questTrackingNote, setQuestTrackingNote] = useState('');
  const [isNameEditing, setIsNameEditing] = useState(false);
  const [nameInput, setNameInput] = useState('');
  const [nameStatus, setNameStatus] = useState<'idle' | 'saving' | 'error'>('idle');
  const [nameError, setNameError] = useState('');
  const [currentPoints, setCurrentPoints] = useState<number | null>(null);
  const [pointsStatus, setPointsStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [pointsError, setPointsError] = useState('');
  const [pointsTrackingNote, setPointsTrackingNote] = useState('');
  const canUseDOM = typeof document !== 'undefined';
  const modalRef = useRef<HTMLDivElement | null>(null);
  const createFormRef = useRef<HTMLFormElement | null>(null);
  const signInEmailRef = useRef<HTMLInputElement | null>(null);
  const createFirstNameRef = useRef<HTMLInputElement | null>(null);
  const friendScanVideoRef = useRef<HTMLVideoElement | null>(null);
  const friendScanStreamRef = useRef<MediaStream | null>(null);
  const friendScanFrameRef = useRef<number | null>(null);
  const friendScanActiveRef = useRef(false);

  useEffect(() => {
    if (!isOpen) return;
    if (view === 'sign-in') {
      signInEmailRef.current?.focus();
    } else if (view === 'create') {
      createFirstNameRef.current?.focus();
    }
  }, [isOpen, view]);

  const buttonLabel = language === 'ar' ? 'تسجيل الدخول' : 'Sign in';
  const signInTitle = language === 'ar' ? 'تسجيل الدخول' : 'Sign in';
  const createTitle = language === 'ar' ? 'إنشاء حساب' : 'Create account';
  const profileTitle = language === 'ar' ? 'حسابك' : 'Your account';
  const signInDescription =
    language === 'ar'
      ? 'أدخل بريدك الإلكتروني لتسجيل الدخول.'
      : 'Enter your email to sign in.';
  const createDescription =
    language === 'ar'
      ? 'أكمل البيانات التالية لإنشاء حساب جديد.'
      : 'Fill out the details below to create a new account.';
  const profileDescription =
    language === 'ar'
      ? 'هذه هي بيانات حسابك المسجلة.'
      : 'Here is your saved account information.';
  const emailLabel = language === 'ar' ? 'البريد الإلكتروني' : 'Email';
  const firstNameLabel = language === 'ar' ? 'الاسم الأول' : 'First name';
  const lastNameLabel = language === 'ar' ? 'اسم العائلة' : 'Last name';
  const genderLabel = language === 'ar' ? 'الجنس' : 'Gender';
  const ageLabel = language === 'ar' ? 'العمر' : 'Age';
  const studyLabel = language === 'ar' ? 'الدراسة' : 'Study';
  const fullNameLabel = language === 'ar' ? 'الاسم الكامل' : 'Full name';
  const editNameLabel = language === 'ar' ? 'تعديل الاسم' : 'Edit name';
  const saveNameLabel = language === 'ar' ? 'حفظ' : 'Save';
  const cancelNameLabel = language === 'ar' ? 'إلغاء' : 'Cancel';
  const nameRequiredLabel =
    language === 'ar' ? 'الاسم مطلوب.' : 'Name is required.';
  const nameUpdateErrorLabel =
    language === 'ar' ? 'تعذر تحديث الاسم.' : 'Could not update name.';
  const gamerTypeLabel = language === 'ar' ? 'نوع اللاعب' : 'Gamer type';
  const typeDetailsLabel = language === 'ar' ? 'وصف النوع' : 'Type description';
  const checkGamerTypeLabel =
    language === 'ar' ? 'تحقق من نوعك كلاعب' : 'Check your gamer type';
  const gamerTypeCtaTitle = language === 'ar' ? 'اكتشف نوعك كلاعب' : 'Discover your gamer type';
  const gamerTypeCtaSubtitle =
    language === 'ar'
      ? 'اختبار سريع يعطيك نتيجتك فورًا.'
      : 'A quick test with instant results.';
  const gamerTypeCtaAction = language === 'ar' ? 'ابدأ الاختبار' : 'Start the test';
  const gamerTypeResultAction = language === 'ar' ? 'عرض النتيجة' : 'View result';
  const qrLabel = language === 'ar' ? 'رمز QR' : 'QR code';
  const qrHint = language === 'ar' ? 'استخدمه عند الدخول للفعالية.' : 'Use it for event check-in.';
  const qrIdLabel = language === 'ar' ? 'رقم الزائر' : 'Visitor number';
  const qrButtonLabel = language === 'ar' ? 'إنشاء رمز QR' : 'Generate your QR code';
  const qrLoadingLabel = language === 'ar' ? 'جارٍ الإنشاء...' : 'Generating...';
  const qrErrorLabel =
    language === 'ar' ? 'تعذر إنشاء رمز QR الآن. حاول مرة أخرى.' : 'Could not generate your QR code. Please try again.';
  const qrMissingIdLabel =
    language === 'ar' ? 'لم نعثر على رقم الزائر حتى الآن.' : 'We could not find your visitor ID yet.';
  const profileTabLabel = language === 'ar' ? 'الملف الشخصي' : 'Profile';
  const friendsTabLabel = language === 'ar' ? 'قائمة الأصدقاء' : 'Friends list';
  const friendsIntroLabel =
    language === 'ar'
      ? 'أرسل طلب صداقة عبر البريد أو مسح الرمز.'
      : 'Send a friend request by email or scan their QR code.';
  const friendEmailLabel = language === 'ar' ? 'أرسل طلب صداقة بالبريد' : 'Send request by email';
  const friendEmailPlaceholder = 'name@example.com';
  const friendAddCta = language === 'ar' ? 'إرسال الطلب' : 'Send request';
  const friendScanLabel = language === 'ar' ? 'أرسل عبر رمز QR' : 'Send via QR';
  const friendScanHint =
    language === 'ar'
      ? 'وجّه الكاميرا نحو رمز صديقك لإرسال طلب.'
      : 'Point the camera at your friend’s QR to send a request.';
  const friendScanStartLabel = language === 'ar' ? 'افتح الكاميرا' : 'Open camera';
  const friendScanStopLabel = language === 'ar' ? 'إيقاف المسح' : 'Stop scanning';
  const friendScanActiveLabel = language === 'ar' ? 'جاري المسح...' : 'Scanning...';
  const friendScanFullscreenLabel = language === 'ar' ? 'المسح بملء الشاشة' : 'Full-screen scan';
  const friendScanFullscreenHint =
    language === 'ar' ? 'الكاميرا مفتوحة بملء الشاشة.' : 'Camera is open in full screen.';
  const friendScanUnsupportedLabel =
    language === 'ar'
      ? 'المسح غير مدعوم على هذا المتصفح. استخدم البريد الإلكتروني بدلاً من ذلك.'
      : 'Scanning is not supported in this browser. Use email instead.';
  const friendScanSecureLabel =
    language === 'ar'
      ? 'تحتاج الكاميرا لاتصال آمن (HTTPS). افتح الموقع عبر https أو localhost.'
      : 'Camera access requires HTTPS. Open the site over https or localhost.';
  const friendScanPermissionLabel =
    language === 'ar'
      ? 'تعذر الوصول للكاميرا. تحقق من أذونات المتصفح.'
      : 'Could not access the camera. Check browser permissions.';
  const friendScanInvalidLabel =
    language === 'ar'
      ? 'هذا الرمز غير صالح للأصدقاء.'
      : 'This QR is not a valid friend code.';
  const pointsTitle = language === 'ar' ? 'نقاطك الحالية' : 'Current points';
  const pointsLoadingLabel = language === 'ar' ? 'جارٍ تحميل النقاط...' : 'Loading points...';
  const pointsErrorLabel =
    language === 'ar' ? 'تعذر تحميل النقاط.' : 'Could not load points.';
  const pointsMissingIdLabel =
    language === 'ar'
      ? 'لم نعثر على رقم الزائر لعرض النقاط.'
      : 'We could not find your visitor ID to show points.';
  const questsTitle = language === 'ar' ? 'المهام' : 'Quests';
  const questsIntroLabel =
    language === 'ar' ? 'تابع تقدمك في المهام.' : 'Track your quest progress.';
  const questsLoadingLabel = language === 'ar' ? 'جارٍ تحميل المهام...' : 'Loading quests...';
  const questsEmptyLabel =
    language === 'ar' ? 'لا توجد مهام حالياً.' : 'No quests right now.';
  const questsErrorLabel =
    language === 'ar' ? 'تعذر تحميل المهام.' : 'Could not load quests.';
  const questsMissingIdLabel =
    language === 'ar'
      ? 'لم نعثر على رقم الزائر لتتبع التقدم.'
      : 'We could not find your visitor ID to track progress.';
  const questDoneLabel = language === 'ar' ? 'مكتملة' : 'Done';
  const questInProgressLabel = language === 'ar' ? 'قيد التنفيذ' : 'In progress';
  const questProgressLabel = language === 'ar' ? 'التقدم' : 'Progress';
  const questPointsLabel = language === 'ar' ? 'النقاط' : 'Points';
  const questSpecialLabel = language === 'ar' ? 'مميزة' : 'Special';
  const friendRequestsLabel = language === 'ar' ? 'طلبات الصداقة' : 'Friend requests';
  const friendRequestsEmptyLabel =
    language === 'ar' ? 'لا توجد طلبات حالياً.' : 'No requests right now.';
  const friendRequestsSentLabel = language === 'ar' ? 'طلبات مرسلة' : 'Sent requests';
  const friendRequestsSentEmptyLabel =
    language === 'ar' ? 'لا توجد طلبات معلّقة.' : 'No pending requests.';
  const friendRequestAcceptLabel = language === 'ar' ? 'قبول' : 'Accept';
  const friendRequestDeclineLabel = language === 'ar' ? 'رفض' : 'Decline';
  const friendRequestPendingLabel = language === 'ar' ? 'معلّق' : 'Pending';
  const friendRequestCancelLabel = language === 'ar' ? 'إلغاء' : 'Cancel';
  const friendRequestSentLabel =
    language === 'ar' ? 'تم إرسال الطلب.' : 'Friend request sent.';
  const friendRequestAcceptedLabel =
    language === 'ar' ? 'تم قبول الطلب.' : 'Friend request accepted.';
  const friendRequestDeclinedLabel =
    language === 'ar' ? 'تم رفض الطلب.' : 'Friend request declined.';
  const friendRequestCancelledLabel =
    language === 'ar' ? 'تم إلغاء الطلب.' : 'Friend request canceled.';
  const friendRequestAlreadySentLabel =
    language === 'ar' ? 'تم إرسال الطلب مسبقًا.' : 'Request already sent.';
  const friendQrLabel = language === 'ar' ? 'رمزك للأصدقاء' : 'Your friend QR';
  const friendQrHint =
    language === 'ar'
      ? 'شارك الرمز ليضيفك الآخرون بسرعة.'
      : 'Share this QR so others can add you fast.';
  const friendQrButtonLabel = language === 'ar' ? 'إنشاء رمز QR' : 'Generate QR';
  const friendQrLoadingLabel = language === 'ar' ? 'جارٍ الإنشاء...' : 'Generating...';
  const friendQrErrorLabel =
    language === 'ar'
      ? 'تعذر إنشاء رمز الأصدقاء الآن.'
      : 'Could not generate your friend QR.';
  const friendsListLabel = language === 'ar' ? 'قائمة الأصدقاء' : 'Friends list';
  const friendsEmptyLabel =
    language === 'ar'
      ? 'لا يوجد أصدقاء بعد. أضف أول صديق لك.'
      : 'No friends yet. Add your first friend.';
  const friendsLoadingLabel = language === 'ar' ? 'جارٍ تحميل الأصدقاء...' : 'Loading friends...';
  const friendRemoveLabel = language === 'ar' ? 'حذف' : 'Remove';
  const friendRemoveSuccessLabel =
    language === 'ar' ? 'تم حذف الصديق.' : 'Friend removed.';
  const friendInfoButtonLabel =
    language === 'ar' ? 'تفاصيل الصديق' : 'Friend details';
  const friendDetailsLoadingLabel =
    language === 'ar' ? 'جارٍ تحميل بيانات الأصدقاء...' : 'Loading friend details...';
  const friendGamerTypeMissingLabel =
    language === 'ar' ? 'لم يجرِ الاختبار بعد' : "Hasn't taken the test yet.";
  const friendSelfLabel =
    language === 'ar' ? 'لا يمكنك إضافة بريدك.' : 'You cannot add yourself.';
  const friendDuplicateLabel =
    language === 'ar' ? 'الصديق موجود بالفعل.' : 'Friend already added.';
  const friendNotFoundLabel =
    language === 'ar' ? 'لم نعثر على هذا البريد.' : 'We could not find that email.';
  const friendInvalidEmailLabel =
    language === 'ar' ? 'أدخل بريدًا صحيحًا.' : 'Enter a valid email.';
  const friendsErrorLabel =
    language === 'ar' ? 'حدث خطأ أثناء تحديث الأصدقاء.' : 'Something went wrong updating friends.';
  const qrRenderSize = 380;
  const friendQrRenderSize = 260;
  const signOutLabel = language === 'ar' ? 'تسجيل الخروج' : 'Sign out';
  const memberDetailsLabel = language === 'ar' ? 'اللجنة والدور' : 'Committee & role';
  const attendedLabel =
    language === 'ar'
      ? 'هل حضرت النسخة الأولى من Gaming+؟'
      : 'Did you attend the first Gaming+ edition?';
  const signInSubmitLabel = language === 'ar' ? 'تسجيل الدخول' : 'Sign in';
  const eventRegistrationLabel =
    language === 'ar' ? 'التسجيل في الفعالية' : 'Register for the event';
  const createSubmitLabel = language === 'ar' ? 'إنشاء حساب' : 'Create account';
  const loadingLabel = language === 'ar' ? 'جارٍ الإرسال...' : 'Sending link...';
  const signInHelperText =
    language === 'ar'
      ? 'سنتحقق من البريد الإلكتروني المسجل.'
      : 'We will check your registered email.';
  const createHelperText =
    language === 'ar' ? 'سيتم إنشاء حسابك مباشرة.' : 'Your account will be created immediately.';
  const signInSuccessMessage =
    language === 'ar'
      ? 'تم تسجيل الدخول بنجاح.'
      : 'Signed in successfully.';
  const signInErrorMessage =
    language === 'ar'
      ? 'تعذر تسجيل الدخول. تحقق من البريد وحاول مرة أخرى.'
      : 'Could not sign in. Check the email and try again.';
  const signInNotRegisteredMessage =
    language === 'ar' ? 'البريد الإلكتروني غير مسجل.' : 'Email is not registered.';
  const eventRegistrationMissingTitle =
    language === 'ar'
      ? 'لم تسجل في الفعالية بعد.'
      : 'You have not registered for the event.';
  const eventRegistrationMissingCta =
    language === 'ar' ? 'سجل الآن' : 'Register now';
  const eventTicketsLabel =
    language === 'ar' ? 'تذاكر الفعالية' : 'Event tickets';
  const eventTicketsCta =
    language === 'ar' ? 'عرض التذاكر' : 'View tickets';
  const createErrorMessage =
    language === 'ar'
      ? 'تعذر إنشاء الحساب. تحقق من البيانات وحاول مرة أخرى.'
      : 'Could not create the account. Check the details and try again.';
  const isSignIn = view === 'sign-in';
  const isProfile = view === 'profile';
  const ageOptions = [
    { value: 'under_18', label: language === 'ar' ? 'أقل من 18' : 'Under 18' },
    { value: '18_30', label: language === 'ar' ? '18 إلى 30' : '18 to 30' },
    { value: 'above_30', label: language === 'ar' ? 'أكثر من 30' : 'Above 30' },
  ];
  const studyOptions = [
    {
      value: 'kfupm_student',
      label: language === 'ar' ? 'طالب في جامعة الملك فهد' : 'KFUPM student',
    },
    {
      value: 'school_student',
      label: language === 'ar' ? 'طالب مدرسة' : 'School student',
    },
    {
      value: 'non_kfupm_student',
      label: language === 'ar' ? 'طالب غير تابع لجامعة الملك فهد' : 'Non-KFUPM student',
    },
    {
      value: 'non_student',
      label: language === 'ar' ? 'غير طالب' : 'Non-student',
    },
    {
      value: 'faculty_family',
      label: language === 'ar' ? 'هيئة التدريس وعائلاتهم' : 'Faculty and their family',
    },
    {
      value: 'other',
      label: language === 'ar' ? 'أخرى' : 'Other',
    },
  ];
  const attendedOptions = [
    { value: 'yes', label: language === 'ar' ? 'نعم' : 'Yes' },
    { value: 'no', label: language === 'ar' ? 'لا' : 'No' },
  ];
  const deferredSignInEmail = useDeferredValue(signInEmail);
  const deferredCreateEmail = useDeferredValue(createEmail);
  const signInSuggestions = useMemo(() => getEmailSuggestions(deferredSignInEmail), [deferredSignInEmail]);
  const createSuggestions = useMemo(() => getEmailSuggestions(deferredCreateEmail), [deferredCreateEmail]);
  const languageKey: LanguageKey = language === 'ar' ? 'ar' : 'en';
  const resolvedGamerCode = resolveGamerCode(profile?.gamerType ?? null, profile?.gamerCode ?? null);
  const hasGamerType = Boolean(resolvedGamerCode || profile?.gamerType);
  const gamerTypeDisplay = resolvedGamerCode
    ? GAMER_TYPE_LABELS[languageKey][resolvedGamerCode]
    : profile?.gamerType ?? null;
  const typeDetailsHref =
    resolvedGamerCode && gamerTypeDisplay
      ? `/gamerTest/result?segment=${resolvedGamerCode}&label=${encodeURIComponent(gamerTypeDisplay)}`
      : '/gamerTest';
  const memberRoleDisplay = profile?.member
    ? language === 'ar'
      ? profile.member.roleAr || profile.member.roleEn
      : profile.member.roleEn || profile.member.roleAr
    : null;
  const memberCommitteeDisplay = profile?.member
    ? language === 'ar'
      ? profile.member.committeeAr || profile.member.committeeEn
      : profile.member.committeeEn || profile.member.committeeAr
    : null;
  const hasMemberBadge = Boolean(memberCommitteeDisplay || memberRoleDisplay);
  const committeeColor = resolveCommitteeColor(profile?.member?.committeeId ?? null, memberCommitteeDisplay);
  const friends = useMemo(() => profile?.friends ?? [], [profile?.friends]);
  const isFriendsBusy = friendsStatus === 'loading' || friendsStatus === 'saving';
  const textAlign = language === 'ar' ? 'text-right' : 'text-left';

  const resetSignIn = useCallback(() => {
    setSignInEmail('');
    setSignInStatus('idle');
    setSignInFeedback('');
  }, []);

  const resetCreate = useCallback(() => {
    setCreateEmail('');
    setCreateGender('');
    setCreateStatus('idle');
    setCreateFeedback('');
    createFormRef.current?.reset();
  }, [setCreateEmail, setCreateGender, setCreateStatus, setCreateFeedback]);

  const handleQuickQrClose = useCallback(() => {
    setIsQuickQrOpen(false);
  }, []);

  const handleOpen = useCallback(() => {
    setIsOpen(true);
    setView(profile ? 'profile' : 'sign-in');
    setProfileTab('profile');
    setFriendEmailInput('');
    setFriendsStatus('idle');
    setFriendsFeedback('');
    setFriendQrStatus('idle');
    setFriendQrDataUrl(null);
    setFriendQrError('');
    setFriendScanError('');
    setIncomingFriendRequests([]);
    setOutgoingFriendRequests([]);
    setExpandedFriendEmail(null);
    setFriendDetails({});
    setFriendDetailsStatus('idle');
    setQuestProgress([]);
    setQuestsStatus('idle');
    setQuestsError('');
    setQuestTrackingNote('');
    setCurrentPoints(null);
    setPointsStatus('idle');
    setPointsError('');
    setPointsTrackingNote('');
    resetSignIn();
    resetCreate();
  }, [profile, resetCreate, resetSignIn]);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    setView('sign-in');
    setProfileTab('profile');
    setFriendEmailInput('');
    setFriendsStatus('idle');
    setFriendsFeedback('');
    setFriendQrStatus('idle');
    setFriendQrDataUrl(null);
    setFriendQrError('');
    setFriendScanError('');
    setIncomingFriendRequests([]);
    setOutgoingFriendRequests([]);
    setExpandedFriendEmail(null);
    setFriendDetails({});
    setFriendDetailsStatus('idle');
    setQuestProgress([]);
    setQuestsStatus('idle');
    setQuestsError('');
    setQuestTrackingNote('');
    setCurrentPoints(null);
    setPointsStatus('idle');
    setPointsError('');
    setPointsTrackingNote('');
    resetSignIn();
    resetCreate();
  }, [resetCreate, resetSignIn]);

  const handleSignOut = useCallback(() => {
    setProfile(null);
    setView('sign-in');
    setProfileTab('profile');
    resetSignIn();
    resetCreate();
    setQrStatus('idle');
    setQrDataUrl(null);
    setQrError('');
    setFriendEmailInput('');
    setFriendsStatus('idle');
    setFriendsFeedback('');
    setFriendQrStatus('idle');
    setFriendQrDataUrl(null);
    setFriendQrError('');
    setFriendScanError('');
    setIncomingFriendRequests([]);
    setOutgoingFriendRequests([]);
    setExpandedFriendEmail(null);
    setFriendDetails({});
    setFriendDetailsStatus('idle');
    setQuestProgress([]);
    setQuestsStatus('idle');
    setQuestsError('');
    setQuestTrackingNote('');
    setCurrentPoints(null);
    setPointsStatus('idle');
    setPointsError('');
    setPointsTrackingNote('');
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(storageKey);
    }
  }, [resetCreate, resetSignIn, storageKey]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!profile) {
      window.localStorage.removeItem(storageKey);
      window.dispatchEvent(new Event('gamingplus-account-updated'));
      return;
    }
    window.localStorage.setItem(storageKey, JSON.stringify(profile));
    window.dispatchEvent(new Event('gamingplus-account-updated'));
  }, [profile, storageKey]);


  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        handleClose();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleClose, isOpen]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleOpenEvent = () => handleOpen();
    window.addEventListener('gamingplus-account-open', handleOpenEvent);
    return () => {
      window.removeEventListener('gamingplus-account-open', handleOpenEvent);
    };
  }, [handleOpen]);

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

  const startNameEdit = useCallback(() => {
    setNameInput(profile?.fullName ?? '');
    setNameError('');
    setNameStatus('idle');
    setIsNameEditing(true);
  }, [profile?.fullName]);

  const cancelNameEdit = useCallback(() => {
    setIsNameEditing(false);
    setNameError('');
    setNameStatus('idle');
  }, []);

  const saveNameEdit = useCallback(
    async (event?: FormEvent<HTMLFormElement>) => {
      if (event) event.preventDefault();
      if (!profile?.email) return;
      const trimmed = nameInput.trim();
      if (!trimmed) {
        setNameError(nameRequiredLabel);
        setNameStatus('error');
        return;
      }

      const parts = trimmed.split(/\s+/);
      const firstName = parts.shift() ?? '';
      const lastName = parts.join(' ').trim();
      setNameStatus('saving');
      setNameError('');

      try {
        const supabase = await getSupabaseClient();
        const { error } = await supabase
          .from('visitors')
          .update({ first_name: firstName, last_name: lastName })
          .eq('email', profile.email);

        if (error) {
          console.error('Failed to update name', error);
          setNameStatus('error');
          setNameError(nameUpdateErrorLabel);
          return;
        }

        setProfile((current) => {
          if (!current) return current;
          return { ...current, fullName: trimmed };
        });
        setIsNameEditing(false);
        setNameStatus('idle');
      } catch (error) {
        console.error('Failed to update name', error);
        setNameStatus('error');
        setNameError(nameUpdateErrorLabel);
      }
    },
    [nameInput, nameRequiredLabel, nameUpdateErrorLabel, profile?.email]
  );

  const fetchMemberBadge = useCallback(async (email: string): Promise<MemberBadge | null> => {
    try {
      const response = await fetch(`/api/members?email=${encodeURIComponent(email)}`, {
        cache: 'no-store',
      });

      if (!response.ok) {
        return null;
      }

      const result = await response.json();
      const member = (result?.data?.[0] as Member | undefined) ?? null;
      if (!member) {
        return null;
      }

      const committeeName = member.Committee?.Name ?? null;

      return {
        roleAr: member.Ar_Role ?? null,
        roleEn: member.En_Role ?? null,
        committeeAr: committeeName,
        committeeEn: committeeName,
        committeeId: member['Committee ID'] ?? null,
      };
    } catch (error) {
      console.error('Failed to fetch member info', error);
      return null;
    }
  }, []);

  const fetchGamerType = useCallback(async (email: string): Promise<GamerTypeResult> => {
    const fallbackLookup = async (): Promise<GamerTypeResult> => {
      const supabase = await getSupabaseClient();
      const { data, error } = await supabase
        .from('gamer_test_submissions')
        .select('gamer_segment_label,gamer_segment_code')
        .ilike('email', email)
        .order('created_at', { ascending: false })
        .limit(1);

      if (error) {
        console.error('Fallback gamer type lookup failed', error);
        return { gamerType: null, gamerCode: null };
      }

      const gamerType = data?.[0]?.gamer_segment_label ?? null;
      const gamerCode = resolveGamerCode(gamerType, data?.[0]?.gamer_segment_code ?? null);
      if (gamerType) {
        const { error: updateError } = await supabase
          .from('visitors')
          .update({ gamerType })
          .eq('email', email);
        if (updateError) {
          console.error('Failed to update visitor gamer type', updateError);
        }
      }

      return { gamerType, gamerCode };
    };

    try {
      const response = await fetch('/api/gamer-type', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
        cache: 'no-store',
      });

      if (!response.ok) {
        return await fallbackLookup();
      }

      const data = await response.json();
      const gamerType = typeof data?.gamerType === 'string' ? data.gamerType : null;
      const gamerCode = resolveGamerCode(
        gamerType,
        typeof data?.gamerCode === 'string' ? data.gamerCode : null
      );
      if (gamerType || gamerCode) {
        return { gamerType, gamerCode };
      }
      return await fallbackLookup();
    } catch (error) {
      console.error('Failed to fetch gamer type', error);
      return await fallbackLookup();
    }
  }, []);

  useEffect(() => {
    if (!isOpen || !profile?.email || profile?.member) return;
    let isCancelled = false;

    const refreshMemberBadge = async () => {
      const badge = await fetchMemberBadge(profile.email);
      if (isCancelled || !badge) return;
      setProfile((current) => {
        if (!current) return current;
        return { ...current, member: badge };
      });
    };

    refreshMemberBadge();

    return () => {
      isCancelled = true;
    };
  }, [fetchMemberBadge, isOpen, profile?.email, profile?.member]);

  useEffect(() => {
    if (!isOpen || !profile?.email || profile?.visitorId) return;
    let isCancelled = false;

    const refreshVisitorId = async () => {
      const visitorId = await fetchVisitorId(profile.email);
      if (isCancelled || !visitorId) return;
      setProfile((current) => {
        if (!current) return current;
        return { ...current, visitorId };
      });
    };

    refreshVisitorId();

    return () => {
      isCancelled = true;
    };
  }, [fetchVisitorId, isOpen, profile?.email, profile?.visitorId]);

  useEffect(() => {
    if (!isOpen || !profile?.email) return;
    let isCancelled = false;

    const refreshGamerType = async () => {
      const result = await fetchGamerType(profile.email);
      if (isCancelled || (!result.gamerType && !result.gamerCode)) return;

      setProfile((current) => {
        if (!current) return current;
        const nextGamerType = result.gamerType ?? current.gamerType;
        const nextGamerCode = result.gamerCode ?? current.gamerCode;
        if (nextGamerType === current.gamerType && nextGamerCode === current.gamerCode) {
          return current;
        }
        return { ...current, gamerType: nextGamerType, gamerCode: nextGamerCode };
      });
    };

    refreshGamerType();

    return () => {
      isCancelled = true;
    };
  }, [fetchGamerType, isOpen, profile?.email, profile?.gamerType]);

  useEffect(() => {
    if (!isOpen || !profile?.email || view !== 'profile' || profileTab !== 'profile') return;
    let isCancelled = false;

    const refreshEventRegistration = async () => {
      setEventRegistrationStatus('unknown');
      try {
        const supabase = await getSupabaseClient();
        const { data, error } = await supabase
          .from('visitors')
          .select('attending_days,heard_from')
          .eq('email', profile.email)
          .limit(1);

        if (isCancelled) return;
        if (error) {
          setEventRegistrationStatus('error');
          return;
        }

        const record = data?.[0];
        const attendingDays = record?.attending_days ?? null;
        const heardFrom = record?.heard_from ?? null;
        const hasDays = Array.isArray(attendingDays)
          ? attendingDays.length > 0
          : Boolean(attendingDays);
        const isRegistered = hasDays || Boolean(heardFrom);
        setEventRegistrationStatus(isRegistered ? 'registered' : 'missing');
      } catch (err) {
        if (!isCancelled) {
          console.error('Failed to fetch event registration status', err);
          setEventRegistrationStatus('error');
        }
      }
    };

    refreshEventRegistration();

    return () => {
      isCancelled = true;
    };
  }, [isOpen, profile?.email, profileTab, view]);

  const resolveProfileVisitorId = useCallback(async (): Promise<number | null> => {
    if (!profile?.email) return null;
    let visitorId = profile.visitorId ?? null;
    if (!visitorId) {
      visitorId = await fetchVisitorId(profile.email);
      if (visitorId) {
        setProfile((current) => {
          if (!current) return current;
          return { ...current, visitorId };
        });
      }
    }
    return visitorId;
  }, [fetchVisitorId, profile?.email, profile?.visitorId]);

  const refreshQuests = useCallback(async () => {
    if (!profile?.email) return;
    setQuestsStatus('loading');
    setQuestsError('');
    setQuestTrackingNote('');
    try {
      const supabase = await getSupabaseClient();
      const { data: questsData, error: questsFetchError } = await supabase
        .from('quests')
        .select(
          'quest_id,quest_name,quest_name_ar,quest_points,quest_description,quest_description_ar,repeat_limit,is_special,zone_id'
        )
        .order('quest_id', { ascending: true });

      if (questsFetchError) {
        setQuestsStatus('error');
        setQuestsError(questsErrorLabel);
        return;
      }

      const visitorId = await resolveProfileVisitorId();
      const doneCounts: Record<number, number> = {};

      if (visitorId) {
        const { data: doneData, error: doneError } = await supabase
          .from('quests_done')
          .select('quest_id')
          .eq('visitor_id', visitorId);

        if (doneError) {
          setQuestsStatus('error');
          setQuestsError(questsErrorLabel);
          return;
        }

        doneData?.forEach((row) => {
          doneCounts[row.quest_id] = (doneCounts[row.quest_id] ?? 0) + 1;
        });
      } else {
        setQuestTrackingNote(questsMissingIdLabel);
      }

      const nextQuests = (questsData ?? []).map((quest) => {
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
      setQuestsError(questsErrorLabel);
    }
  }, [profile?.email, questsErrorLabel, questsMissingIdLabel, resolveProfileVisitorId]);

  useEffect(() => {
    if (!SHOW_QUESTS) return;
    if (!isOpen || !profile?.email || profileTab !== 'profile') return;
    let isCancelled = false;

    const load = async () => {
      if (isCancelled) return;
      await refreshQuests();
    };

    load();

    return () => {
      isCancelled = true;
    };
  }, [isOpen, profile?.email, profileTab, refreshQuests]);

  const refreshPoints = useCallback(async () => {
    if (!profile?.email) return;
    setPointsStatus('loading');
    setPointsError('');
    setPointsTrackingNote('');
    try {
      const supabase = await getSupabaseClient();
      const visitorId = await resolveProfileVisitorId();

      if (!visitorId) {
        setCurrentPoints(null);
        setPointsTrackingNote(pointsMissingIdLabel);
        setPointsStatus('idle');
        return;
      }

      const { data, error } = await supabase
        .from('pointtable')
        .select('current_points')
        .eq('visitor_id', visitorId)
        .limit(1);

      if (error) {
        setPointsStatus('error');
        setPointsError(pointsErrorLabel);
        return;
      }

      const points = typeof data?.[0]?.current_points === 'number' ? data[0].current_points : null;
      setCurrentPoints(points);
      setPointsStatus('idle');
    } catch (error) {
      console.error('Failed to load points', error);
      setPointsStatus('error');
      setPointsError(pointsErrorLabel);
    }
  }, [profile?.email, pointsErrorLabel, pointsMissingIdLabel, resolveProfileVisitorId]);

  useEffect(() => {
    if (!isOpen || !profile?.email || profileTab !== 'profile') return;
    let isCancelled = false;

    const load = async () => {
      if (isCancelled) return;
      await refreshPoints();
    };

    load();

    return () => {
      isCancelled = true;
    };
  }, [isOpen, profile?.email, profileTab, refreshPoints]);

  const refreshFriends = useCallback(async () => {
    if (!profile?.email) return;
    setFriendsStatus('loading');
    setFriendsFeedback('');
    try {
      const supabase = await getSupabaseClient();
      const { data, error } = await supabase
        .from('visitors')
        .select('friend,friend_requests_in,friend_requests_out')
        .eq('email', profile.email)
        .limit(1);

      if (error) {
        setFriendsStatus('error');
        setFriendsFeedback(friendsErrorLabel);
        return;
      }

      const nextFriends = normalizeFriendList(data?.[0]?.friend);
      const nextIncoming = normalizeFriendList(data?.[0]?.friend_requests_in);
      const nextOutgoing = normalizeFriendList(data?.[0]?.friend_requests_out);
      setProfile((current) => {
        if (!current) return current;
        const currentFriends = current.friends ?? [];
        if (currentFriends.join('|') === nextFriends.join('|')) {
          return current;
        }
        return { ...current, friends: nextFriends };
      });
      setIncomingFriendRequests(nextIncoming);
      setOutgoingFriendRequests(nextOutgoing);
      setFriendsStatus('idle');
    } catch (error) {
      console.error('Failed to load friends', error);
      setFriendsStatus('error');
      setFriendsFeedback(friendsErrorLabel);
    }
  }, [friendsErrorLabel, profile?.email]);

  useEffect(() => {
    if (!isOpen || !profile?.email) return;
    let isCancelled = false;

    const load = async () => {
      if (isCancelled) return;
      await refreshFriends();
    };

    load();

    return () => {
      isCancelled = true;
    };
  }, [isOpen, profile?.email, refreshFriends]);

  useEffect(() => {
    if (friendsStatus !== 'success') return;
    const timeout = window.setTimeout(() => {
      setFriendsStatus('idle');
      setFriendsFeedback('');
    }, 2200);
    return () => window.clearTimeout(timeout);
  }, [friendsStatus]);

  const saveFriends = useCallback(
    async (nextFriends: string[], successMessage?: string) => {
      if (!profile?.email) return;
      setFriendsStatus('saving');
      setFriendsFeedback('');
      const supabase = await getSupabaseClient();
      const { error } = await supabase
        .from('visitors')
        .update({ friend: nextFriends })
        .eq('email', profile.email);

      if (error) {
        setFriendsStatus('error');
        setFriendsFeedback(friendsErrorLabel);
        return;
      }

      setProfile((current) => {
        if (!current) return current;
        return { ...current, friends: nextFriends };
      });
      setFriendsStatus('success');
      setFriendsFeedback(successMessage ?? '');
    },
    [friendsErrorLabel, profile?.email]
  );

  const updateCurrentFriendState = useCallback(
    async (
      nextFriends: string[],
      nextIncomingRequests: string[],
      nextOutgoingRequests: string[],
      successMessage?: string
    ) => {
      if (!profile?.email) return false;
      const normalizedFriends = normalizeFriendList(nextFriends);
      const normalizedIncoming = normalizeFriendList(nextIncomingRequests);
      const normalizedOutgoing = normalizeFriendList(nextOutgoingRequests);
      setFriendsStatus('saving');
      setFriendsFeedback('');
      const supabase = await getSupabaseClient();
      const { error } = await supabase
        .from('visitors')
        .update({
          friend: normalizedFriends,
          friend_requests_in: normalizedIncoming,
          friend_requests_out: normalizedOutgoing,
        })
        .eq('email', profile.email);

      if (error) {
        setFriendsStatus('error');
        setFriendsFeedback(friendsErrorLabel);
        return false;
      }

      setProfile((current) => {
        if (!current) return current;
        return { ...current, friends: normalizedFriends };
      });
      setIncomingFriendRequests(normalizedIncoming);
      setOutgoingFriendRequests(normalizedOutgoing);
      setFriendsStatus('success');
      setFriendsFeedback(successMessage ?? '');
      return true;
    },
    [friendsErrorLabel, profile?.email]
  );

  const handleAcceptFriendRequest = useCallback(
    async (email: string) => {
      if (!profile?.email) return;
      const normalizedEmail = normalizeEmail(email);
      if (!normalizedEmail) return;
      const selfEmail = normalizeEmail(profile.email);
      const currentIncoming = normalizeFriendList(incomingFriendRequests);
      if (!currentIncoming.includes(normalizedEmail)) return;

      setFriendsStatus('saving');
      setFriendsFeedback('');
      const supabase = await getSupabaseClient();
      const { data, error } = await supabase
        .from('visitors')
        .select('friend,friend_requests_out')
        .eq('email', normalizedEmail)
        .limit(1);

      if (error || !data?.length) {
        setFriendsStatus('error');
        setFriendsFeedback(friendNotFoundLabel);
        return;
      }

      const targetFriends = normalizeFriendList(data[0]?.friend);
      const targetOutgoing = normalizeFriendList(data[0]?.friend_requests_out);
      const nextTargetFriends = normalizeFriendList([...targetFriends, selfEmail]);
      const nextTargetOutgoing = removeEmailFromList(targetOutgoing, selfEmail);

      const { error: targetUpdateError } = await supabase
        .from('visitors')
        .update({
          friend: nextTargetFriends,
          friend_requests_out: nextTargetOutgoing,
        })
        .eq('email', normalizedEmail);

      if (targetUpdateError) {
        setFriendsStatus('error');
        setFriendsFeedback(friendsErrorLabel);
        return;
      }

      const nextFriends = normalizeFriendList([...friends, normalizedEmail]);
      const nextIncoming = removeEmailFromList(currentIncoming, normalizedEmail);
      const nextOutgoing = removeEmailFromList(outgoingFriendRequests, normalizedEmail);
      await updateCurrentFriendState(
        nextFriends,
        nextIncoming,
        nextOutgoing,
        friendRequestAcceptedLabel
      );
    },
    [
      friendNotFoundLabel,
      friendRequestAcceptedLabel,
      friends,
      friendsErrorLabel,
      incomingFriendRequests,
      outgoingFriendRequests,
      profile?.email,
      updateCurrentFriendState,
    ]
  );

  const handleDeclineFriendRequest = useCallback(
    async (email: string) => {
      if (!profile?.email) return;
      const normalizedEmail = normalizeEmail(email);
      if (!normalizedEmail) return;
      const selfEmail = normalizeEmail(profile.email);
      const currentIncoming = normalizeFriendList(incomingFriendRequests);
      if (!currentIncoming.includes(normalizedEmail)) return;

      setFriendsStatus('saving');
      setFriendsFeedback('');
      const supabase = await getSupabaseClient();
      const { data, error } = await supabase
        .from('visitors')
        .select('friend_requests_out')
        .eq('email', normalizedEmail)
        .limit(1);

      if (error || !data?.length) {
        setFriendsStatus('error');
        setFriendsFeedback(friendNotFoundLabel);
        return;
      }

      const targetOutgoing = normalizeFriendList(data[0]?.friend_requests_out);
      const nextTargetOutgoing = removeEmailFromList(targetOutgoing, selfEmail);
      const { error: targetUpdateError } = await supabase
        .from('visitors')
        .update({ friend_requests_out: nextTargetOutgoing })
        .eq('email', normalizedEmail);

      if (targetUpdateError) {
        setFriendsStatus('error');
        setFriendsFeedback(friendsErrorLabel);
        return;
      }

      const nextIncoming = removeEmailFromList(currentIncoming, normalizedEmail);
      await updateCurrentFriendState(
        friends,
        nextIncoming,
        outgoingFriendRequests,
        friendRequestDeclinedLabel
      );
    },
    [
      friendNotFoundLabel,
      friendRequestDeclinedLabel,
      friends,
      friendsErrorLabel,
      incomingFriendRequests,
      outgoingFriendRequests,
      profile?.email,
      updateCurrentFriendState,
    ]
  );

  const handleCancelFriendRequest = useCallback(
    async (email: string) => {
      if (!profile?.email) return;
      const normalizedEmail = normalizeEmail(email);
      if (!normalizedEmail) return;
      const selfEmail = normalizeEmail(profile.email);
      const currentOutgoing = normalizeFriendList(outgoingFriendRequests);
      if (!currentOutgoing.includes(normalizedEmail)) return;

      setFriendsStatus('saving');
      setFriendsFeedback('');
      const supabase = await getSupabaseClient();
      const { data, error } = await supabase
        .from('visitors')
        .select('friend_requests_in')
        .eq('email', normalizedEmail)
        .limit(1);

      if (error || !data?.length) {
        setFriendsStatus('error');
        setFriendsFeedback(friendNotFoundLabel);
        return;
      }

      const targetIncoming = normalizeFriendList(data[0]?.friend_requests_in);
      const nextTargetIncoming = removeEmailFromList(targetIncoming, selfEmail);
      const { error: targetUpdateError } = await supabase
        .from('visitors')
        .update({ friend_requests_in: nextTargetIncoming })
        .eq('email', normalizedEmail);

      if (targetUpdateError) {
        setFriendsStatus('error');
        setFriendsFeedback(friendsErrorLabel);
        return;
      }

      const nextOutgoing = removeEmailFromList(currentOutgoing, normalizedEmail);
      await updateCurrentFriendState(
        friends,
        incomingFriendRequests,
        nextOutgoing,
        friendRequestCancelledLabel
      );
    },
    [
      friendNotFoundLabel,
      friendRequestCancelledLabel,
      friends,
      friendsErrorLabel,
      incomingFriendRequests,
      outgoingFriendRequests,
      profile?.email,
      updateCurrentFriendState,
    ]
  );

  const handleToggleFriendDetails = useCallback((email: string) => {
    const normalizedEmail = normalizeEmail(email);
    setExpandedFriendEmail((current) => (current === normalizedEmail ? null : normalizedEmail));
  }, []);

  const sendFriendRequest = useCallback(
    async (email: string) => {
      if (!profile?.email) return;
      const normalizedEmail = normalizeEmail(email);
      if (!normalizedEmail) {
        setFriendsStatus('error');
        setFriendsFeedback(friendInvalidEmailLabel);
        return false;
      }
      const selfEmail = normalizeEmail(profile.email);
      if (normalizedEmail === selfEmail) {
        setFriendsStatus('error');
        setFriendsFeedback(friendSelfLabel);
        return false;
      }
      const currentFriends = normalizeFriendList(friends);
      if (currentFriends.includes(normalizedEmail)) {
        setFriendsStatus('error');
        setFriendsFeedback(friendDuplicateLabel);
        return false;
      }
      const currentOutgoing = normalizeFriendList(outgoingFriendRequests);
      if (currentOutgoing.includes(normalizedEmail)) {
        setFriendsStatus('error');
        setFriendsFeedback(friendRequestAlreadySentLabel);
        return false;
      }
      const currentIncoming = normalizeFriendList(incomingFriendRequests);
      if (currentIncoming.includes(normalizedEmail)) {
        await handleAcceptFriendRequest(normalizedEmail);
        return true;
      }

      setFriendsStatus('loading');
      setFriendsFeedback('');
      const supabase = await getSupabaseClient();
      const { data, error } = await supabase
        .from('visitors')
        .select('email,friend_requests_in')
        .ilike('email', normalizedEmail)
        .limit(1);

      if (error || !data?.length || !data[0].email) {
        setFriendsStatus('error');
        setFriendsFeedback(friendNotFoundLabel);
        return false;
      }

      const friendEmail = normalizeEmail(data[0].email || normalizedEmail);
      const targetIncoming = normalizeFriendList(data[0]?.friend_requests_in);
      const nextTargetIncoming = normalizeFriendList([...targetIncoming, selfEmail]);
      const { error: targetUpdateError } = await supabase
        .from('visitors')
        .update({ friend_requests_in: nextTargetIncoming })
        .eq('email', friendEmail);

      if (targetUpdateError) {
        setFriendsStatus('error');
        setFriendsFeedback(friendsErrorLabel);
        return false;
      }

      const nextOutgoing = normalizeFriendList([...currentOutgoing, friendEmail]);
      const updated = await updateCurrentFriendState(
        currentFriends,
        currentIncoming,
        nextOutgoing,
        friendRequestSentLabel
      );
      return updated;
    },
    [
      friendDuplicateLabel,
      friendInvalidEmailLabel,
      friendNotFoundLabel,
      friendRequestAlreadySentLabel,
      friendRequestSentLabel,
      friendSelfLabel,
      friends,
      friendsErrorLabel,
      handleAcceptFriendRequest,
      incomingFriendRequests,
      outgoingFriendRequests,
      profile?.email,
      updateCurrentFriendState,
    ]
  );

  const handleAddFriendByEmail = useCallback(
    async (event?: FormEvent<HTMLFormElement>) => {
      event?.preventDefault();
      if (!profile?.email) return;
      const candidate = normalizeEmail(friendEmailInput);
      if (!candidate) {
        setFriendsStatus('error');
        setFriendsFeedback(friendInvalidEmailLabel);
        return;
      }
      const success = await sendFriendRequest(candidate);
      if (success) {
        setFriendEmailInput('');
      }
    },
    [
      friendEmailInput,
      friendInvalidEmailLabel,
      profile?.email,
      sendFriendRequest,
    ]
  );

  const handleAddFriendByVisitorId = useCallback(
    async (visitorId: number) => {
      if (!profile?.email) return;
      const currentVisitorId = await resolveProfileVisitorId();
      if (currentVisitorId && visitorId === currentVisitorId) {
        setFriendsStatus('error');
        setFriendsFeedback(friendSelfLabel);
        return;
      }
      setFriendsStatus('loading');
      setFriendsFeedback('');
      const supabase = await getSupabaseClient();
      const { data, error } = await supabase
        .from('visitors')
        .select('email')
        .eq('visitor_id', visitorId)
        .limit(1);

      if (error || !data?.length || !data[0].email) {
        setFriendsStatus('error');
        setFriendsFeedback(friendNotFoundLabel);
        return;
      }

      await sendFriendRequest(data[0].email);
    },
    [friendNotFoundLabel, friendSelfLabel, profile?.email, resolveProfileVisitorId, sendFriendRequest]
  );

  const handleRemoveFriend = useCallback(
    async (email: string) => {
      const normalizedEmail = normalizeEmail(email);
      const nextFriends = normalizeFriendList(
        friends.filter((friendEmail) => normalizeEmail(friendEmail) !== normalizedEmail)
      );
      if (nextFriends.length === friends.length) return;
      await saveFriends(nextFriends, friendRemoveSuccessLabel);
    },
    [friendRemoveSuccessLabel, friends, saveFriends]
  );

  useEffect(() => {
    if (!expandedFriendEmail) return;
    const normalized = normalizeEmail(expandedFriendEmail);
    const exists = friends.some((email) => normalizeEmail(email) === normalized);
    if (!exists) {
      setExpandedFriendEmail(null);
    }
  }, [expandedFriendEmail, friends]);

  useEffect(() => {
    if (!isOpen || profileTab !== 'friends') return;
    if (!friends.length) {
      setFriendDetails({});
      setFriendDetailsStatus('idle');
      return;
    }
    let isCancelled = false;

    const loadFriendDetails = async () => {
      setFriendDetailsStatus('loading');
      try {
        const supabase = await getSupabaseClient();
        const friendEmails = Array.from(
          new Set(friends.map((email) => normalizeEmail(email)).filter(Boolean))
        );
        const { data, error } = await supabase
          .from('visitors')
          .select('first_name,last_name,email,gamerType')
          .in('email', friendEmails);

        if (isCancelled) return;
        if (error) {
          console.error('Failed to fetch friend details', error);
          setFriendDetailsStatus('error');
          return;
        }

        const nextDetails: Record<string, FriendProfile> = {};
        data?.forEach((row) => {
          const email = normalizeEmail(String(row.email ?? ''));
          if (!email) return;
          const fullName = `${row.first_name || ''} ${row.last_name || ''}`.trim();
          nextDetails[email] = {
            email,
            fullName: fullName || email,
            gamerType: row.gamerType ?? null,
          };
        });

        friendEmails.forEach((email) => {
          if (!nextDetails[email]) {
            nextDetails[email] = { email, fullName: email, gamerType: null };
          }
        });

        setFriendDetails(nextDetails);
        setFriendDetailsStatus('idle');
      } catch (error) {
        console.error('Failed to load friend details', error);
        if (!isCancelled) {
          setFriendDetailsStatus('error');
        }
      }
    };

    loadFriendDetails();

    return () => {
      isCancelled = true;
    };
  }, [friends, isOpen, profileTab]);

  const handleFriendQrValue = useCallback(
    async (value: string) => {
      const visitorId = parseFriendQrValue(value);
      if (!visitorId) {
        setFriendScanError(friendScanInvalidLabel);
        return;
      }
      setFriendScanError('');
      await handleAddFriendByVisitorId(visitorId);
    },
    [friendScanInvalidLabel, handleAddFriendByVisitorId]
  );

  const stopFriendScan = useCallback(() => {
    friendScanActiveRef.current = false;
    setIsFriendScanActive(false);
    if (friendScanFrameRef.current !== null) {
      cancelAnimationFrame(friendScanFrameRef.current);
      friendScanFrameRef.current = null;
    }
    if (friendScanStreamRef.current) {
      friendScanStreamRef.current.getTracks().forEach((track) => track.stop());
      friendScanStreamRef.current = null;
    }
    if (friendScanVideoRef.current) {
      friendScanVideoRef.current.srcObject = null;
    }
  }, []);

  useEffect(() => {
    if (!isFriendScanActive) return;
    const video = friendScanVideoRef.current;
    const stream = friendScanStreamRef.current;
    if (!video || !stream) return;
    if (video.srcObject !== stream) {
      video.srcObject = stream;
    }
    const playPromise = video.play();
    if (playPromise?.catch) {
      playPromise.catch((error) => {
        console.error('Failed to play friend scan video', error);
      });
    }
  }, [isFriendScanActive]);

  const startFriendScan = useCallback(async () => {
    if (typeof window === 'undefined') return;
    const BarcodeDetectorCtor = (
      window as typeof window & {
        BarcodeDetector?: new (options: { formats: string[] }) => {
          detect: (source: HTMLVideoElement) => Promise<Array<{ rawValue?: string; value?: string }>>;
        };
      }
    ).BarcodeDetector;
    if (!window.isSecureContext) {
      setFriendScanError(friendScanSecureLabel);
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia) {
      setFriendScanError(friendScanUnsupportedLabel);
      return;
    }
    setFriendScanError('');
    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } },
        audio: false,
      });
    } catch (error) {
      console.error('Failed to start friend scan', error);
      stopFriendScan();
      setFriendScanError(friendScanPermissionLabel);
      return;
    }

    friendScanStreamRef.current = stream;
    setIsFriendScanActive(true);
    friendScanActiveRef.current = true;

    if (friendScanVideoRef.current) {
      friendScanVideoRef.current.srcObject = stream;
      const playPromise = friendScanVideoRef.current.play();
      if (playPromise?.catch) {
        playPromise.catch((error) => {
          console.error('Failed to play friend scan video', error);
        });
      }
    }

    let detector:
      | { detect: (source: HTMLVideoElement) => Promise<Array<{ rawValue?: string; value?: string }>> }
      | null = null;
    let jsQrReader: JsQrReader | null = null;
    let scanCanvas: HTMLCanvasElement | null = null;
    let scanContext: CanvasRenderingContext2D | null = null;

    if (BarcodeDetectorCtor) {
      detector = new BarcodeDetectorCtor({ formats: ['qr_code'] });
    } else {
      try {
        const jsqrModule = await import('jsqr');
        jsQrReader = jsqrModule.default;
      } catch (error) {
        console.error('Failed to load QR scanner', error);
        stopFriendScan();
        setFriendScanError(friendScanUnsupportedLabel);
        return;
      }
      scanCanvas = document.createElement('canvas');
      scanContext =
        scanCanvas.getContext('2d', { willReadFrequently: true }) || scanCanvas.getContext('2d');
      if (!scanContext) {
        stopFriendScan();
        setFriendScanError(friendScanUnsupportedLabel);
        return;
      }
    }

    let lastScanTime = 0;
    const maxScanWidth = 640;
    const scan = async (timestamp: number) => {
      if (!friendScanActiveRef.current) return;
      const video = friendScanVideoRef.current;
      if (!video) {
        friendScanFrameRef.current = requestAnimationFrame(scan);
        return;
      }

      if (detector) {
        try {
          const barcodes = await detector.detect(video);
          if (barcodes.length) {
            const rawValue = barcodes[0].rawValue ?? barcodes[0].value ?? '';
            if (rawValue) {
              stopFriendScan();
              await handleFriendQrValue(rawValue);
              return;
            }
          }
        } catch (error) {
          console.error('Failed to scan friend QR', error);
        }
        friendScanFrameRef.current = requestAnimationFrame(scan);
        return;
      }

      if (!jsQrReader || !scanCanvas || !scanContext) {
        friendScanFrameRef.current = requestAnimationFrame(scan);
        return;
      }

      if (timestamp - lastScanTime < 120) {
        friendScanFrameRef.current = requestAnimationFrame(scan);
        return;
      }
      lastScanTime = timestamp;

      const videoWidth = video.videoWidth;
      const videoHeight = video.videoHeight;
      if (!videoWidth || !videoHeight) {
        friendScanFrameRef.current = requestAnimationFrame(scan);
        return;
      }

      const scale = Math.min(1, maxScanWidth / videoWidth);
      const scanWidth = Math.round(videoWidth * scale);
      const scanHeight = Math.round(videoHeight * scale);

      if (scanCanvas.width !== scanWidth || scanCanvas.height !== scanHeight) {
        scanCanvas.width = scanWidth;
        scanCanvas.height = scanHeight;
      }

      scanContext.drawImage(video, 0, 0, scanWidth, scanHeight);
      const imageData = scanContext.getImageData(0, 0, scanWidth, scanHeight);
      const result = jsQrReader(imageData.data, scanWidth, scanHeight);
      if (result?.data) {
        stopFriendScan();
        await handleFriendQrValue(result.data);
        return;
      }
      friendScanFrameRef.current = requestAnimationFrame(scan);
    };

    friendScanFrameRef.current = requestAnimationFrame(scan);
  }, [
    friendScanPermissionLabel,
    friendScanSecureLabel,
    friendScanUnsupportedLabel,
    handleFriendQrValue,
    stopFriendScan,
  ]);

  useEffect(() => {
    if (!isOpen || view !== 'profile' || profileTab !== 'friends') {
      stopFriendScan();
    }
  }, [isOpen, profileTab, stopFriendScan, view]);

  useEffect(() => {
    return () => {
      stopFriendScan();
    };
  }, [stopFriendScan]);

  const handleSignInSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedEmail = signInEmail.trim().toLowerCase();
    if (!trimmedEmail) {
      return;
    }

    setSignInStatus('loading');
    setSignInFeedback('');

    const supabase = await getSupabaseClient();
    const { data, error } = await supabase
      .from('visitors')
      .select('first_name,last_name,email,gamerType,visitor_id,friend,friend_requests_in,friend_requests_out')
      .eq('email', trimmedEmail)
      .limit(1);

    if (error) {
      setSignInStatus('error');
      setSignInFeedback(language === 'ar' ? signInErrorMessage : error.message || signInErrorMessage);
      return;
    }

    const record = data?.[0];
    if (!record) {
      setSignInStatus('error');
      setSignInFeedback(signInNotRegisteredMessage);
      return;
    }

    const gamerType = record.gamerType ?? null;
    const friends = normalizeFriendList(record.friend);
    const incomingRequests = normalizeFriendList(record.friend_requests_in);
    const outgoingRequests = normalizeFriendList(record.friend_requests_out);
    setQrStatus('idle');
    setQrDataUrl(null);
    setQrError('');
    setProfile({
      fullName: `${record.first_name || ''} ${record.last_name || ''}`.trim() || record.email,
      email: record.email,
      gamerType,
      gamerCode: resolveGamerCode(gamerType, null),
      member: null,
      visitorId: normalizeVisitorId(record.visitor_id),
      friends,
    });
    setIncomingFriendRequests(incomingRequests);
    setOutgoingFriendRequests(outgoingRequests);
    setSignInStatus('success');
    setSignInFeedback(signInSuccessMessage);
    handleClose();

    const [memberBadge, gamerResult] = await Promise.all([
      fetchMemberBadge(trimmedEmail),
      fetchGamerType(trimmedEmail),
    ]);

    if (memberBadge) {
      setProfile((current) => {
        if (!current) return current;
        return { ...current, member: memberBadge };
      });
    }

    if (gamerResult.gamerType || gamerResult.gamerCode) {
      setProfile((current) => {
        if (!current) return current;
        const nextGamerType = gamerResult.gamerType ?? current.gamerType;
        const nextGamerCode = gamerResult.gamerCode ?? current.gamerCode;
        return { ...current, gamerType: nextGamerType, gamerCode: nextGamerCode };
      });
    }
  };

  const handleCreateSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const trimmedEmail = createEmail.trim().toLowerCase();
    if (!trimmedEmail) {
      return;
    }

    const firstName = String(formData.get('firstName') || '');
    const lastName = String(formData.get('lastName') || '');
    const ageValue = String(formData.get('age') || '');
    const studyValue = String(formData.get('study') || '');
    const attendedRaw = String(formData.get('attended') || '');
    const genderValue = createGender || String(formData.get('gender') || '');

    setCreateStatus('loading');
    setCreateFeedback('');

    const attendedValue =
      attendedRaw === 'yes' ? true : attendedRaw === 'no' ? false : null;

    const supabase = await getSupabaseClient();
    const { data: insertData, error: insertError } = await supabase
      .from('visitors')
      .insert({
        first_name: firstName.trim(),
        last_name: lastName.trim(),
        email: trimmedEmail,
        gender: genderValue,
        registration_source: 'account_modal',
        age: ageValue || null,
        study: studyValue,
        first_gamingPlus: attendedValue,
        friend: [],
        friend_requests_in: [],
        friend_requests_out: [],
      })
      .select('visitor_id')
      .single();

    let visitorId = normalizeVisitorId(insertData?.visitor_id);

    if (insertError) {
      const isDuplicate = insertError.code === '23505' || /duplicate/i.test(insertError.message);
      if (!isDuplicate) {
        setCreateStatus('error');
        setCreateFeedback(
          language === 'ar' ? createErrorMessage : insertError.message || createErrorMessage
        );
        return;
      }

      const existingVisitorId = await fetchVisitorId(trimmedEmail);
      visitorId = existingVisitorId ?? visitorId;
    }

    setQrStatus('idle');
    setQrDataUrl(null);
    setQrError('');
    setProfile({
      fullName: `${firstName.trim()} ${lastName.trim()}`.trim(),
      email: trimmedEmail,
      gamerType: null,
      gamerCode: null,
      member: null,
      visitorId,
      friends: [],
    });
    setIncomingFriendRequests([]);
    setOutgoingFriendRequests([]);
    handleClose();

    const [memberBadge, gamerResult] = await Promise.all([
      fetchMemberBadge(trimmedEmail),
      fetchGamerType(trimmedEmail),
    ]);

    if (memberBadge) {
      setProfile((current) => {
        if (!current) return current;
        return { ...current, member: memberBadge };
      });
    }

    if (gamerResult.gamerType || gamerResult.gamerCode) {
      setProfile((current) => {
        if (!current) return current;
        const nextGamerType = gamerResult.gamerType ?? current.gamerType;
        const nextGamerCode = gamerResult.gamerCode ?? current.gamerCode;
        return { ...current, gamerType: nextGamerType, gamerCode: nextGamerCode };
      });
    }
  };

  const handleGenerateQr = useCallback(async () => {
    if (!profile?.email) return;
    setQrStatus('loading');
    setQrError('');

    let visitorId = profile.visitorId ?? null;
    if (!visitorId) {
      visitorId = await fetchVisitorId(profile.email);
      if (visitorId) {
        setProfile((current) => {
          if (!current) return current;
          return { ...current, visitorId };
        });
      }
    }

    if (!visitorId) {
      setQrStatus('error');
      setQrError(qrMissingIdLabel);
      return;
    }

    try {
      const { default: QRCode } = await import('qrcode');
      const qrDataUrl = await QRCode.toDataURL(String(visitorId), {
        width: qrRenderSize,
        margin: 1,
        errorCorrectionLevel: 'H',
        color: {
          dark: '#000000',
          light: '#FFFFFF',
        },
      });

      const [qrImage, logoImage] = await Promise.all([
        loadImage(qrDataUrl),
        loadImage('/gaming-plus-kfupm-logo-bg.png'),
      ]);

      const size = qrImage.naturalWidth || qrImage.width || qrRenderSize;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        setQrStatus('error');
        setQrError(qrErrorLabel);
        return;
      }

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, size, size);
      ctx.drawImage(qrImage, 0, 0, size, size);


      const logoSize = Math.round(size * 0.22);
      const clearSize = Math.round(logoSize * 1.37);
      const clearX = Math.round((size - clearSize) / 2);
      const clearY = Math.round((size - clearSize) / 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(clearX, clearY, clearSize, clearSize);
      const logoX = Math.round((size - logoSize) / 2);
      const logoY = Math.round((size - logoSize) / 2);
      ctx.drawImage(logoImage, logoX, logoY, logoSize, logoSize);

      const dataUrl = canvas.toDataURL('image/png');
      setQrDataUrl(dataUrl);
      setQrStatus('ready');
    } catch (error) {
      console.error('Failed to generate QR code', error);
      setQrStatus('error');
      setQrError(qrErrorLabel);
    }
  }, [fetchVisitorId, profile, qrErrorLabel, qrMissingIdLabel, qrRenderSize]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleCheckInEvent = () => {
      if (!profile) {
        handleOpen();
        return;
      }
      setIsOpen(false);
      setIsQuickQrOpen(true);
      if (qrStatus === 'loading' || qrDataUrl) return;
      window.setTimeout(() => {
        handleGenerateQr();
      }, 200);
    };
    window.addEventListener('gamingplus-account-checkin', handleCheckInEvent);
    return () => {
      window.removeEventListener('gamingplus-account-checkin', handleCheckInEvent);
    };
  }, [handleGenerateQr, handleOpen, profile, qrDataUrl, qrStatus]);

  const handleGenerateFriendQr = async () => {
    if (!profile?.email) return;
    setFriendQrStatus('loading');
    setFriendQrError('');

    const visitorId = await resolveProfileVisitorId();
    if (!visitorId) {
      setFriendQrStatus('error');
      setFriendQrError(qrMissingIdLabel);
      return;
    }

    try {
      const { default: QRCode } = await import('qrcode');
      const payload = encodeFriendPayload(visitorId);
      const qrDataUrl = await QRCode.toDataURL(payload, {
        width: friendQrRenderSize,
        margin: 1,
        errorCorrectionLevel: 'M',
        color: {
          dark: '#000000',
          light: '#FFFFFF',
        },
      });
      setFriendQrDataUrl(qrDataUrl);
      setFriendQrStatus('ready');
    } catch (error) {
      console.error('Failed to generate friend QR code', error);
      setFriendQrStatus('error');
      setFriendQrError(friendQrErrorLabel);
    }
  };

  return (
    <div className={`relative ${className}`}>
      <button
        type="button"
        onClick={handleOpen}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-label={buttonLabel}
        className="flex items-center justify-center text-white transition-transform duration-200 hover:scale-105"
      >
        <Image
          src="/icons8-account-48.png"
          alt=""
          width={40}
          height={40}
          className="h-11 w-11"
          aria-hidden="true"
        />
      </button>
      {canUseDOM
        ? createPortal(
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 backdrop-blur-md px-4 py-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <motion.div
                    ref={modalRef}
                    role="dialog"
                    aria-modal="true"
                    aria-label={isProfile ? profileTitle : isSignIn ? signInTitle : createTitle}
                    className="w-full max-w-md max-h-[85vh] overflow-y-auto rounded-3xl border border-white/10 bg-black/90 p-6 sm:p-8 shadow-2xl shadow-primary-pink/20"
                    initial={{ opacity: 0, scale: 0.96, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98, y: 6 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3
                          className={`text-xl font-semibold text-white ${
                            language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                          }`}
                        >
                          {isProfile ? profileTitle : isSignIn ? signInTitle : createTitle}
                        </h3>
                        <p className="mt-1 text-sm text-white/70">
                          {isSignIn ? signInDescription : isProfile ? profileDescription : createDescription}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleClose}
                        className="text-white/70 hover:text-white transition-colors"
                        aria-label={language === 'ar' ? 'إغلاق' : 'Close'}
                      >
                        ✕
                      </button>
                    </div>

                    <form
                      className={`mt-6 space-y-4 ${isSignIn ? '' : 'hidden'}`}
                      onSubmit={handleSignInSubmit}
                      aria-hidden={!isSignIn}
                    >
                        <label className="block text-xs text-white/60">{emailLabel}</label>
                        <div>
                          <input
                            ref={signInEmailRef}
                            type="email"
                            required
                            disabled={signInStatus === 'loading'}
                            value={signInEmail}
                            onChange={(event) => {
                              setSignInEmail(event.target.value);
                              if (signInStatus !== 'idle') {
                                setSignInStatus('idle');
                                setSignInFeedback('');
                              }
                            }}
                            dir="ltr"
                            autoComplete="email"
                            placeholder="name@example.com"
                            className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-primary-pink/60 focus:outline-none focus:ring-2 focus:ring-primary-pink/40"
                          />
                          <AnimatePresence>
                            {signInSuggestions.length ? (
                              <motion.div
                                className="mt-2 flex gap-2 overflow-x-auto whitespace-nowrap pb-2 scrollbar-hide"
                                initial={{ opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -4 }}
                                transition={{ duration: 0.2, ease: 'easeOut' }}
                                style={{ 
                                  scrollbarWidth: 'none',
                                  msOverflowStyle: 'none',
                                  WebkitOverflowScrolling: 'touch'
                                }}
                              >
                                {signInSuggestions.map((option) => {
                                  const domainLabel = option.split('@')[1] || option;
                                  return (
                                    <button
                                      key={option}
                                      type="button"
                                      onMouseDown={(event) => {
                                        event.preventDefault();
                                        setSignInEmail(option);
                                        if (signInStatus !== 'idle') {
                                          setSignInStatus('idle');
                                          setSignInFeedback('');
                                        }
                                      }}
                                      className="shrink-0 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white/80 transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white"
                                    >
                                      {domainLabel}
                                    </button>
                                  );
                                })}
                              </motion.div>
                            ) : null}
                          </AnimatePresence>
                        </div>
                        <button
                          type="submit"
                          disabled={signInStatus === 'loading'}
                          className={`w-full rounded-full px-4 py-3 text-sm font-semibold text-white transition-all duration-300 ${
                            language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                          } ${signInStatus === 'loading' ? 'opacity-70 cursor-not-allowed' : 'hover:shadow-lg hover:shadow-primary-pink/30'}`}
                          style={{
                            background: 'linear-gradient(135deg, #cb01b6 0%, #ec0144 100%)',
                          }}
                        >
                          {signInStatus === 'loading' ? loadingLabel : signInSubmitLabel}
                        </button>
                        <Link
                          href="/event-registration"
                          onClick={handleClose}
                          className={`inline-flex w-full items-center justify-center rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white/80 transition hover:border-white/30 hover:bg-white/10 hover:text-white ${
                            language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                          }`}
                        >
                          {eventRegistrationLabel}
                        </Link>
                      </form>
                    <form
                      className={`mt-6 space-y-4 ${view === 'create' ? '' : 'hidden'}`}
                      onSubmit={handleCreateSubmit}
                      aria-hidden={view !== 'create'}
                      ref={createFormRef}
                    >
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <label className="block text-xs text-white/60">{firstNameLabel}</label>
                            <input
                              ref={createFirstNameRef}
                              type="text"
                              name="firstName"
                              required
                              disabled={createStatus === 'loading'}
                              onChange={() => {
                                if (createStatus !== 'idle') {
                                  setCreateStatus('idle');
                                  setCreateFeedback('');
                                }
                              }}
                              className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-primary-pink/60 focus:outline-none focus:ring-2 focus:ring-primary-pink/40"
                            />
                          </div>
                          <div>
                            <label className="block text-xs text-white/60">{lastNameLabel}</label>
                            <input
                              type="text"
                              name="lastName"
                              required
                              disabled={createStatus === 'loading'}
                              onChange={() => {
                                if (createStatus !== 'idle') {
                                  setCreateStatus('idle');
                                  setCreateFeedback('');
                                }
                              }}
                              className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-primary-pink/60 focus:outline-none focus:ring-2 focus:ring-primary-pink/40"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs text-white/60">{emailLabel}</label>
                          <div className="mt-2">
                            <input
                              type="email"
                              name="email"
                              required
                              disabled={createStatus === 'loading'}
                              value={createEmail}
                              onChange={(event) => {
                                setCreateEmail(event.target.value);
                                if (createStatus !== 'idle') {
                                  setCreateStatus('idle');
                                  setCreateFeedback('');
                                }
                              }}
                              dir="ltr"
                              autoComplete="email"
                              placeholder="name@example.com"
                              className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-primary-pink/60 focus:outline-none focus:ring-2 focus:ring-primary-pink/40"
                            />
                            <AnimatePresence>
                              {createSuggestions.length ? (
                                <motion.div
                                  className="mt-2 flex gap-2 overflow-x-auto whitespace-nowrap pb-2 scrollbar-hide"
                                  initial={{ opacity: 0, y: -4 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  exit={{ opacity: 0, y: -4 }}
                                  transition={{ duration: 0.2, ease: 'easeOut' }}
                                  style={{ 
                                    scrollbarWidth: 'none',
                                    msOverflowStyle: 'none',
                                    WebkitOverflowScrolling: 'touch'
                                  }}
                                >
                                  {createSuggestions.map((option) => {
                                    const domainLabel = option.split('@')[1] || option;
                                    return (
                                      <button
                                        key={option}
                                        type="button"
                                        onMouseDown={(event) => {
                                          event.preventDefault();
                                          setCreateEmail(option);
                                          if (createStatus !== 'idle') {
                                            setCreateStatus('idle');
                                            setCreateFeedback('');
                                          }
                                        }}
                                        className="shrink-0 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white/80 transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white"
                                      >
                                        {domainLabel}
                                      </button>
                                    );
                                  })}
                                </motion.div>
                              ) : null}
                            </AnimatePresence>
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs text-white/60">{genderLabel}</label>
                          <div className="mt-2 grid grid-cols-2 gap-3">
                            {[
                              {
                                value: 'male',
                                label: language === 'ar' ? 'ذكر' : 'Male',
                                icon: <FaMars className="text-lg" aria-hidden="true" />,
                              },
                              {
                                value: 'female',
                                label: language === 'ar' ? 'أنثى' : 'Female',
                                icon: <FaVenus className="text-lg" aria-hidden="true" />,
                              },
                            ].map((option) => {
                              const isSelected = createGender === option.value;
                              return (
                                <label
                                  key={option.value}
                                  className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm transition-all ${
                                    language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                                  } ${
                                    isSelected
                                      ? 'border-primary-pink/60 bg-primary-pink/10 text-white shadow-lg shadow-primary-pink/10'
                                      : 'border-white/10 bg-black/40 text-white/70 hover:border-white/30 hover:text-white'
                                  } ${createStatus === 'loading' ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}
                                >
                                    <input
                                      type="radio"
                                      name="gender"
                                      value={option.value}
                                      required
                                    disabled={createStatus === 'loading'}
                                    checked={isSelected}
                                    onChange={() => {
                                      setCreateGender(option.value);
                                      if (createStatus !== 'idle') {
                                        setCreateStatus('idle');
                                        setCreateFeedback('');
                                      }
                                    }}
                                    className="sr-only"
                                  />
                                  {option.icon}
                                  <span>{option.label}</span>
                                </label>
                              );
                            })}
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs text-white/60">{ageLabel}</label>
                          <select
                            required
                            disabled={createStatus === 'loading'}
                            name="age"
                            onChange={() => {
                              if (createStatus !== 'idle') {
                                setCreateStatus('idle');
                                setCreateFeedback('');
                              }
                            }}
                            className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white focus:border-primary-pink/60 focus:outline-none focus:ring-2 focus:ring-primary-pink/40"
                          >
                            <option value="" disabled>
                              {language === 'ar' ? 'اختر' : 'Select'}
                            </option>
                            {ageOptions.map((option) => (
                              <option key={option.value} value={option.value}>
                                {option.label}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs text-white/60">{studyLabel}</label>
                          <select
                            required
                            disabled={createStatus === 'loading'}
                            name="study"
                            onChange={() => {
                              if (createStatus !== 'idle') {
                                setCreateStatus('idle');
                                setCreateFeedback('');
                              }
                            }}
                            className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white focus:border-primary-pink/60 focus:outline-none focus:ring-2 focus:ring-primary-pink/40"
                          >
                            <option value="" disabled>
                              {language === 'ar' ? 'اختر' : 'Select'}
                            </option>
                            {studyOptions.map((option) => (
                              <option key={option.value} value={option.value}>
                                {option.label}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs text-white/60">{attendedLabel}</label>
                          <select
                            required
                            disabled={createStatus === 'loading'}
                            name="attended"
                            onChange={() => {
                              if (createStatus !== 'idle') {
                                setCreateStatus('idle');
                                setCreateFeedback('');
                              }
                            }}
                            className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white focus:border-primary-pink/60 focus:outline-none focus:ring-2 focus:ring-primary-pink/40"
                          >
                            <option value="" disabled>
                              {language === 'ar' ? 'اختر' : 'Select'}
                            </option>
                            {attendedOptions.map((option) => (
                              <option key={option.value} value={option.value}>
                                {option.label}
                              </option>
                            ))}
                          </select>
                        </div>

                        <button
                          type="submit"
                          disabled={createStatus === 'loading'}
                          className={`w-full rounded-full px-4 py-3 text-sm font-semibold text-white transition-all duration-300 ${
                            language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                          } ${createStatus === 'loading' ? 'opacity-70 cursor-not-allowed' : 'hover:shadow-lg hover:shadow-primary-pink/30'}`}
                          style={{
                            background: 'linear-gradient(135deg, #cb01b6 0%, #ec0144 100%)',
                          }}
                        >
                          {createStatus === 'loading' ? loadingLabel : createSubmitLabel}
                        </button>
                      </form>

                    {isProfile ? (
                      <div className="mt-6 space-y-5">
                        <div className="grid grid-cols-2 gap-2 rounded-full bg-white/5 p-1" dir="ltr">
                          <button
                            type="button"
                            onClick={() => setProfileTab('profile')}
                            aria-pressed={profileTab === 'profile'}
                            className={`rounded-full px-3 py-2 text-xs font-semibold transition-all ${
                              language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                            } ${profileTab === 'profile' ? 'bg-white/15 text-white' : 'text-white/60 hover:text-white'}`}
                          >
                            {profileTabLabel}
                          </button>
                          <button
                            type="button"
                            onClick={() => setProfileTab('friends')}
                            aria-pressed={profileTab === 'friends'}
                            className={`rounded-full px-3 py-2 text-xs font-semibold transition-all ${
                              language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                            } ${profileTab === 'friends' ? 'bg-white/15 text-white' : 'text-white/60 hover:text-white'}`}
                          >
                            {friendsTabLabel}
                          </button>
                        </div>

                        {profileTab === 'profile' ? (
                          <div className="space-y-4">
                          {eventRegistrationStatus === 'missing' ? (
                            <div className="rounded-2xl border border-primary-pink/30 bg-primary-pink/10 p-4 shadow-[0_18px_40px_-30px_rgba(236,1,68,0.45)]">
                              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                <p className="text-sm text-white/85">{eventRegistrationMissingTitle}</p>
                                  <Link
                                    href="/event-registration"
                                    onClick={handleClose}
                                    className={`inline-flex items-center justify-center rounded-full px-4 py-2 text-xs font-semibold text-white transition-all ${
                                      language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                                    } hover:shadow-[0_12px_26px_rgba(236,1,68,0.35)]`}
                                    style={{
                                      background: 'linear-gradient(135deg, #CB01B6 0%, #EC0144 100%)',
                                      border: '1px solid rgba(255,255,255,0.22)',
                                      boxShadow: '0 12px 24px rgba(0,0,0,0.3)',
                                    }}
                                  >
                                    {eventRegistrationMissingCta}
                                  </Link>
                                </div>
                            </div>
                          ) : null}
                          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex-1">
                                <p className="text-xs text-white/60">{fullNameLabel}</p>
                                {isNameEditing ? (
                                  <form className="mt-2 space-y-2" onSubmit={saveNameEdit}>
                                    <input
                                      type="text"
                                      value={nameInput}
                                      onChange={(event) => setNameInput(event.target.value)}
                                      placeholder={fullNameLabel}
                                      className="w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-primary-pink/40"
                                    />
                                    {nameError ? (
                                      <p className="text-xs text-red-300">{nameError}</p>
                                    ) : null}
                                    <div className="flex flex-wrap gap-2">
                                      <button
                                        type="submit"
                                        disabled={nameStatus === 'saving'}
                                        className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition hover:border-white/30"
                                      >
                                        {saveNameLabel}
                                      </button>
                                      <button
                                        type="button"
                                        onClick={cancelNameEdit}
                                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white/70 transition hover:text-white"
                                      >
                                        {cancelNameLabel}
                                      </button>
                                    </div>
                                  </form>
                                ) : (
                                  <p className="mt-1 text-sm text-white">
                                    {profile?.fullName || '--'}
                                  </p>
                                )}
                              </div>
                              <button
                                type="button"
                                onClick={startNameEdit}
                                disabled={!profile?.email || isNameEditing}
                                aria-label={editNameLabel}
                                className="mt-1 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/70 transition hover:border-white/30 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                              >
                                <Image
                                  src="/registration_icons/icons8-edit-100.png"
                                  alt=""
                                  width={20}
                                  height={20}
                                  className="opacity-80"
                                />
                              </button>
                            </div>
                          </div>
                            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                              <p className="text-xs text-white/60">{emailLabel}</p>
                              <p className="mt-1 text-sm text-white">{profile?.email || '--'}</p>
                            </div>
                            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                <p className="text-sm text-white/80">{eventTicketsLabel}</p>
                                <Link
                                  href="/event-registration/tickets"
                                  onClick={handleClose}
                                  className={`inline-flex items-center justify-center rounded-full px-4 py-2 text-xs font-semibold text-white transition-all ${
                                    language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                                  } hover:shadow-[0_12px_26px_rgba(236,1,68,0.35)]`}
                                  style={{
                                    background: 'linear-gradient(135deg, #CB01B6 0%, #EC0144 100%)',
                                    border: '1px solid rgba(255,255,255,0.22)',
                                    boxShadow: '0 12px 24px rgba(0,0,0,0.3)',
                                  }}
                                >
                                  {eventTicketsCta}
                                </Link>
                              </div>
                            </div>
                            {hasMemberBadge ? (
                              <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03)]">
                                <p
                                  className={`text-[11px] text-white/50 ${
                                    language === 'ar' ? '' : 'uppercase tracking-wide'
                                  }`}
                                >
                                  {memberDetailsLabel}
                                </p>
                                <div className="mt-2 flex flex-wrap items-center gap-2" dir={language === 'ar' ? 'rtl' : 'ltr'}>
                                  {memberCommitteeDisplay ? (
                                    <span
                                      className="inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-xs font-semibold"
                                      style={{
                                        color: committeeColor,
                                        borderColor: `${committeeColor}80`,
                                        backgroundImage: `linear-gradient(90deg, ${committeeColor}26, ${committeeColor}0D)`,
                                        boxShadow: `0 0 12px ${committeeColor}33`,
                                      }}
                                    >
                                      <span
                                        className="h-1.5 w-1.5 rounded-full"
                                        style={{
                                          backgroundColor: committeeColor,
                                          boxShadow: `0 0 8px ${committeeColor}99`,
                                        }}
                                      />
                                      {memberCommitteeDisplay}
                                    </span>
                                  ) : null}
                                  {memberRoleDisplay ? (
                                    <span className="text-sm font-medium text-white/85">
                                      {memberCommitteeDisplay ? (
                                        <span className="mx-1 text-white/30">•</span>
                                      ) : null}
                                      {memberRoleDisplay}
                                    </span>
                                  ) : null}
                                </div>
                              </div>
                            ) : null}
                            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                              <p className="text-xs text-white/60">{gamerTypeLabel}</p>
                              <div
                                className="relative mt-2 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#14070f] via-[#0f0b12] to-black/60 p-4 shadow-[0_18px_40px_rgba(236,1,68,0.12)]"
                                dir={language === 'ar' ? 'rtl' : 'ltr'}
                              >
                                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary-pink/50 to-transparent" />
                                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                                  <div>
                                    {hasGamerType ? (
                                      <>
                                        <div className="flex flex-wrap items-center gap-2">
                                          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-semibold text-white/90">
                                            {gamerTypeDisplay ?? '--'}
                                          </span>
                                          <span className="text-xs text-white/50">
                                            {language === 'ar' ? 'نتيجتك محفوظة' : 'Result saved'}
                                          </span>
                                        </div>
                                      </>
                                    ) : (
                                      <>
                                        <p className="text-sm font-semibold text-white">{gamerTypeCtaTitle}</p>
                                        <p className="mt-1 text-xs text-white/60">{gamerTypeCtaSubtitle}</p>
                                      </>
                                    )}
                                  </div>
                                  <Link
                                    href={hasGamerType ? typeDetailsHref : '/gamerTest'}
                                    className={`inline-flex items-center justify-center rounded-full px-4 py-2 text-xs font-semibold text-white transition-all ${
                                      language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                                    } hover:shadow-[0_12px_26px_rgba(236,1,68,0.35)]`}
                                    style={{
                                      background: hasGamerType
                                        ? 'linear-gradient(135deg, rgba(203,1,182,0.22) 0%, rgba(236,1,68,0.35) 100%)'
                                        : 'linear-gradient(135deg, #CB01B6 0%, #EC0144 100%)',
                                      border: '1px solid rgba(255,255,255,0.22)',
                                      boxShadow: '0 12px 24px rgba(0,0,0,0.3)',
                                    }}
                                  >
                                    {hasGamerType ? gamerTypeResultAction : gamerTypeCtaAction}
                                  </Link>
                                </div>
                              </div>
                            </div>
                            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                              <div className="flex items-center justify-between gap-3">
                                <p className="text-xs text-white/60">{pointsTitle}</p>
                                <span className="text-sm font-semibold text-white">
                                  {pointsStatus === 'loading'
                                    ? '...'
                                    : currentPoints ?? '--'}
                                </span>
                              </div>
                              {pointsStatus === 'error' ? (
                                <p className="mt-2 text-xs text-red-300">{pointsError || pointsErrorLabel}</p>
                              ) : null}
                              {pointsTrackingNote ? (
                                <p className="mt-2 text-xs text-white/50">{pointsTrackingNote}</p>
                              ) : null}
                              {pointsStatus === 'loading' ? (
                                <p className="mt-2 text-xs text-white/50">{pointsLoadingLabel}</p>
                              ) : null}
                            </div>
                            {SHOW_QUESTS ? (
                              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                                <div className="flex items-start justify-between gap-3">
                                  <div>
                                    <p className="text-xs text-white/60">{questsTitle}</p>
                                    <p className="mt-1 text-sm text-white/80">{questsIntroLabel}</p>
                                  </div>
                                  <span className="text-[11px] text-white/50">{questProgress.length}</span>
                                </div>
                                {questsStatus === 'error' ? (
                                  <p className="mt-2 text-xs text-red-300">{questsError || questsErrorLabel}</p>
                                ) : null}
                                {questTrackingNote ? (
                                  <p className="mt-2 text-xs text-white/50">{questTrackingNote}</p>
                                ) : null}
                                {questsStatus === 'loading' ? (
                                  <p className="mt-3 text-xs text-white/50">{questsLoadingLabel}</p>
                                ) : questProgress.length ? (
                                  <div className="mt-3 space-y-2" dir={language === 'ar' ? 'rtl' : 'ltr'}>
                                    {questProgress.map((quest) => {
                                      const questTitle = isArabic
                                        ? quest.quest_name_ar || quest.quest_name
                                        : quest.quest_name;
                                      const questDescription = isArabic
                                        ? quest.quest_description_ar || quest.quest_description
                                        : quest.quest_description;
                                      return (
                                        <div
                                          key={quest.quest_id}
                                          className="rounded-xl border border-white/10 bg-black/40 px-3 py-3"
                                        >
                                          <div className="flex items-start justify-between gap-3">
                                            <div className="space-y-1">
                                              <p className="text-sm font-semibold text-white">
                                                {questTitle}
                                              </p>
                                              {questDescription ? (
                                                <p className="text-xs text-white/60">
                                                  {questDescription}
                                                </p>
                                              ) : null}
                                            </div>
                                            <div className="flex shrink-0 flex-col items-end gap-1 text-right">
                                              <span
                                                className={`rounded-full px-2 py-1 text-[10px] font-semibold ${
                                                  quest.isComplete
                                                    ? 'bg-emerald-500/15 text-emerald-200'
                                                    : 'bg-white/10 text-white/70'
                                                }`}
                                              >
                                                {quest.isComplete ? questDoneLabel : questInProgressLabel}
                                              </span>
                                              <span className="text-[11px] text-white/60">
                                                {questPointsLabel}: {quest.quest_points}
                                              </span>
                                            </div>
                                          </div>
                                          <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-white/60">
                                            <span>{questProgressLabel}</span>
                                            <span className="text-white/80">
                                              {quest.doneCount}/{quest.requiredCount}
                                            </span>
                                            {quest.is_special ? (
                                              <span className="rounded-full border border-white/20 bg-white/5 px-2 py-0.5 text-[10px] font-semibold text-white/70">
                                                {questSpecialLabel}
                                              </span>
                                            ) : null}
                                          </div>
                                        </div>
                                      );
                                    })}
                                  </div>
                                ) : (
                                  <p className="mt-3 text-xs text-white/50">{questsEmptyLabel}</p>
                                )}
                              </div>
                            ) : null}
                            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                              <div className="flex flex-wrap items-center justify-between gap-3">
                                <div>
                                  <p className="text-xs text-white/60">{qrLabel}</p>
                                  <p className="mt-1 text-sm text-white/80">{qrHint}</p>
                                </div>
                                <button
                                  type="button"
                                  onClick={handleGenerateQr}
                                  disabled={qrStatus === 'loading'}
                                  className={`inline-flex items-center justify-center rounded-full px-4 py-2 text-xs font-semibold text-white transition-all ${
                                    language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                                  } ${qrStatus === 'loading' ? 'cursor-not-allowed opacity-70' : 'hover:shadow-[0_12px_26px_rgba(236,1,68,0.35)]'}`}
                                  style={{
                                    background: 'linear-gradient(135deg, #CB01B6 0%, #EC0144 100%)',
                                    border: '1px solid rgba(255,255,255,0.22)',
                                    boxShadow: '0 12px 24px rgba(0,0,0,0.3)',
                                  }}
                                >
                                  {qrStatus === 'loading' ? qrLoadingLabel : qrButtonLabel}
                                </button>
                              </div>
                              {qrStatus === 'error' ? (
                                <p className="mt-2 text-xs text-red-300">{qrError || qrErrorLabel}</p>
                              ) : null}
                              {qrDataUrl ? (
                                <div className="mt-4 flex flex-col items-center">
                                  <Image
                                    src={qrDataUrl}
                                    alt={language === 'ar' ? 'رمز QR للزائر' : 'Visitor QR code'}
                                    width={qrRenderSize}
                                    height={qrRenderSize}
                                    unoptimized
                                    className="h-[340px] w-[340px] max-w-full"
                                    style={{ imageRendering: 'pixelated' }}
                                  />
                                  {profile?.visitorId ? (
                                    <p className="mt-3 text-xs uppercase tracking-[0.3em] text-white/70">
                                      {qrIdLabel}: {profile.visitorId}
                                    </p>
                                  ) : null}
                                </div>
                              ) : null}
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-4">
                            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                              <p className="text-xs text-white/60">{friendsIntroLabel}</p>
                              {friendsFeedback ? (
                                <p
                                  className={`mt-2 text-xs ${
                                    friendsStatus === 'error'
                                      ? 'text-red-300'
                                      : friendsStatus === 'success'
                                        ? 'text-emerald-300'
                                        : 'text-white/60'
                                  }`}
                                >
                                  {friendsFeedback}
                                </p>
                              ) : null}
                              {friendsStatus === 'loading' ? (
                                <p className="mt-2 text-xs text-white/50">{friendsLoadingLabel}</p>
                              ) : null}
                            </div>

                            <div className="grid gap-4">
                              <form
                                className="rounded-2xl border border-white/10 bg-white/5 p-4"
                                onSubmit={handleAddFriendByEmail}
                              >
                                <p className="text-xs text-white/60">{friendEmailLabel}</p>
                                <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
                                  <input
                                    type="email"
                                    value={friendEmailInput}
                                    onChange={(event) => setFriendEmailInput(event.target.value)}
                                    placeholder={friendEmailPlaceholder}
                                    disabled={isFriendsBusy}
                                    className="min-w-0 flex-1 rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-primary-pink/40"
                                  />
                                  <button
                                    type="submit"
                                    disabled={isFriendsBusy || !friendEmailInput.trim()}
                                    className={`w-full sm:w-auto rounded-full px-4 py-2 text-xs font-semibold text-white transition-all ${
                                      language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                                    } ${
                                      isFriendsBusy || !friendEmailInput.trim()
                                        ? 'cursor-not-allowed opacity-70'
                                        : 'hover:shadow-[0_12px_26px_rgba(236,1,68,0.35)]'
                                    }`}
                                    style={{
                                      background: 'linear-gradient(135deg, #CB01B6 0%, #EC0144 100%)',
                                      border: '1px solid rgba(255,255,255,0.22)',
                                      boxShadow: '0 12px 24px rgba(0,0,0,0.3)',
                                    }}
                                  >
                                    {friendAddCta}
                                  </button>
                                </div>
                              </form>

                              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                                <div className="flex flex-wrap items-center justify-between gap-3">
                                  <div>
                                    <p className="text-xs text-white/60">{friendScanLabel}</p>
                                    <p className="mt-1 text-sm text-white/80">{friendScanHint}</p>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={isFriendScanActive ? stopFriendScan : startFriendScan}
                                    className={`rounded-full px-4 py-2 text-xs font-semibold text-white transition-all ${
                                      language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                                    } ${
                                      isFriendScanActive
                                        ? 'border border-white/20 bg-white/10'
                                        : 'hover:shadow-[0_12px_26px_rgba(236,1,68,0.35)]'
                                    }`}
                                    style={
                                      isFriendScanActive
                                        ? undefined
                                        : {
                                            background: 'linear-gradient(135deg, #CB01B6 0%, #EC0144 100%)',
                                            border: '1px solid rgba(255,255,255,0.22)',
                                            boxShadow: '0 12px 24px rgba(0,0,0,0.3)',
                                          }
                                    }
                                  >
                                    {isFriendScanActive ? friendScanStopLabel : friendScanStartLabel}
                                  </button>
                                </div>
                                {friendScanError ? (
                                  <p className="mt-2 text-xs text-red-300">{friendScanError}</p>
                                ) : null}
                                {isFriendScanActive ? (
                                  <p className="mt-2 text-xs text-white/50">{friendScanActiveLabel}</p>
                                ) : null}
                              </div>
                            </div>

                            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                              <div className="flex flex-wrap items-center justify-between gap-3">
                                <div>
                                  <p className="text-xs text-white/60">{friendQrLabel}</p>
                                  <p className="mt-1 text-sm text-white/80">{friendQrHint}</p>
                                </div>
                                <button
                                  type="button"
                                  onClick={handleGenerateFriendQr}
                                  disabled={friendQrStatus === 'loading'}
                                  className={`inline-flex items-center justify-center rounded-full px-4 py-2 text-xs font-semibold text-white transition-all ${
                                    language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                                  } ${friendQrStatus === 'loading' ? 'cursor-not-allowed opacity-70' : 'hover:shadow-[0_12px_26px_rgba(236,1,68,0.35)]'}`}
                                  style={{
                                    background: 'linear-gradient(135deg, #CB01B6 0%, #EC0144 100%)',
                                    border: '1px solid rgba(255,255,255,0.22)',
                                    boxShadow: '0 12px 24px rgba(0,0,0,0.3)',
                                  }}
                                >
                                  {friendQrStatus === 'loading' ? friendQrLoadingLabel : friendQrButtonLabel}
                                </button>
                              </div>
                              {friendQrStatus === 'error' ? (
                                <p className="mt-2 text-xs text-red-300">{friendQrError || friendQrErrorLabel}</p>
                              ) : null}
                              {friendQrDataUrl ? (
                                <div className="mt-4 flex flex-col items-center">
                                  <Image
                                    src={friendQrDataUrl}
                                    alt={language === 'ar' ? 'رمز QR للأصدقاء' : 'Friend QR code'}
                                    width={friendQrRenderSize}
                                    height={friendQrRenderSize}
                                    unoptimized
                                    className="h-[260px] w-[260px] max-w-full"
                                    style={{ imageRendering: 'pixelated' }}
                                  />
                                </div>
                              ) : null}
                            </div>

                            <div className="grid gap-4">
                              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                                <p className="text-xs text-white/60">{friendRequestsLabel}</p>
                                {incomingFriendRequests.length ? (
                                  <div className="mt-3 space-y-2">
                                    {incomingFriendRequests.map((requestEmail) => (
                                      <div
                                        key={requestEmail}
                                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/40 px-3 py-2"
                                      >
                                        <span className="text-sm text-white">{requestEmail}</span>
                                        <div className="flex flex-wrap gap-2">
                                          <button
                                            type="button"
                                            onClick={() => handleAcceptFriendRequest(requestEmail)}
                                            disabled={isFriendsBusy}
                                            className={`rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white transition ${
                                              isFriendsBusy ? 'cursor-not-allowed opacity-70' : 'hover:border-white/30'
                                            }`}
                                          >
                                            {friendRequestAcceptLabel}
                                          </button>
                                          <button
                                            type="button"
                                            onClick={() => handleDeclineFriendRequest(requestEmail)}
                                            disabled={isFriendsBusy}
                                            className={`rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-white/70 transition ${
                                              isFriendsBusy ? 'cursor-not-allowed opacity-70' : 'hover:text-white'
                                            }`}
                                          >
                                            {friendRequestDeclineLabel}
                                          </button>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                ) : (
                                  <p className="mt-2 text-xs text-white/50">{friendRequestsEmptyLabel}</p>
                                )}
                              </div>

                              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                                <p className="text-xs text-white/60">{friendRequestsSentLabel}</p>
                                {outgoingFriendRequests.length ? (
                                  <div className="mt-3 space-y-2">
                                    {outgoingFriendRequests.map((requestEmail) => (
                                      <div
                                        key={requestEmail}
                                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/40 px-3 py-2"
                                      >
                                        <span className="text-sm text-white">{requestEmail}</span>
                                        <div className="flex flex-wrap items-center gap-2">
                                          <span className="rounded-full border border-white/10 bg-white/5 px-2 py-1 text-[10px] font-semibold text-white/60">
                                            {friendRequestPendingLabel}
                                          </span>
                                          <button
                                            type="button"
                                            onClick={() => handleCancelFriendRequest(requestEmail)}
                                            disabled={isFriendsBusy}
                                            className={`rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-white/70 transition ${
                                              isFriendsBusy ? 'cursor-not-allowed opacity-70' : 'hover:text-white'
                                            }`}
                                          >
                                            {friendRequestCancelLabel}
                                          </button>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                ) : (
                                  <p className="mt-2 text-xs text-white/50">{friendRequestsSentEmptyLabel}</p>
                                )}
                              </div>
                            </div>

                            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                              <div className="flex flex-wrap items-center justify-between gap-3">
                                <p className="text-xs text-white/60">{friendsListLabel}</p>
                                {friendDetailsStatus === 'loading' ? (
                                  <span className="text-[11px] text-white/50">{friendDetailsLoadingLabel}</span>
                                ) : null}
                              </div>
                              {friendsStatus === 'loading' ? (
                                <p className="mt-2 text-xs text-white/50">{friendsLoadingLabel}</p>
                              ) : null}
                              {friends.length ? (
                                <div className="mt-3 space-y-2">
                                  {friends.map((friendEmail) => {
                                    const normalizedEmail = normalizeEmail(friendEmail);
                                    const details = normalizedEmail ? friendDetails[normalizedEmail] : undefined;
                                    const displayName = details?.fullName || friendEmail;
                                    const shouldShowEmail = displayName.toLowerCase() !== friendEmail.toLowerCase();
                                    const isExpanded = expandedFriendEmail === normalizedEmail;
                                    const friendGamerCode = resolveGamerCode(details?.gamerType ?? null, null);
                                    const friendGamerLabel = friendGamerCode
                                      ? GAMER_TYPE_LABELS[languageKey][friendGamerCode]
                                      : details?.gamerType ?? null;

                                    return (
                                      <div
                                        key={friendEmail}
                                        className="rounded-xl border border-white/10 bg-black/40 px-3 py-3"
                                      >
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                          <div className="min-w-0">
                                            <p className="truncate text-sm font-semibold text-white">{displayName}</p>
                                            {shouldShowEmail ? (
                                              <p className="mt-1 text-xs text-white/50">{friendEmail}</p>
                                            ) : null}
                                          </div>
                                          <div className="flex flex-wrap gap-2">
                                            <button
                                              type="button"
                                              onClick={() => handleToggleFriendDetails(friendEmail)}
                                              className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white transition hover:border-white/30"
                                            >
                                              {friendInfoButtonLabel}
                                            </button>
                                            <button
                                              type="button"
                                              onClick={() => handleRemoveFriend(friendEmail)}
                                              disabled={isFriendsBusy}
                                              className={`rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-white/70 transition ${
                                                isFriendsBusy ? 'cursor-not-allowed opacity-70' : 'hover:text-white'
                                              }`}
                                            >
                                              {friendRemoveLabel}
                                            </button>
                                          </div>
                                        </div>
                                        {isExpanded ? (
                                          <div className="mt-3 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                                            <p className="text-[11px] text-white/50">{gamerTypeLabel}</p>
                                            <p className="mt-1 text-sm text-white">
                                              {friendGamerLabel || friendGamerTypeMissingLabel}
                                            </p>
                                          </div>
                                        ) : null}
                                      </div>
                                    );
                                  })}
                                </div>
                              ) : friendsStatus === 'loading' ? null : (
                                <p className="mt-2 text-xs text-white/50">{friendsEmptyLabel}</p>
                              )}
                            </div>
                          </div>
                        )}

                        <button
                          type="button"
                          onClick={handleSignOut}
                          className={`w-full rounded-full border border-white/10 px-4 py-2 text-xs font-semibold text-white/80 transition-colors hover:border-white/30 hover:text-white ${
                            language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                          }`}
                        >
                          {signOutLabel}
                        </button>
                      </div>
                    ) : (
                      <>
                        {(isSignIn ? signInFeedback : createFeedback) ? (
                          <p
                            className={`mt-4 text-sm ${
                              (isSignIn ? signInStatus : createStatus) === 'error'
                                ? 'text-red-300'
                                : 'text-emerald-300'
                            }`}
                          >
                            {isSignIn ? signInFeedback : createFeedback}
                          </p>
                        ) : null}

                        <p className="mt-4 text-xs text-white/50">
                          {isSignIn ? signInHelperText : createHelperText}
                        </p>
                      </>
                    )}
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>,
            document.body
          )
        : null}
      {canUseDOM
        ? createPortal(
            <AnimatePresence>
              {isQuickQrOpen && (
                <motion.div
                  className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 backdrop-blur-md px-4 py-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <div
                    className="absolute inset-0"
                    onClick={handleQuickQrClose}
                    aria-hidden="true"
                  />
                  <motion.div
                    role="dialog"
                    aria-modal="true"
                    aria-label={language === 'ar' ? 'رمز QR' : 'QR code'}
                    className="w-full max-w-md max-h-[85vh] overflow-y-auto rounded-3xl border border-white/10 bg-black/90 p-6 sm:p-8 shadow-2xl shadow-primary-pink/20"
                    onClick={(event: React.MouseEvent<HTMLDivElement>) => event.stopPropagation()}
                    initial={{ opacity: 0, scale: 0.96, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98, y: 6 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs text-white/60">{qrLabel}</p>
                        <p className="mt-1 text-sm text-white/80">{qrHint}</p>
                      </div>
                      <button
                        type="button"
                        onClick={handleQuickQrClose}
                        className="text-white/70 hover:text-white transition-colors"
                        aria-label={language === 'ar' ? 'إغلاق' : 'Close'}
                      >
                        ✕
                      </button>
                    </div>

                    <div className="mt-4 flex items-center justify-end">
                      <button
                        type="button"
                        onClick={handleGenerateQr}
                        disabled={qrStatus === 'loading'}
                        className={`inline-flex items-center justify-center rounded-full px-4 py-2 text-xs font-semibold text-white transition-all ${
                          language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                        } ${qrStatus === 'loading' ? 'cursor-not-allowed opacity-70' : 'hover:shadow-[0_12px_26px_rgba(236,1,68,0.35)]'}`}
                        style={{
                          background: 'linear-gradient(135deg, #CB01B6 0%, #EC0144 100%)',
                          border: '1px solid rgba(255,255,255,0.22)',
                          boxShadow: '0 12px 24px rgba(0,0,0,0.3)',
                        }}
                      >
                        {qrStatus === 'loading' ? qrLoadingLabel : qrButtonLabel}
                      </button>
                    </div>

                    {qrStatus === 'error' ? (
                      <p className="mt-3 text-xs text-red-300">{qrError || qrErrorLabel}</p>
                    ) : null}
                    {qrDataUrl ? (
                      <div className="mt-4 flex flex-col items-center">
                        <Image
                          src={qrDataUrl}
                          alt={language === 'ar' ? 'رمز QR للزائر' : 'Visitor QR code'}
                          width={qrRenderSize}
                          height={qrRenderSize}
                          unoptimized
                          className="h-[340px] w-[340px] max-w-full"
                          style={{ imageRendering: 'pixelated' }}
                        />
                        {profile?.visitorId ? (
                          <p className="mt-3 text-xs uppercase tracking-[0.3em] text-white/70">
                            {qrIdLabel}: {profile.visitorId}
                          </p>
                        ) : null}
                      </div>
                    ) : null}
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>,
            document.body
          )
        : null}
      {canUseDOM && isFriendScanActive
        ? createPortal(
            <div
              className="fixed inset-0 z-[70] flex flex-col bg-black"
              role="dialog"
              aria-modal="true"
              aria-label={language === 'ar' ? 'مسح رمز صديق' : 'Friend QR scan'}
              onMouseDown={(event) => event.stopPropagation()}
            >
              <video
                ref={friendScanVideoRef}
                className="absolute inset-0 h-full w-full object-cover"
                muted
                playsInline
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/20 to-black/80" aria-hidden="true" />
              <div className="relative z-10 flex items-start justify-between px-4 pt-4">
                <div>
                  <p
                    className={`text-sm font-semibold text-white ${
                      language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                    }`}
                  >
                    {friendScanFullscreenLabel}
                  </p>
                  <p className="mt-1 text-xs text-white/70">{friendScanHint}</p>
                </div>
                <button
                  type="button"
                  onClick={stopFriendScan}
                  className={`rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur ${
                    language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                  }`}
                >
                  {friendScanStopLabel}
                </button>
              </div>
              <div className="relative z-10 mt-auto px-4 pb-6 text-center text-xs text-white/70">
                {friendScanActiveLabel}
              </div>
            </div>,
            document.body
          )
        : null}
    </div>
  );
};

// Modern mobile navigation menu with NEW colors and Arabic font support
const MobileMenu = ({ 
  isOpen, 
  links, 
  activeSection,
  onClose,
  pathname,
  onRegisterClick,
}: { 
  isOpen: boolean, 
  links: { title: string, href: string, id: string }[],
  activeSection: string,
  onClose: () => void,
  pathname: string,
  onRegisterClick?: () => void,
}) => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  
  const closeOnLinkClick = (href: string) => {
    onClose();
    
    if (href.startsWith('#') && typeof window !== 'undefined') {
      setTimeout(() => {
        const element = document.getElementById(href.substring(1));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 300);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed top-0 left-0 right-0 bottom-0 w-full h-screen z-50 bg-black bg-opacity-95"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="absolute inset-0 bg-dark-bg opacity-98 z-0"></div>
          
          {/* Decorative backgrounds with NEW colors */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
            <div className="absolute top-[-10%] right-[-10%] w-96 h-96 rounded-full bg-primary-pink/5 blur-[120px]" />
            <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-accent-cyan/5 blur-[150px]" />
            <div className="absolute top-[40%] left-[60%] w-80 h-80 rounded-full bg-secondary-purple/5 blur-[130px]" />
          </div>
          
          {/* Close button */}
          <motion.button
            className="fixed top-6 right-6 text-white p-3 rounded-full bg-gray-700/70 border border-white/15 shadow-lg hover:bg-primary-pink/30 transition-all duration-300 z-50"
            onClick={onClose}
            whileTap={{ scale: 0.9 }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </motion.button>
          
          {/* Logo at the top */}
          <motion.div
            className="fixed top-6 left-6 z-20" 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex items-center gap-3" dir="ltr">
              <Image
                src="/gaming-plus-kfupm-logo.png"
                alt="Gaming Plus KFUPM Logo"
                width={160}
                height={40}
                className="h-10 w-auto"
              />
              <span className="h-8 w-px bg-white/20" aria-hidden="true" />
              <Image
                src="/DSA.png"
                alt="DSA Logo"
                width={140}
                height={40}
                className="h-9 w-auto"
              />
            </div>
          </motion.div>
          
          {/* Menu content with Arabic font support */}
          <div className="w-full h-full flex flex-col pt-24 pb-20 px-4 sm:px-8 relative z-10 overflow-y-auto overscroll-contain">
            <motion.h3
              className={`text-base uppercase tracking-wider text-white mb-4 mx-1 text-center font-bold ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              {t('nav.mainNavigation')}
            </motion.h3>

            <motion.div 
              className="w-full max-w-md mx-auto flex flex-col gap-4 mt-4"
              initial="closed"
              animate="open"
              variants={{
                open: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } },
                closed: {}
              }}
            >
              {links.map((link, index) => {
                const isActive = activeSection === link.id;
                const resolvedHref = resolveNavLink(link.href, pathname);
                return (
                  <motion.div
                    key={index}
                    variants={{
                      open: { opacity: 1, y: 0 },
                      closed: { opacity: 0, y: 20 }
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 40 }}
                    className="relative"
                  >
                    <motion.a 
                      href={resolvedHref}
                      onClick={() => closeOnLinkClick(resolvedHref)}
                      className={`group relative block overflow-hidden rounded-2xl border px-5 py-4 text-lg transition-all duration-300 backdrop-blur ${
                        language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                      } ${
                        isActive 
                          ? 'border-primary-pink/50 bg-gradient-to-r from-[#2b0b1b]/85 via-[#1b0e1a]/90 to-[#121019]/95 text-white shadow-lg shadow-primary-pink/20' 
                          : 'border-white/15 bg-gradient-to-r from-[#15131a]/85 via-[#12141c]/90 to-[#0f1116]/95 text-white hover:border-white/25'
                      }`}
                      whileHover={{ x: 5, transition: { type: "spring", stiffness: 400 } }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span
                        className={`absolute inset-0 rounded-2xl transition-opacity duration-300 ${
                          isActive
                            ? 'opacity-100'
                            : 'opacity-0 group-hover:opacity-100'
                        }`}
                        style={{
                          background:
                            'radial-gradient(circle at 20% 0%, rgba(255,255,255,0.12), transparent 60%), radial-gradient(circle at 90% 30%, rgba(236,1,68,0.18), transparent 55%)',
                        }}
                        aria-hidden="true"
                      />

                      <div className="relative z-10 flex items-center justify-between gap-4">
                        <span className="truncate">{link.title}</span>

                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 ${
                            isActive
                              ? 'border-primary-pink/50 bg-primary-pink/15 text-white shadow-[0_0_18px_rgba(236,1,68,0.35)]'
                              : 'border-white/15 bg-black/20 text-white/60 group-hover:border-white/30 group-hover:text-white'
                          }`}
                        >
                          <motion.svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            animate={{ x: isActive ? 3 : 0 }}
                            transition={{ type: "spring", stiffness: 300 }}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </motion.svg>
                        </span>
                      </div>
                      
                      {isActive && (
                        <motion.div
                          layoutId="mobileActiveIndicator" 
                          className="absolute right-0 top-0 h-full w-2 bg-gradient-to-r from-[#cb01b6] to-[#ec0144] rounded-l-full"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.3 }}
                          style={{ boxShadow: "0 0 15px rgba(236, 1, 68, 0.8)" }}
                        />
                      )}
                    </motion.a>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Register Button for Mobile */}
            <motion.div
              className="w-full max-w-md mx-auto mt-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onRegisterClick?.();
                  }}
                  className={`w-full inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold text-white transition-all ${
                    language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                  } shadow-[0_12px_26px_rgba(236,1,68,0.35)]`}
                  style={{
                    background: 'linear-gradient(135deg, #CB01B6 0%, #EC0144 100%)',
                    border: '1px solid rgba(255,255,255,0.22)',
                    boxShadow: '0 12px 24px rgba(0,0,0,0.3)',
                  }}
                >
                  {language === 'ar' ? 'سجل الآن' : 'Register now'}
                </button>
              </motion.div>
            </motion.div>

            {/* Mobile Language Switcher */}
            <motion.div
              className="w-full max-w-md mx-auto mt-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <LanguageSwitcher mobile={true} />
            </motion.div>
            
            {/* Contact info with Arabic font support */}
            <motion.h3
              className={`text-sm uppercase tracking-wider text-gray-300 mt-4 mb-2 mx-1 text-center font-bold ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              {t('footer.contactUs')}
            </motion.h3>
              
            <motion.div
              className="flex justify-center gap-3 mt-8 pt-4 flex-wrap"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >            <a href="https://x.com/KFUPMGaming" className="p-2.5 rounded-full bg-gray-800/30 backdrop-blur-sm border border-white/10 hover:bg-paradise/20 transition-all duration-300" aria-label="Twitter" target="_blank" rel="noopener noreferrer">
                <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor" className="text-gray-400" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
            </a>
            <a href="https://www.instagram.com/kfupmgaming/" className="p-2.5 rounded-full bg-gray-800/30 backdrop-blur-sm border border-white/10 hover:bg-paradise/20 transition-all duration-300" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor" className="text-gray-400" aria-hidden="true">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
            </a>
            <a href="https://www.tiktok.com/@kfupmgaming" className="p-2.5 rounded-full bg-gray-800/30 backdrop-blur-sm border border-white/10 hover:bg-paradise/20 transition-all duration-300" aria-label="TikTok" target="_blank" rel="noopener noreferrer">
                <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor" className="text-gray-400" aria-hidden="true">
                    <path d="M12.525.005h3.007a6.46 6.46 0 0 0 1.527 3.398 6.473 6.473 0 0 0 3.101 1.952v3.2a9.7 9.7 0 0 1-3.9-.958v6.364a6.005 6.005 0 1 1-5.874-5.998v3.227a2.767 2.767 0 1 0 2.747 2.747V.005Z"/>
                </svg>
            </a>
            <a href="https://www.linkedin.com/company/kfupmgaming" className="p-2.5 rounded-full bg-gray-800/30 backdrop-blur-sm border border-white/10 hover:bg-paradise/20 transition-all duration-300" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
                <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor" className="text-gray-400" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                </svg>
            </a>
            <a href="mailto:info@gamingplus.gg" className="p-2.5 rounded-full bg-gray-800/30 backdrop-blur-sm border border-white/10 hover:bg-paradise/20 transition-all duration-300" aria-label="Email">
                <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400" aria-hidden="true">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
            </a>
            </motion.div>
              {/* Copyright with Arabic font support */}
            <motion.div 
              className={`text-center text-xs text-gray-500 mt-4 ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              {t('footer.copyright')}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

import { useNavigation } from '../hooks/useNavigation';

// Helper function to resolve navigation links based on current page
const resolveNavLink = (href: string, pathname: string): string => {
  // If it's an anchor link and we're not on the landing page, prepend landing page path
  if (href.startsWith('#')) {
    const isLandingPage = pathname === '/' || pathname === '' || pathname === '/LandPage';
    return isLandingPage ? href : `/LandPage${href}`;
  }
  return href;
};

// Main Header component with NEW colors and Arabic font support
export default function Header({ onRegisterClick }: { onRegisterClick?: () => void }) {
  const { navLinks, activeSection, isMenuOpen, toggleMenu } = useNavigation();
  const { language } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();
  const [showRegistrationModal, setShowRegistrationModal] = useState(false);
  const handleCheckInClick = useCallback(() => {
    if (typeof window === 'undefined') return;
    window.dispatchEvent(new Event('gamingplus-account-checkin'));
  }, []);
  
  return (
    <>
      {/* Desktop Header */}
      <header className="hidden lg:block fixed w-full top-0 z-50 bg-dark-bg/90 backdrop-blur-md shadow-md shadow-primary-pink/10">
        <div className="container mx-auto px-4 py-2 flex items-center justify-between relative">
          <Logo />
          
          {/* Desktop Navigation with Arabic font support */}
          <nav className="absolute left-1/2 -translate-x-1/2 inset-y-0 flex items-center gap-2 xl:gap-3">
            {navLinks.map((link, index) => {
              const isActive = activeSection === link.id;
              const resolvedHref = resolveNavLink(link.href, pathname);
              return (
                <Link 
                  key={index}
                  href={resolvedHref}
                  className={`text-xs relative px-2 py-1 rounded-md transition-all duration-300 ${
                    language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                  } ${
                    isActive 
                      ? 'text-white bg-primary-pink/20' 
                      : 'text-white hover:text-primary-pink hover:bg-gray-800/50'
                  }`}
                >
                  <span className="relative z-10">{link.title}</span>
                  
                  {isActive && (
                    <motion.span 
                      layoutId="activeNavIndicator"
                      className="absolute bottom-[-3px] left-0 w-full h-[2px] bg-gradient-to-r from-[#cb01b6] to-[#ec0144] rounded-full"
                      style={{
                        boxShadow: '0 0 8px rgba(236, 1, 68, 0.7)'
                      }}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  
                  {isActive && (
                    <motion.span
                      className="absolute inset-0 rounded-md bg-primary-pink/10"
                      initial={{ opacity: 0 }}
                      animate={{ 
                        opacity: 0.5
                      }}
                      transition={{
                        repeat: Infinity,
                        repeatType: "mirror",
                        duration: 1,
                        ease: "easeInOut"
                      }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 xl:gap-3">
            <motion.button
              type="button"
              onClick={handleCheckInClick}
              className={`flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-primary-pink/15 text-white/80 transition-all duration-300 hover:border-primary-pink/40 hover:bg-primary-pink/25 hover:text-white ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}
              aria-label={language === 'ar' ? 'عرض رمز QR' : 'Show QR code'}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Image
                src="/icons8-qr-100.png"
                alt=""
                width={20}
                height={20}
                className="h-5 w-5"
                aria-hidden="true"
              />
            </motion.button>
            <AccountMenu />
            {/* Register Button */}
            <motion.div
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              <button
                type="button"
                onClick={() => (onRegisterClick ? onRegisterClick() : setShowRegistrationModal(true))}
                className={`px-4 py-3 rounded-full text-sm font-semibold text-white shadow-lg shadow-primary-pink/30 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-pink/60 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent ${
                  language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                }`}
                style={{
                  background: 'linear-gradient(135deg, #cb01b6 0%, #ec0144 100%)'
                }}
              >
                {language === 'ar' ? 'تسجيل' : 'Register'}
              </button>
            </motion.div>
            <LanguageSwitcher />
          </div>
        </div>
      </header>

      {/* Mobile Header */}
      <header className="lg:hidden fixed w-full top-0 z-50 bg-dark-bg/90 backdrop-blur-md shadow-md shadow-primary-pink/10">
        <div className="container mx-auto px-4 py-2 flex items-center justify-between gap-3">
          <Logo />
          <div className="flex items-center gap-2">
            <motion.button
              type="button"
              onClick={handleCheckInClick}
              className={`flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-primary-pink/15 text-white/80 transition-all duration-300 hover:border-primary-pink/40 hover:bg-primary-pink/25 hover:text-white ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}
              aria-label={language === 'ar' ? 'عرض رمز QR' : 'Show QR code'}
              whileTap={{ scale: 0.95 }}
            >
              <Image
                src="/icons8-qr-100.png"
                alt=""
                width={20}
                height={20}
                className="h-5 w-5"
                aria-hidden="true"
              />
            </motion.button>
            <AccountMenu />
            <div className="hidden sm:flex">
              <LanguageSwitcher />
            </div>
            <motion.button 
              className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-900/80 text-white border border-white/20 backdrop-blur-sm shadow-lg hover:bg-primary-pink/20 hover:border-primary-pink/30 hover:text-white transition-all duration-300 relative overflow-hidden group"
              onClick={() => toggleMenu()}
              aria-label="Toggle Menu"
              aria-expanded={isMenuOpen}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <span className="absolute inset-0 bg-gradient-to-tr from-primary-pink/0 via-primary-pink/0 to-primary-pink/0 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
              
              <motion.div
                initial={{ rotate: 0 }}
                whileHover={{ rotate: 180 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
              >
                <FaBars size={18} />
              </motion.div>
            </motion.button>
          </div>
        </div>
        <div className="h-px w-full bg-gradient-to-r from-transparent via-primary-pink/40 to-transparent" />
      </header>

      <MobileMenu 
        isOpen={isMenuOpen} 
        links={navLinks} 
        activeSection={activeSection} 
        onClose={() => toggleMenu(false)}
        pathname={pathname}
        onRegisterClick={onRegisterClick ?? (() => setShowRegistrationModal(true))}
      />

      {showRegistrationModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md overflow-y-auto">
          <div className="absolute inset-0" onClick={() => setShowRegistrationModal(false)} />

          <div className="relative z-10 w-full max-w-5xl my-auto overflow-y-auto max-h-[90vh] rounded-[28px] border border-white/12 bg-gradient-to-br from-[#13060c]/98 via-[#0c0509]/98 to-black/98 p-6 sm:p-10 shadow-[0_38px_110px_-48px_rgba(236,1,68,0.65)]">
            <div className="absolute inset-0 opacity-70" aria-hidden style={{
              background:
                'radial-gradient(circle at 20% 18%, rgba(236,1,68,0.18), transparent 40%), radial-gradient(circle at 82% 10%, rgba(203,1,182,0.16), transparent 38%), radial-gradient(circle at 50% 88%, rgba(236,1,68,0.12), transparent 36%)'
            }} />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" aria-hidden />

            <button
              onClick={() => setShowRegistrationModal(false)}
              className="absolute top-4 right-4 rounded-full p-2 text-white/70 transition hover:bg-white/10 hover:text-white"
              aria-label="Close modal"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M6 18L18 6" />
              </svg>
            </button>

            <div className="relative text-center space-y-3 mb-10">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white">{language === 'ar' ? 'اختر وجهتك التالية' : 'Choose your next step'}</h2>
              <p className="text-sm sm:text-base text-white/70">{language === 'ar' ? 'اختر المسار الذي يناسبك للمتابعة' : 'Pick the experience you want to join.'}</p>
            </div>

            <RegistrationOptions language={language} router={router as any} closeModal={() => setShowRegistrationModal(false)} />
          </div>
        </div>
      )}
    </>
  );
}
