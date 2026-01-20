'use client';

import { useTranslation } from "@/hooks/useLanguage";
import TextInput from "./TextInput";

type Props = {
  membersCount: number;
  onAddMember: () => void;
};

export default function HackathonMembers({ membersCount, onAddMember }: Props) {
  const { t, language } = useTranslation();
  const isArabic = language === 'ar';
  const membersArray = Array.from({ length: membersCount }, (_, i) => i);

  return (
    <section className="space-y-6">
      <div className="space-y-6">
        {membersArray.map((index) => (
          <div
            key={index}
            className="space-y-4 pt-6 border-t border-white/10 first:border-t-0 first:pt-0"
          >
            <p className="text-sm font-semibold text-white/80">
              {t(
                index === 3
                  ? 'hackathon.teamMemberOptionalLabel'
                  : 'hackathon.teamMemberLabel',
                { number: index + 1 }
              )}
            </p>

            <div className="grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2">
              <TextInput
                label={t('hackathon.member.fullName')}
                name={`member_${index + 1}_full_name`}
                required={index < 3}
              />

              <TextInput
                label={t('hackathon.member.studentId')}
                name={`member_${index + 1}_student_id`}
              />

              <TextInput
                label={t('hackathon.member.nationalId')}
                name={`member_${index + 1}_national_id`}
                pattern="^[0-9٠-٩]{10}$"
                inputMode="numeric"
                maxLength={10}
                minLength={10}
                errorMessage={t('hackathon.member.nationalIdError')}
                validateOnChange
                required={index < 3}
                showError={(value) =>
                  value.trim() !== "" && !/^[0-9٠-٩]{10}$/.test(value)
                }
              />

              <TextInput
                label={t('hackathon.member.personalEmail')}
                name={`member_${index + 1}_personal_email`}
                type="email"
                required={index < 3}
              />

              <TextInput
                label={t('hackathon.member.kfupmEmail')}
                name={`member_${index + 1}_kfupm_email`}
                type="email"
              />

              <TextInput
                label={t('hackathon.member.mobile')}
                name={`member_${index + 1}_mobile`}
                type="tel"
                pattern="^[0-9٠-٩]{10}$"
                inputMode="numeric"
                maxLength={10}
                minLength={10}
                errorMessage={t('hackathon.member.mobileError')}
                validateOnChange
                required={index < 3}
                showError={(value) =>
                  value.trim() !== "" && !/^[0-9٠-٩]{10}$/.test(value)
                }
              />

              <TextInput
                label={t('hackathon.member.school')}
                name={`member_${index + 1}_school`}
              />

              <TextInput
                label={t('hackathon.member.standing')}
                name={`member_${index + 1}_standing`}
                required={index < 3}
              />
            </div>
          </div>
        ))}
      </div>

      {membersCount < 4 && (
        <div className={`flex ${isArabic ? 'justify-end' : 'justify-start'}`}>
          <button
            type="button"
            onClick={onAddMember}
            className="h-12 min-h-[48px] px-6 rounded-xl bg-gradient-to-r from-[#ec0144] to-[#cb01b6] text-white text-sm font-semibold hover:opacity-95 active:opacity-90 active:scale-[0.98] shadow-lg shadow-primary-pink/20 transition-all duration-200 touch-manipulation"
          >
            {t('hackathon.member.addAnother')}
          </button>
        </div>
      )}
    </section>
  );
}
