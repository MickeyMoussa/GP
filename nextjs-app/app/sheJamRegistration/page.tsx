'use client';

import { FormEvent, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import MinimalNavBar from '../../components/MinimalNavBar';
import BackgroundParticles from '../../components/BackgroundParticles';
import { useTranslation } from '../../hooks/useLanguage';

type LanguageKey = 'ar' | 'en';

interface FormState {
  firstName: string;
  lastName: string;
  email: string;
  city: string;
  fieldOfStudy: string;
  university: string;
  hasTeam: string;
  teamName: string;
  idNumber: string;
  age: string;
  countryCode: string;
  phoneNumber: string;
  accessibilityNeeds: string;
  termsAccepted: boolean;
}

interface SubmissionStatus {
  type: 'success' | 'error';
  message: string;
}

const initialState: FormState = {
  firstName: '',
  lastName: '',
  email: '',
  city: '',
  fieldOfStudy: '',
  university: '',
  hasTeam: '',
  teamName: '',
  idNumber: '',
  age: '',
  countryCode: '+966',
  phoneNumber: '',
  accessibilityNeeds: '',
  termsAccepted: false,
};

const countryCodes = ['+966', '+971', '+973', '+965', '+974', '+968', '+962', '+961', '+20', '+1', '+44'];

export default function SheJamRegistrationPage() {
  const { language } = useTranslation();
  const [formData, setFormData] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<SubmissionStatus | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const labels = useMemo(() => {
    return {
      heading: {
        ar: 'تسجيل حدث SheJam',
        en: 'SheJam Event Registration',
      },
      subheading: {
        ar: 'املأ البيانات التالية للإنضمام إلى SheJam',
        en: 'Fill in the information below to join SheJam',
      },
      firstName: { ar: 'الاسم الأول', en: 'First name' },
      lastName: { ar: 'الاسم الأخير', en: 'Last name' },
      email: { ar: 'البريد الإلكتروني', en: 'Email address' },
      city: { ar: 'المدينة', en: 'City' },
      fieldOfStudy: { ar: 'مجال الدراسة أو التخصص', en: 'Your field' },
      university: { ar: 'الجامعة', en: 'University' },
      hasTeam: { ar: 'هل لديك فريق؟', en: 'Do you have a team?' },
      teamName: { ar: 'اسم الفريق', en: 'Team name' },
      idNumber: { ar: 'رقم الهوية', en: 'ID number' },
      age: { ar: 'العمر', en: 'Age' },
      countryCode: { ar: 'رمز الدولة', en: 'Country code' },
      phoneNumber: { ar: 'رقم الهاتف (اختياري)', en: 'Phone number (optional)' },
      accessibilityNeeds: {
        ar: 'هل لديك احتياجات خاصة أو متطلبات إضافية؟ (اختياري)',
        en: 'Do you have any accessibility needs or special requirements? (optional)',
      },
      terms: {
        ar: 'أوافق على شروط وأحكام / سياسة الخصوصية للحدث.',
        en: "I agree to the event's terms & conditions / privacy policy.",
      },
      register: { ar: 'تسجيل', en: 'Register' },
      yes: { ar: 'نعم', en: 'Yes' },
      no: { ar: 'لا', en: 'No' },
      required: { ar: 'هذا الحقل مطلوب', en: 'This field is required' },
      idValidation: {
        ar: 'يرجى إدخال رقم هوية صحيح مكون من 10 أرقام.',
        en: 'Please provide a valid 10-digit ID number.',
      },
      ageValidation: {
        ar: 'يرجى إدخال عمر صالح.',
        en: 'Please enter a valid age.',
      },
      emailValidation: {
        ar: 'يرجى إدخال بريد إلكتروني صالح.',
        en: 'Please enter a valid email address.',
      },
      termsValidation: {
        ar: 'يجب الموافقة على الشروط والأحكام.',
        en: 'You must accept the terms and conditions.',
      },
      success: {
        ar: 'تم إرسال طلب التسجيل بنجاح! سنتواصل معك عبر البريد الإلكتروني قريباً.',
        en: 'Registration submitted successfully! We will reach out via email soon.',
      },
      failure: {
        ar: 'حدث خطأ أثناء إرسال النموذج. حاول مرة أخرى.',
        en: 'Something went wrong while submitting the form. Please try again.',
      },
    };
  }, []);

  const isRTL = language === 'ar';

  const handleChange = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
    setStatus(null);
  };

  const validate = () => {
    const newErrors: Partial<Record<keyof FormState, string>> = {};

    const requiredFields: Array<keyof FormState> = [
      'firstName',
      'lastName',
      'email',
      'city',
      'fieldOfStudy',
      'university',
      'hasTeam',
      'idNumber',
      'age',
    ];

    requiredFields.forEach((field) => {
      if (!formData[field]) {
        newErrors[field] = labels.required[language as LanguageKey];
      }
    });

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email && !emailPattern.test(formData.email)) {
      newErrors.email = labels.emailValidation[language as LanguageKey];
    }

    const idPattern = /^\d{10}$/;
    if (formData.idNumber && !idPattern.test(formData.idNumber)) {
      newErrors.idNumber = labels.idValidation[language as LanguageKey];
    }

    const ageValue = Number(formData.age);
    if (formData.age && (Number.isNaN(ageValue) || ageValue < 10 || ageValue > 100)) {
      newErrors.age = labels.ageValidation[language as LanguageKey];
    }

    if (!formData.termsAccepted) {
      newErrors.termsAccepted = labels.termsValidation[language as LanguageKey];
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setStatus(null);

    const payload = {
      first_name: formData.firstName.trim(),
      last_name: formData.lastName.trim(),
      email: formData.email.trim().toLowerCase(),
      city: formData.city.trim(),
      field_of_study: formData.fieldOfStudy.trim(),
      university: formData.university.trim(),
      has_team: formData.hasTeam === 'yes',
      team_name: formData.teamName.trim() || null,
      id_number: formData.idNumber.trim(),
      age: Number(formData.age),
      country_code: formData.countryCode,
      phone_number: formData.phoneNumber.trim() || null,
      accessibility_needs: formData.accessibilityNeeds.trim() || null,
      language_preference: language,
      terms_accepted: formData.termsAccepted,
    };

    try {
      const response = await fetch('/api/she-jam-registration', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Failed request');
      }

      setFormData(initialState);
      setStatus({ type: 'success', message: labels.success[language as LanguageKey] });
    } catch (error) {
      console.error('SheJam registration error:', error);
      setStatus({ type: 'error', message: labels.failure[language as LanguageKey] });
    } finally {
      setIsSubmitting(false);
    }
  };

  const formDirection = isRTL ? 'rtl' : 'ltr';
  const textAlign = isRTL ? 'text-right' : 'text-left';
  const fontFamily = isRTL ? 'font-mokhtar' : 'font-sinter';

  return (
    <div className="min-h-screen bg-main-gradient bg-subtle-glow relative overflow-hidden text-white">
      <MinimalNavBar />
      <BackgroundParticles />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <header className="mb-10 sm:mb-12">
            <div className={`title-underline-container ${textAlign}`}>
              <h1 className={`text-3xl sm:text-4xl md:text-5xl font-bold ${fontFamily}`}>
                {labels.heading[language as LanguageKey]}
              </h1>
            </div>
            <p className={`mt-4 text-base sm:text-lg text-gray-300 ${fontFamily} ${textAlign}`}>
              {labels.subheading[language as LanguageKey]}
            </p>
          </header>

          <form
            onSubmit={handleSubmit}
            dir={formDirection}
            className="bg-black/50 rounded-3xl backdrop-blur-md border border-white/10 shadow-2xl shadow-primary-pink/10 p-6 sm:p-10 space-y-6 sm:space-y-8"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <FormField
                id="firstName"
                label={labels.firstName[language as LanguageKey]}
                value={formData.firstName}
                onChange={(value) => handleChange('firstName', value)}
                inputMode="text"
                error={errors.firstName}
                language={language as LanguageKey}
              />
              <FormField
                id="lastName"
                label={labels.lastName[language as LanguageKey]}
                value={formData.lastName}
                onChange={(value) => handleChange('lastName', value)}
                inputMode="text"
                error={errors.lastName}
                language={language as LanguageKey}
              />
            </div>

            <FormField
              id="email"
              label={labels.email[language as LanguageKey]}
              type="email"
              value={formData.email}
              onChange={(value) => handleChange('email', value)}
              error={errors.email}
              language={language as LanguageKey}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <FormField
                id="city"
                label={labels.city[language as LanguageKey]}
                value={formData.city}
                onChange={(value) => handleChange('city', value)}
                inputMode="text"
                error={errors.city}
                language={language as LanguageKey}
              />
              <FormField
                id="fieldOfStudy"
                label={labels.fieldOfStudy[language as LanguageKey]}
                value={formData.fieldOfStudy}
                onChange={(value) => handleChange('fieldOfStudy', value)}
                inputMode="text"
                error={errors.fieldOfStudy}
                language={language as LanguageKey}
              />
            </div>

            <FormField
              id="university"
              label={labels.university[language as LanguageKey]}
              value={formData.university}
              onChange={(value) => handleChange('university', value)}
              inputMode="text"
              error={errors.university}
              language={language as LanguageKey}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <SelectField
                id="hasTeam"
                label={labels.hasTeam[language as LanguageKey]}
                value={formData.hasTeam}
                onChange={(value) => handleChange('hasTeam', value)}
                options={[
                  { label: labels.yes[language as LanguageKey], value: 'yes' },
                  { label: labels.no[language as LanguageKey], value: 'no' },
                ]}
                error={errors.hasTeam}
                language={language as LanguageKey}
              />
              <FormField
                id="teamName"
                label={labels.teamName[language as LanguageKey]}
                value={formData.teamName}
                onChange={(value) => handleChange('teamName', value)}
                inputMode="text"
                disabled={formData.hasTeam !== 'yes'}
                language={language as LanguageKey}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <FormField
                id="idNumber"
                label={labels.idNumber[language as LanguageKey]}
                value={formData.idNumber}
                onChange={(value) => handleChange('idNumber', value)}
                inputMode="numeric"
                error={errors.idNumber}
                language={language as LanguageKey}
              />
              <FormField
                id="age"
                label={labels.age[language as LanguageKey]}
                value={formData.age}
                onChange={(value) => handleChange('age', value)}
                inputMode="numeric"
                error={errors.age}
                language={language as LanguageKey}
              />
            </div>

            <div className="grid grid-cols-[auto,1fr] gap-4 items-center">
              <SelectField
                id="countryCode"
                label={labels.countryCode[language as LanguageKey]}
                value={formData.countryCode}
                onChange={(value) => handleChange('countryCode', value)}
                options={countryCodes.map((code) => ({ value: code, label: code }))}
                hideLabel
                language={language as LanguageKey}
              />
              <FormField
                id="phoneNumber"
                label={labels.phoneNumber[language as LanguageKey]}
                value={formData.phoneNumber}
                onChange={(value) => handleChange('phoneNumber', value)}
                inputMode="tel"
                language={language as LanguageKey}
              />
            </div>

            <TextAreaField
              id="accessibilityNeeds"
              label={labels.accessibilityNeeds[language as LanguageKey]}
              value={formData.accessibilityNeeds}
              onChange={(value) => handleChange('accessibilityNeeds', value)}
              language={language as LanguageKey}
            />

            <div className={`flex items-start gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <input
                id="terms"
                type="checkbox"
                checked={formData.termsAccepted}
                onChange={(event) => handleChange('termsAccepted', event.target.checked)}
                className="mt-1 h-5 w-5 accent-[#ec0144]"
              />
              <label
                htmlFor="terms"
                className={`text-sm sm:text-base text-gray-300 leading-relaxed ${fontFamily} ${textAlign}`}
              >
                {labels.terms[language as LanguageKey]}
              </label>
            </div>
            {errors.termsAccepted && (
              <p className={`text-sm text-red-400 ${fontFamily} ${textAlign}`}>
                {errors.termsAccepted}
              </p>
            )}

            {status && (
              <div
                className={`rounded-xl border px-4 py-3 text-sm sm:text-base ${fontFamily} ${
                  status.type === 'success'
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                    : 'border-red-500/40 bg-red-500/10 text-red-200'
                }`}
              >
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
              {isSubmitting ? (language === 'ar' ? 'جاري الإرسال...' : 'Submitting...') : labels.register[language as LanguageKey]}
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

interface TextAreaFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  language: LanguageKey;
}

const TextAreaField = ({ id, label, value, onChange, language }: TextAreaFieldProps) => {
  const isRTL = language === 'ar';
  const fontFamily = isRTL ? 'font-mokhtar' : 'font-sinter';
  const textAlign = isRTL ? 'text-right' : 'text-left';

  return (
    <div className="group">
      <label htmlFor={id} className={`block text-sm sm:text-base text-gray-300 mb-2 ${fontFamily} ${textAlign}`}>
        {label}
      </label>
      <div className="relative">
        <textarea
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          rows={4}
          className={`w-full bg-transparent text-white focus:outline-none focus:ring-0 border border-white/20 rounded-2xl px-4 py-3 resize-y min-h-[120px] ${fontFamily} ${textAlign}`}
        />
        <span className="pointer-events-none absolute inset-x-3 bottom-3 h-[2px] origin-center scale-x-0 bg-gradient-to-r from-[#ec0144] via-[#cb01b6] to-[#ec0144] transition-transform duration-300 group-focus-within:scale-x-100" />
      </div>
    </div>
  );
};
