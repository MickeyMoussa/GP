'use client';

import { FormEvent, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import MinimalNavBar from '../../components/MinimalNavBar';
import BackgroundParticlesClient from '../../components/BackgroundParticlesClient';
import { useTranslation } from '../../hooks/useLanguage';
import { useRouter } from 'next/navigation';
import { supabase } from '@/app/lib/supabase-browser';

type LanguageKey = 'ar' | 'en';

type AnswerMap = Record<string, string>;

interface FormState {
  playerName: string;
  phone: string;
  educationLevel: string;
  attendedFirstEdition: string;
  answers: AnswerMap;
  termsAccepted: boolean;
}

interface SubmissionStatus {
  type: 'success' | 'error';
  message: string;
}

interface QuestionOption {
  label: Record<LanguageKey, string>;
  value: string;
  points: number;
}

interface Question {
  id: string;
  text: Record<LanguageKey, string>;
  options: QuestionOption[];
}

const initialState: FormState = {
  playerName: '',
  phone: '',
  educationLevel: '',
  attendedFirstEdition: '',
  answers: {},
  termsAccepted: false,
};

const educationLevels = [
  { value: 'primary', label: { ar: 'ابتدائي', en: 'Primary' } },
  { value: 'middle', label: { ar: 'متوسط', en: 'Middle' } },
  { value: 'high', label: { ar: 'ثانوي', en: 'High School' } },
  { value: 'graduate', label: { ar: 'خريج', en: 'Graduate' } },
];

const questions: Question[] = [
  {
    id: 'q1',
    text: { ar: 'عدد اللاعبين في لعبة Call of Duty؟', en: 'How many players are in a Call of Duty match?' },
    options: [
      { label: { ar: '2', en: '2' }, value: '2', points: 0 },
      { label: { ar: '3', en: '3' }, value: '3', points: 0 },
      { label: { ar: '6', en: '6' }, value: '6', points: 2 },
      { label: { ar: '5', en: '5' }, value: '5', points: 1 },
    ],
  },
  {
    id: 'q2',
    text: { ar: 'وش معنى كلمة "GG" في لغة اللاعبين؟', en: 'What does "GG" mean in gamer language?' },
    options: [
      { label: { ar: 'Great Goal', en: 'Great Goal' }, value: 'great-goal', points: 1 },
      { label: { ar: 'Good Game', en: 'Good Game' }, value: 'good-game', points: 2 },
      { label: { ar: 'Game Over', en: 'Game Over' }, value: 'game-over', points: 0 },
      { label: { ar: 'Go Gamer', en: 'Go Gamer' }, value: 'go-gamer', points: 0 },
    ],
  },
  {
    id: 'q3',
    text: { ar: 'أي نوع تندرج Fortnite تحت؟', en: 'What genre does Fortnite fall under?' },
    options: [
      { label: { ar: 'Strategy', en: 'Strategy' }, value: 'strategy', points: 1 },
      { label: { ar: 'Battle Royale', en: 'Battle Royale' }, value: 'battle-royale', points: 2 },
      { label: { ar: 'Horror', en: 'Horror' }, value: 'horror', points: 0 },
      { label: { ar: 'Racing', en: 'Racing' }, value: 'racing', points: 0 },
    ],
  },
  {
    id: 'q4',
    text: { ar: 'وش يعني اختصار "HP" في الألعاب؟', en: 'What does "HP" stand for in games?' },
    options: [
      { label: { ar: 'Horse Power', en: 'Horse Power' }, value: 'horse-power', points: 0 },
      { label: { ar: 'Health Points', en: 'Health Points' }, value: 'health-points', points: 2 },
      { label: { ar: 'High Power', en: 'High Power' }, value: 'high-power', points: 1 },
      { label: { ar: 'Hit Position', en: 'Hit Position' }, value: 'hit-position', points: 0 },
    ],
  },
  {
    id: 'q5',
    text: { ar: 'وش اسم العملة المستخدمة داخل لعبة Fortnite؟', en: 'What is the in-game currency used in Fortnite called?' },
    options: [
      { label: { ar: 'Coins', en: 'Coins' }, value: 'coins', points: 1 },
      { label: { ar: 'Gems', en: 'Gems' }, value: 'gems', points: 0 },
      { label: { ar: 'Gold', en: 'Gold' }, value: 'gold', points: 0 },
      { label: { ar: 'V-Bucks', en: 'V-Bucks' }, value: 'v-bucks', points: 2 },
    ],
  },
  {
    id: 'q6',
    text: { ar: 'وش يعني مصطلح ”Clutch“ في الألعاب التنافسية؟', en: 'What does the term “Clutch” mean in competitive games?' },
    options: [
      { label: { ar: 'لاعب يفوز بالجولة رغم أن فريقه ميت', en: 'Player wins the round even though the team is dead' }, value: 'win-while-team-dead', points: 2 },
      { label: { ar: 'لاعب يغش بزيادة الدم', en: 'Player cheats by boosting health' }, value: 'cheats-health', points: 1 },
      { label: { ar: 'لاعب يجري أسرع من الركض المعتاد', en: 'Player runs faster than normal' }, value: 'runs-fast', points: 0 },
      { label: { ar: 'لاعب يخرج من المباراة', en: 'Player leaves the match' }, value: 'leave-match', points: 0 },
    ],
  },
  {
    id: 'q7',
    text: { ar: 'وش اسم الجهاز اللي أطلقته سوني عام 1994؟', en: 'What was the device Sony released in 1994 called?' },
    options: [
      { label: { ar: 'PlayStation', en: 'PlayStation' }, value: 'ps1', points: 2 },
      { label: { ar: 'PlayStation 2', en: 'PlayStation 2' }, value: 'ps2', points: 1 },
      { label: { ar: 'PSP', en: 'PSP' }, value: 'psp', points: 0 },
      { label: { ar: 'Dreamcast', en: 'Dreamcast' }, value: 'dreamcast', points: 0 },
    ],
  },
  {
    id: 'q8',
    text: { ar: 'وش الفريق اللي فاز ببطولة الأندية في كأس العالم للألعاب الإلكترونية بالرياض؟', en: 'Which team won the Club Championship at the Esports World Cup in Riyadh?' },
    options: [
      { label: { ar: 'Team Falcons', en: 'Team Falcons' }, value: 'team-falcons', points: 2 },
      { label: { ar: 'Power Esports', en: 'Power Esports' }, value: 'power-esports', points: 1 },
      { label: { ar: 'FaZe Clan', en: 'FaZe Clan' }, value: 'faze-clan', points: 0 },
      { label: { ar: 'Natus Vincere', en: 'Natus Vincere' }, value: 'navi', points: 0 },
    ],
  },
  {
    id: 'q9',
    text: { ar: 'في أي منطقة كانت أحداث Assassin’s Creed: Origins؟', en: 'In which region did Assassin’s Creed: Origins take place?' },
    options: [
      { label: { ar: 'مصر', en: 'Egypt' }, value: 'egypt', points: 2 },
      { label: { ar: 'لندن', en: 'London' }, value: 'london', points: 2 },
      { label: { ar: 'فرنسا', en: 'France' }, value: 'france', points: 0 },
      { label: { ar: 'أمريكا', en: 'USA' }, value: 'usa', points: 0 },
    ],
  },
  {
    id: 'q10',
    text: { ar: 'كم قيمة الصفقة التي استحوذت فيها السعودية على شركة EA Sports؟', en: 'What was the deal value when Saudi Arabia acquired EA Sports?' },
    options: [
      { label: { ar: '2.98 مليار دولار', en: '$2.98B' }, value: '2-98b', points: 0 },
      { label: { ar: '4.9 مليار دولار', en: '$4.9B' }, value: '4-9b', points: 0 },
      { label: { ar: '55 مليار دولار', en: '$55B' }, value: '55b', points: 1 },
      { label: { ar: '5.5 مليون دولار', en: '$5.5M' }, value: '5-5m', points: 2 },
    ],
  },
  {
    id: 'q11',
    text: { ar: 'أي شركة طورت The Legend of Zelda؟', en: 'Which company developed The Legend of Zelda?' },
    options: [
      { label: { ar: 'Sony', en: 'Sony' }, value: 'sony', points: 1 },
      { label: { ar: 'Microsoft', en: 'Microsoft' }, value: 'microsoft', points: 0 },
      { label: { ar: 'Nintendo', en: 'Nintendo' }, value: 'nintendo', points: 2 },
      { label: { ar: 'EA Sports', en: 'EA Sports' }, value: 'ea-sports', points: 0 },
    ],
  },
  {
    id: 'q12',
    text: { ar: 'في ألعاب الفيديو، وش يعني مصطلح AFK؟', en: 'In video games, what does AFK stand for?' },
    options: [
      { label: { ar: 'Away From Keyboard', en: 'Away From Keyboard' }, value: 'away-from-keyboard', points: 2 },
      { label: { ar: 'Attack For Ko', en: 'Attack For Ko' }, value: 'attack-for-ko', points: 1 },
      { label: { ar: 'Auto Fast Kill', en: 'Auto Fast Kill' }, value: 'auto-fast-kill', points: 0 },
      { label: { ar: 'After Final Kick', en: 'After Final Kick' }, value: 'after-final-kick', points: 0 },
    ],
  },
];

export default function MarketingQuestionsPage() {
  const { language } = useTranslation();
  const router = useRouter();
  const [formData, setFormData] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<SubmissionStatus | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const languageKey = language as LanguageKey;

  const labels = useMemo(() => {
    return {
      heading: {
        ar: 'اختبر مستواك في القيمنق',
        en: 'Test Your Gaming Knowledge',
      },
      subheading: {
        ar: 'أجب عن الأسئلة التالية واكتشف مستواك.',
        en: 'Answer the questions and see your level.',
      },
      playerName: { ar: 'الاسم', en: 'Name' },
      phone: { ar: 'رقم الجوال', en: 'Phone number' },
      educationLevel: { ar: 'المرحلة الدراسية', en: 'Education stage' },
      attendedFirstEdition: { ar: 'حضرت النسخة الأولى من Gaming+ ؟', en: 'Did you attend the first Gaming+ edition?' },
      yes: { ar: 'نعم', en: 'Yes' },
      no: { ar: 'لا', en: 'No' },
      required: { ar: 'هذا الحقل مطلوب', en: 'This field is required' },
      terms: {
        ar: 'أوافق على الشروط والأحكام وسياسة الخصوصية.',
        en: 'I agree to the terms & privacy policy.',
      },
      termsValidation: {
        ar: 'يجب الموافقة على الشروط والأحكام.',
        en: 'You must accept the terms and conditions.',
      },
      register: { ar: 'إرسال الإجابات', en: 'Submit answers' },
      scoreLabel: {
        ar: 'نتيجتك',
        en: 'Your score',
      },
      scoreNote: {
        ar: 'النتيجة محسوبة على إجاباتك الصحيحة.',
        en: 'Score is based on correct answers.',
      },
      success: {
        ar: 'تم إرسال إجاباتك بنجاح!',
        en: 'Answers submitted successfully!',
      },
      failure: {
        ar: 'حدث خطأ أثناء إرسال الإجابات. حاول مرة أخرى.',
        en: 'Something went wrong while submitting. Please try again.',
      },
    };
  }, []);

  const isRTL = language === 'ar';

  const fontFamily = isRTL ? 'font-mokhtar' : 'font-sinter';
  const formDirection = isRTL ? 'rtl' : 'ltr';
  const textAlign = isRTL ? 'text-right' : 'text-left';

  const totalPossiblePoints = useMemo(
    () =>
      questions.reduce((sum, question) => {
        const maxPoints = Math.max(...question.options.map((opt) => opt.points));
        return sum + maxPoints;
      }, 0),
    []
  );

  const clearError = (key: string) => {
    setErrors((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const handleChange = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    clearError(key as string);
    setStatus(null);
  };

  const handleAnswerChange = (questionId: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      answers: { ...prev.answers, [questionId]: value },
    }));
    clearError(questionId);
    setStatus(null);
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    const requiredInfoFields: Array<keyof FormState> = ['playerName', 'phone', 'educationLevel', 'attendedFirstEdition'];

    requiredInfoFields.forEach((field) => {
      if (!formData[field]) {
        newErrors[field] = labels.required[languageKey];
      }
    });

    questions.forEach((question) => {
      if (!formData.answers[question.id]) {
        newErrors[question.id] = labels.required[languageKey];
      }
    });

    if (!formData.termsAccepted) {
      newErrors.termsAccepted = labels.termsValidation[languageKey];
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const calculateScore = () => {
    const points = questions.reduce((sum, question) => {
      const selected = question.options.find((opt) => opt.value === formData.answers[question.id]);
      return sum + (selected?.points ?? 0);
    }, 0);

    if (totalPossiblePoints === 0) return { points: 0, percent: 0 };

    const percent = Math.round((points / totalPossiblePoints) * 100);
    return { points, percent };
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setStatus(null);

    const computedScore = calculateScore();
    const stageLabel =
      educationLevels.find((item) => item.value === formData.educationLevel)?.label[languageKey] ||
      formData.educationLevel;

    const payload = {
      full_name: formData.playerName.trim(),
      phone_number: formData.phone.trim(),
      stage: stageLabel,
      attended_gplus1: formData.attendedFirstEdition === 'yes',
      score: computedScore.points,
    };

    try {
      const { data, error, status } = await supabase.from('marketingQuestions').insert([payload]).select();
      if (error) {
        console.error('Supabase insert failed', {
          status,
          code: error.code,
          message: error.message,
          details: error.details,
          hint: error.hint,
          payload,
        });
        throw new Error(error.message || 'Failed request');
      }

      setFormData({ ...initialState, answers: {} });
      router.push(
        `/marketingQuestions/result?score=${computedScore.points}&percent=${computedScore.percent}&total=${totalPossiblePoints}`
      );
    } catch (error) {
      console.error('SheJam quiz submission error:', error);
      const message = error instanceof Error ? error.message : labels.failure[languageKey];
      setStatus({ type: 'error', message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-main-gradient bg-subtle-glow relative overflow-hidden text-white">
      <MinimalNavBar />
      <BackgroundParticlesClient />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <header className="mb-10 sm:mb-12">
            <div className={`title-underline-container ${textAlign}`}>
              <h1 className={`text-3xl sm:text-4xl md:text-5xl font-bold ${fontFamily}`}>
                {labels.heading[languageKey]}
              </h1>
            </div>
            <p className={`mt-4 text-base sm:text-lg text-gray-300 ${fontFamily} ${textAlign}`}>
              {labels.subheading[languageKey]}
            </p>
          </header>

          <form
            onSubmit={handleSubmit}
            dir={formDirection}
            className="bg-black/50 rounded-3xl backdrop-blur-md border border-white/10 shadow-2xl shadow-primary-pink/10 p-6 sm:p-10 space-y-8"
          >
            <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <FormField
                id="playerName"
                label={labels.playerName[languageKey]}
                value={formData.playerName}
                onChange={(value) => handleChange('playerName', value)}
                inputMode="text"
                error={errors.playerName}
                language={languageKey}
              />
              <FormField
                id="phone"
                label={labels.phone[languageKey]}
                value={formData.phone}
                onChange={(value) => handleChange('phone', value)}
                inputMode="tel"
                error={errors.phone}
                language={languageKey}
              />
              <SelectField
                id="educationLevel"
                label={labels.educationLevel[languageKey]}
                value={formData.educationLevel}
                onChange={(value) => handleChange('educationLevel', value)}
                options={educationLevels.map((item) => ({ label: item.label[languageKey], value: item.value }))}
                error={errors.educationLevel}
                language={languageKey}
              />
              <SelectField
                id="attendedFirstEdition"
                label={labels.attendedFirstEdition[languageKey]}
                value={formData.attendedFirstEdition}
                onChange={(value) => handleChange('attendedFirstEdition', value)}
                options={[
                  { label: labels.yes[languageKey], value: 'yes' },
                  { label: labels.no[languageKey], value: 'no' },
                ]}
                error={errors.attendedFirstEdition}
                language={languageKey}
              />
            </section>

            <section className="space-y-6">
              {questions.map((question) => (
                <QuestionCard
                  key={question.id}
                  question={question}
                  value={formData.answers[question.id]}
                  onChange={handleAnswerChange}
                  language={languageKey}
                  error={errors[question.id]}
                />
              ))}
            </section>

            <div className={`flex items-start gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <input
                id="terms"
                type="checkbox"
                checked={formData.termsAccepted}
                onChange={(event) => handleChange('termsAccepted', event.target.checked)}
                className="mt-1 h-5 w-5 accent-[#d4067f]"
              />
              <label
                htmlFor="terms"
                className={`text-sm sm:text-base text-gray-300 leading-relaxed ${fontFamily} ${textAlign}`}
              >
                {labels.terms[languageKey]}
              </label>
            </div>
            {errors.termsAccepted && (
              <p className={`text-sm text-red-400 ${fontFamily} ${textAlign}`}>
                {errors.termsAccepted}
              </p>
            )}

            {status && status.type === 'error' && (
              <div className={`rounded-xl border px-4 py-3 text-sm sm:text-base ${fontFamily} border-red-500/40 bg-red-500/10 text-red-200`}>
                {status.message}
              </div>
            )}

            <motion.button
              type="submit"
              whileTap={{ scale: 0.97 }}
              disabled={isSubmitting}
              className={`w-full py-3 sm:py-4 rounded-full font-semibold text-lg shadow-lg shadow-primary-pink/30 transition-opacity ${fontFamily}`}
              style={{
                background: 'linear-gradient(90deg, #ec0144 0%, #cb01b6 50%, #ec0144 100%)',
                opacity: isSubmitting ? 0.7 : 1,
              }}
            >
              {isSubmitting ? (language === 'ar' ? 'جاري الإرسال...' : 'Submitting...') : labels.register[languageKey]}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}

interface FormFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: 'text' | 'email';
  inputMode?: 'text' | 'numeric' | 'email' | 'tel';
  disabled?: boolean;
  language: LanguageKey;
}

const FormField = ({
  id,
  label,
  value,
  onChange,
  error,
  type = 'text',
  inputMode = 'text',
  disabled = false,
  language,
}: FormFieldProps) => {
  const isRTL = language === 'ar';
  const fontFamily = isRTL ? 'font-mokhtar' : 'font-sinter';
  const textAlign = isRTL ? 'text-right' : 'text-left';

  return (
    <div className="group">
      <label htmlFor={id} className={`block text-sm sm:text-base text-gray-300 mb-2 ${fontFamily} ${textAlign}`}>
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={type}
          inputMode={inputMode}
          disabled={disabled}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={`w-full bg-transparent text-white placeholder:text-gray-500 focus:outline-none focus:ring-0 border-b border-white/20 transition-colors duration-200 pb-3 ${fontFamily} ${textAlign} ${
            disabled ? 'opacity-60 cursor-not-allowed' : 'focus:border-transparent'
          }`}
        />
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-center scale-x-0 bg-gradient-to-r from-[#ec0144] via-[#cb01b6] to-[#ec0144] transition-transform duration-300 group-focus-within:scale-x-100" />
      </div>
      {error && <p className={`mt-2 text-sm text-red-400 ${fontFamily} ${textAlign}`}>{error}</p>}
    </div>
  );
};

interface SelectFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string }>;
  error?: string;
  hideLabel?: boolean;
  language: LanguageKey;
}

const SelectField = ({
  id,
  label,
  value,
  onChange,
  options,
  error,
  hideLabel = false,
  language,
}: SelectFieldProps) => {
  const isRTL = language === 'ar';
  const fontFamily = isRTL ? 'font-mokhtar' : 'font-sinter';
  const textAlign = isRTL ? 'text-right' : 'text-left';

  return (
    <div className="group">
      {!hideLabel && (
        <label htmlFor={id} className={`block text-sm sm:text-base text-gray-300 mb-2 ${fontFamily} ${textAlign}`}>
          {label}
        </label>
      )}
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={`w-full bg-transparent text-white focus:outline-none focus:ring-0 border-b border-white/20 pb-3 appearance-none ${fontFamily} ${textAlign}`}
        >
          <option value="" className="bg-black text-gray-700">
            {isRTL ? 'اختر خياراً' : 'Select an option'}
          </option>
          {options.map((option) => (
            <option key={option.value} value={option.value} className="bg-black text-white">
              {option.label}
            </option>
          ))}
        </select>
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-center scale-x-0 bg-gradient-to-r from-[#ec0144] via-[#cb01b6] to-[#ec0144] transition-transform duration-300 group-focus-within:scale-x-100" />
      </div>
      {error && <p className={`mt-2 text-sm text-red-400 ${fontFamily} ${textAlign}`}>{error}</p>}
    </div>
  );
};

interface QuestionCardProps {
  question: Question;
  value?: string;
  onChange: (questionId: string, value: string) => void;
  language: LanguageKey;
  error?: string;
}

const QuestionCard = ({ question, value, onChange, language, error }: QuestionCardProps) => {
  const isRTL = language === 'ar';
  const fontFamily = isRTL ? 'font-mokhtar' : 'font-sinter';
  const textAlign = isRTL ? 'text-right' : 'text-left';

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-6">
      <div className="flex justify-between items-start gap-3">
        <p className={`text-base sm:text-lg font-semibold text-white ${fontFamily} ${textAlign}`}>{question.text[language]}</p>
        {error && <span className="text-sm text-red-400">{error}</span>}
      </div>
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {question.options.map((option) => {
          const isSelected = value === option.value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange(question.id, option.value)}
              className={`w-full text-left rounded-xl border px-4 py-3 transition duration-150 ${
                isSelected
                  ? 'border-[#d4067f]/70 bg-[#d4067f]/18 text-white shadow-lg shadow-[#d4067f]/28'
                  : 'border-white/15 bg-white/5 text-white hover:border-white/30'
              } ${fontFamily} ${textAlign}`}
            >
              {option.label[language]}
            </button>
          );
        })}
      </div>
    </div>
  );
};
