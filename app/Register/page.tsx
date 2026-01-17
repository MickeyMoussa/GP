'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from '@/components/CssMotion';
import MinimalNavBar from '../../components/MinimalNavBar';
import { LanguageProvider, useTranslation } from '../../hooks/useLanguage';
import BackgroundParticlesClient from '@/components/BackgroundParticlesClient';

// Form data interface
interface FormData {
  firstName: string;
  lastName: string;
  universityLevel: string;
  gender: string;
  universityId: string;
  major: string;
  availability251: string;
  phoneNumber: string;
  countryCode: string;
  email: string;
  // Part 2 fields
  gamingRelation: string;
  attendedGamingEvents: string;
  firstChoice: string;
  firstChoiceReason: string;
  secondChoice: string;
  secondChoiceReason: string;
  thirdChoice: string;
  thirdChoiceReason: string;
  currentTeamStatus: string;
  currentEventAndRole: string; // New field for follow-up question
  linkedinProfile: string;
  resume: string;
  cvFile: File | null;
  notes: string;
  // Committee-specific questions
  techInterestAndExperience: string;
  marketingTools: string;
  contentCreationExperience: string;
  pmoTeamManagement: string;
  pmoFinancialManagement: string;
  prConnections: string;
  logisticsEventExperience: string;
  logisticsCommunicationSkills: string;
  stageTeamManagement: string;
  hackathonParticipation: string;
}

// Validation errors interface
interface ValidationErrors {
  [key: string]: string;
}

// Country codes for phone numbers
const countryCodes = [
  { code: '+966', country: 'Saudi Arabia', flag: '🇸🇦', ar: 'السعودية' },
  { code: '+971', country: 'UAE', flag: '🇦🇪', ar: 'الإمارات' },
  { code: '+973', country: 'Bahrain', flag: '🇧َ', ar: 'البحرين' },
  { code: '+965', country: 'Kuwait', flag: '🇰🇼', ar: 'الكويت' },
  { code: '+974', country: 'Qatar', flag: '🇶🇦', ar: 'قطر' },
  { code: '+968', country: 'Oman', flag: '🇴🇲', ar: 'عمان' },
  { code: '+962', country: 'Jordan', flag: '🇯🇴', ar: 'الأردن' },
  { code: '+961', country: 'Lebanon', flag: '🇱🇧', ar: 'لبنان' },
  { code: '+20', country: 'Egypt', flag: '🇪🇬', ar: 'مصر' },
  { code: '+1', country: 'US/Canada', flag: '🇺🇸', ar: 'أمريكا/كندا' },
  { code: '+44', country: 'UK', flag: '🇬🇧', ar: 'بريطانيا' },
];

// University levels options
const universityLevels = {
  ar: [
    'أوريا',
    'فرشمن',
    'سفمور', 
    'جونيور',
    'سينيور',
    'دراسات عليا'
  ],
  en: [
    'Oria',
    'Freshman',
    'Sophomore',
    'Junior', 
    'Senior',
    'Graduate student'
  ]
};

// Gender options
const genderOptions = {
  ar: ['ذكر', 'أنثى'],
  en: ['Male', 'Female']
};

// Team options for dropdowns
const teamOptions = {
  ar: [
    'التقنية',
    'المعرض والفعاليات',
    'المسابقات والمسرح',
    'مكتب إدارة المشروع',
    'العمليات واللوجستيات',
    'العلاقات العامة',
    'التسويق والإعلام'
  ],
  en: [
    'Tech',
    'Exhibitions and Activities',
    'Competition and Stage',
    'Project Management Office',
    'Operations and Logistics',
    'Public Relations',
    'Marketing and Media'
  ]
};

// Current team status options
const currentTeamOptions = {
  ar: ['نعم', 'لا'],
  en: ['Yes', 'No']
};

// Validation functions
const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validateUniversityId = (id: string): boolean => {
  const idRegex = /^\d{9}$/;
  return idRegex.test(id);
};

const validatePhoneNumber = (phone: string): boolean => {
  // Remove spaces and dashes, should be 7-15 digits
  const cleanPhone = phone.replace(/[\s-]/g, '');
  const phoneRegex = /^\d{7,15}$/;
  return phoneRegex.test(cleanPhone);
};

// Registration form component
function RegistrationFormContent() {
  const { language } = useTranslation();
  const router = useRouter();
  
  // Registration status - set to true to close registration
  const isRegistrationClosed = true;

  const [currentPart, setCurrentPart] = useState(1);
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [firstChoice, setFirstChoice] = useState('');
  const [secondChoice, setSecondChoice] = useState('');
  const [thirdChoice, setThirdChoice] = useState('');
  const [currentTeamStatus, setCurrentTeamStatus] = useState('');

  const getFieldValue = useCallback((name: keyof FormData) => {
    const form = formRef.current;
    if (!form) return '';
    const element = form.elements.namedItem(name) as
      | HTMLInputElement
      | HTMLTextAreaElement
      | HTMLSelectElement
      | null;
    if (!element) return '';
    return element.value ?? '';
  }, []);

  const clearError = useCallback((field: keyof FormData) => {
    if (!errors[field]) return;
    setErrors((prev) => ({ ...prev, [field]: '' }));
  }, [errors]);

  // Redirect to registration closed page if registration is closed
  useEffect(() => {
    if (isRegistrationClosed) {
      router.push('/registration-closed');
    }
  }, [router, isRegistrationClosed]);

  // If registration is closed, return null to prevent flash of content
  if (isRegistrationClosed) {
    return null;
  }

  const handleFirstChoiceChange = (value: string) => {
    setFirstChoice(value);
    if (secondChoice === value) {
      setSecondChoice('');
    }
    if (thirdChoice === value) {
      setThirdChoice('');
    }
    clearError('firstChoice');
  };

  const handleSecondChoiceChange = (value: string) => {
    setSecondChoice(value);
    if (thirdChoice === value) {
      setThirdChoice('');
    }
    clearError('secondChoice');
  };

  const handleThirdChoiceChange = (value: string) => {
    setThirdChoice(value);
    clearError('thirdChoice');
  };

  const handleTeamStatusChange = (value: string) => {
    setCurrentTeamStatus(value);
    clearError('currentTeamStatus');
  };

  // Helper function to get available team options (excluding already selected ones)
  const getAvailableTeams = (currentChoice: 'first' | 'second' | 'third') => {
    const allTeams = teamOptions[language];
    const selectedTeams: string[] = [];
    
    if (currentChoice !== 'first' && firstChoice) {
      selectedTeams.push(firstChoice);
    }
    if (currentChoice !== 'second' && secondChoice) {
      selectedTeams.push(secondChoice);
    }
    if (currentChoice !== 'third' && thirdChoice) {
      selectedTeams.push(thirdChoice);
    }
    
    return allTeams.filter(team => !selectedTeams.includes(team));
  };

  // Validation for Part 1 (Personal Information)
  const validatePart1 = (): boolean => {
    const newErrors: ValidationErrors = {};
    const firstNameValue = getFieldValue('firstName').trim();
    const lastNameValue = getFieldValue('lastName').trim();
    const universityLevelValue = getFieldValue('universityLevel');
    const genderValue = getFieldValue('gender');
    const majorValue = getFieldValue('major').trim();
    const universityIdValue = getFieldValue('universityId').trim();
    const emailValue = getFieldValue('email').trim();
    const phoneValue = getFieldValue('phoneNumber').trim();

    // Required field validation
    if (!firstNameValue) {
      newErrors.firstName = language === 'ar' ? 'الاسم الأول مطلوب' : 'First name is required';
    }
    if (!lastNameValue) {
      newErrors.lastName = language === 'ar' ? 'الاسم الأخير مطلوب' : 'Last name is required';
    }
    if (!universityLevelValue) {
      newErrors.universityLevel = language === 'ar' ? 'المستوى الجامعي مطلوب' : 'University level is required';
    }
    if (!genderValue) {
      newErrors.gender = language === 'ar' ? 'الجنس مطلوب' : 'Gender is required';
    }
    if (!majorValue) {
      newErrors.major = language === 'ar' ? 'التخصص مطلوب' : 'Major is required';
    }

    // University ID validation (must be exactly 9 digits)
    if (!universityIdValue) {
      newErrors.universityId = language === 'ar' ? 'الرقم الجامعي مطلوب' : 'University ID is required';
    } else if (!validateUniversityId(universityIdValue)) {
      newErrors.universityId = language === 'ar' ? 'الرقم الجامعي يجب أن يكون 9 أرقام' : 'University ID must be exactly 9 digits';
    }

    // Email validation
    if (!emailValue) {
      newErrors.email = language === 'ar' ? 'الإيميل مطلوب' : 'Email is required';
    } else if (!validateEmail(emailValue)) {
      newErrors.email = language === 'ar' ? 'الإيميل غير صحيح' : 'Please enter a valid email address';
    }

    // Phone number validation
    if (!phoneValue) {
      newErrors.phoneNumber = language === 'ar' ? 'رقم الجوال مطلوب' : 'Phone number is required';
    } else if (!validatePhoneNumber(phoneValue)) {
      newErrors.phoneNumber = language === 'ar' ? 'رقم الجوال غير صحيح' : 'Please enter a valid phone number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Validation for Part 3 (Survey)
  const validatePart3 = (): boolean => {
    const newErrors: ValidationErrors = {};
    const gamingRelationValue = getFieldValue('gamingRelation').trim();
    const attendedGamingEventsValue = getFieldValue('attendedGamingEvents').trim();
    const firstChoiceReasonValue = getFieldValue('firstChoiceReason').trim();
    const secondChoiceReasonValue = getFieldValue('secondChoiceReason').trim();
    const thirdChoiceReasonValue = getFieldValue('thirdChoiceReason').trim();
    const currentEventAndRoleValue = getFieldValue('currentEventAndRole').trim();
    const techInterestAndExperienceValue = getFieldValue('techInterestAndExperience').trim();
    const marketingToolsValue = getFieldValue('marketingTools').trim();
    const contentCreationExperienceValue = getFieldValue('contentCreationExperience').trim();
    const pmoTeamManagementValue = getFieldValue('pmoTeamManagement').trim();
    const pmoFinancialManagementValue = getFieldValue('pmoFinancialManagement').trim();
    const prConnectionsValue = getFieldValue('prConnections').trim();
    const logisticsEventExperienceValue = getFieldValue('logisticsEventExperience').trim();
    const logisticsCommunicationSkillsValue = getFieldValue('logisticsCommunicationSkills').trim();
    const stageTeamManagementValue = getFieldValue('stageTeamManagement').trim();
    const hackathonParticipationValue = getFieldValue('hackathonParticipation').trim();

    // Gaming relation - required
    if (!gamingRelationValue) {
      newErrors.gamingRelation = language === 'ar' ? 'يرجى تعبئة هذا الحقل' : 'This field is required';
    }

    // Gaming events attendance - required
    if (!attendedGamingEventsValue) {
      newErrors.attendedGamingEvents = language === 'ar' ? 'يرجى تعبئة هذا الحقل' : 'This field is required';
    }

    // Team choices - required
    if (!firstChoice) {
      newErrors.firstChoice = language === 'ar' ? 'يرجى اختيار الرغبة الأولى' : 'First choice is required';
    }
    if (!firstChoiceReasonValue) {
      newErrors.firstChoiceReason = language === 'ar' ? 'يرجى توضيح سبب الاختيار' : 'Please explain your choice';
    }

    if (!secondChoice) {
      newErrors.secondChoice = language === 'ar' ? 'يرجى اختيار الرغبة الثانية' : 'Second choice is required';
    }
    if (!secondChoiceReasonValue) {
      newErrors.secondChoiceReason = language === 'ar' ? 'يرجى توضيح سبب الاختيار' : 'Please explain your choice';
    }

    if (!thirdChoice) {
      newErrors.thirdChoice = language === 'ar' ? 'يرجى اختيار الرغبة الثالثة' : 'Third choice is required';
    }
    if (!thirdChoiceReasonValue) {
      newErrors.thirdChoiceReason = language === 'ar' ? 'يرجى توضيح سبب الاختيار' : 'Please explain your choice';
    }

    // Current team status - required
    if (!currentTeamStatus) {
      newErrors.currentTeamStatus = language === 'ar' ? 'يرجى تعبئة هذا الحقل' : 'This field is required';
    }

    // If user answered "Yes" to current team status, follow-up question is required
    if ((currentTeamStatus === 'نعم' && language === 'ar') || 
        (currentTeamStatus === 'Yes' && language === 'en')) {
      if (!currentEventAndRoleValue) {
        newErrors.currentEventAndRole = language === 'ar' ? 'يرجى توضيح الحدث والدور' : 'Please specify the event and role';
      }
    }

    // Committee-specific validations
    const selectedTeams = [firstChoice, secondChoice, thirdChoice];

    // Tech committee questions
    if (selectedTeams.some(team => team === 'التقنية' || team === 'Tech')) {
      if (!techInterestAndExperienceValue) {
        newErrors.techInterestAndExperience = language === 'ar' ? 'يرجى تعبئة هذا الحقل' : 'This field is required';
      }
    }

    // Marketing committee questions
    if (selectedTeams.some(team => team === 'التسويق والإعلام' || team === 'Marketing and Media')) {
      if (!marketingToolsValue) {
        newErrors.marketingTools = language === 'ar' ? 'يرجى تعبئة هذا الحقل' : 'This field is required';
      }
      if (!contentCreationExperienceValue) {
        newErrors.contentCreationExperience = language === 'ar' ? 'يرجى تعبئة هذا الحقل' : 'This field is required';
      }
    }

    // PMO committee questions
    if (selectedTeams.some(team => team === 'مكتب إدارة المشروع' || team === 'Project Management Office')) {
      if (!pmoTeamManagementValue) {
        newErrors.pmoTeamManagement = language === 'ar' ? 'يرجى تعبئة هذا الحقل' : 'This field is required';
      }
      if (!pmoFinancialManagementValue) {
        newErrors.pmoFinancialManagement = language === 'ar' ? 'يرجى تعبئة هذا الحقل' : 'This field is required';
      }
    }

    // PR committee questions
    if (selectedTeams.some(team => team === 'العلاقات العامة' || team === 'Public Relations')) {
      if (!prConnectionsValue) {
        newErrors.prConnections = language === 'ar' ? 'يرجى تعبئة هذا الحقل' : 'This field is required';
      }
    }

    // Logistics committee questions
    if (selectedTeams.some(team => team === 'العمليات واللوجستيات' || team === 'Operations and Logistics')) {
      if (!logisticsEventExperienceValue) {
        newErrors.logisticsEventExperience = language === 'ar' ? 'يرجى تعبئة هذا الحقل' : 'This field is required';
      }
      if (!logisticsCommunicationSkillsValue) {
        newErrors.logisticsCommunicationSkills = language === 'ar' ? 'يرجى تعبئة هذا الحقل' : 'This field is required';
      }
    }

    // Stage committee questions
    if (selectedTeams.some(team => team === 'المسابقات والمسرح' || team === 'Competition and Stage')) {
      if (!stageTeamManagementValue) {
        newErrors.stageTeamManagement = language === 'ar' ? 'يرجى تعبئة هذا الحقل' : 'This field is required';
      }
    }

    // Exhibitions committee questions
    if (selectedTeams.some(team => team === 'المعرض والفعاليات' || team === 'Exhibitions and Activities')) {
      if (!hackathonParticipationValue) {
        newErrors.hackathonParticipation = language === 'ar' ? 'يرجى تعبئة هذا الحقل' : 'This field is required';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextPart = () => {
    if (validatePart1()) {
      setCurrentPart(2);
    }
  };

  const handleSubmit = async () => {
    // First validate all required fields
    if (!validatePart3()) {
      // Scroll to the first error field
      const firstErrorField = document.querySelector('.border-red-500');
      if (firstErrorField) {
        firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      
      // Show alert message about required fields
      alert(language === 'ar' ? 
        'يرجى تعبئة جميع الحقول المطلوبة قبل إرسال الطلب' : 
        'Please fill in all required fields before submitting'
      );
      return;
    }

    // Check if at least one team choice is made
    if (!firstChoice && !secondChoice && !thirdChoice) {
      alert(language === 'ar' ? 
        'يجب اختيار فريق واحد على الأقل' : 
        'You must select at least one team choice'
      );
      return;
    }

    try {
      // Show loading state
      const submitButton = document.querySelector('[data-submit-button]') as HTMLButtonElement;
      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = language === 'ar' ? 'جاري الإرسال...' : 'Submitting...';
      }

      // Create FormData object
      const submitData = new FormData();
      
      // Add all form fields
      submitData.append('firstName', getFieldValue('firstName').trim());
      submitData.append('lastName', getFieldValue('lastName').trim());
      submitData.append('universityLevel', getFieldValue('universityLevel'));
      submitData.append('gender', getFieldValue('gender'));
      submitData.append('universityId', getFieldValue('universityId').trim());
      submitData.append('major', getFieldValue('major').trim());
      submitData.append('availability251', getFieldValue('availability251').trim());
      submitData.append('phoneNumber', getFieldValue('phoneNumber').trim());
      submitData.append('countryCode', getFieldValue('countryCode'));
      submitData.append('email', getFieldValue('email').toLowerCase().trim());
      submitData.append('gamingRelation', getFieldValue('gamingRelation').trim());
      submitData.append('attendedGamingEvents', getFieldValue('attendedGamingEvents').trim());
      submitData.append('firstChoice', firstChoice);
      submitData.append('firstChoiceReason', getFieldValue('firstChoiceReason').trim());
      submitData.append('secondChoice', secondChoice);
      submitData.append('secondChoiceReason', getFieldValue('secondChoiceReason').trim());
      submitData.append('thirdChoice', thirdChoice);
      submitData.append('thirdChoiceReason', getFieldValue('thirdChoiceReason').trim());
      submitData.append('currentTeamStatus', currentTeamStatus);
      submitData.append('currentEventAndRole', getFieldValue('currentEventAndRole').trim());
      submitData.append('linkedinProfile', getFieldValue('linkedinProfile').trim());
      submitData.append('resume', getFieldValue('resume').trim());
      submitData.append('notes', getFieldValue('notes').trim());
      
      // Add committee-specific questions
      submitData.append('techInterestAndExperience', getFieldValue('techInterestAndExperience').trim());
      submitData.append('marketingTools', getFieldValue('marketingTools').trim());
      submitData.append('contentCreationExperience', getFieldValue('contentCreationExperience').trim());
      submitData.append('pmoTeamManagement', getFieldValue('pmoTeamManagement').trim());
      submitData.append('pmoFinancialManagement', getFieldValue('pmoFinancialManagement').trim());
      submitData.append('prConnections', getFieldValue('prConnections').trim());
      submitData.append('logisticsEventExperience', getFieldValue('logisticsEventExperience').trim());
      submitData.append('logisticsCommunicationSkills', getFieldValue('logisticsCommunicationSkills').trim());
      submitData.append('stageTeamManagement', getFieldValue('stageTeamManagement').trim());
      submitData.append('hackathonParticipation', getFieldValue('hackathonParticipation').trim());
      
      // Add CV file if present
      const fileInput = formRef.current?.elements.namedItem('cvFile') as HTMLInputElement | null;
      const cvFile = fileInput?.files?.[0] ?? null;
      if (cvFile) {
        submitData.append('cvFile', cvFile);
      }

      // Submit to API
      const response = await fetch('/api/register', {
        method: 'POST',
        body: submitData,
      });

      const result = await response.json();

      if (!response.ok) {
        if (response.status === 409) {
          // Handle duplicate entries
          const fieldName = result.field === 'universityId' ? 
            (language === 'ar' ? 'الرقم الجامعي' : 'University ID') :
            (language === 'ar' ? 'الإيميل' : 'Email');
          
          alert(`${language === 'ar' ? 'خطأ:' : 'Error:'} ${fieldName} ${language === 'ar' ? 'مسجل مسبقاً' : 'already registered'}`);
          return;
        }
        
        throw new Error(result.error || 'Failed to submit registration');
      }

      // Success
      window.location.href = '/success';
      
    } catch (error) {
      console.error('Submission error:', error);
      alert(language === 'ar' ? 
        'حدث خطأ أثناء إرسال الطلب. يرجى المحاولة مرة أخرى.' : 
        'An error occurred while submitting. Please try again.'
      );
    } finally {
      // Re-enable submit button
      const submitButton = document.querySelector('[data-submit-button]') as HTMLButtonElement;
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = language === 'ar' ? 'إرسال الطلب' : 'Submit Application';
      }
    }
  };

  return (
    <div className="min-h-screen bg-main-gradient bg-subtle-glow relative">
      <MinimalNavBar />
      <BackgroundParticlesClient />
      
      <div className="container mx-auto px-4 py-16 pt-24 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="title-underline-container">
            <h1 className={`text-4xl md:text-6xl font-bold text-white mb-4 mt-6 p-4 leading-[1.4] ${
              language === 'ar' ? 'font-mokhtar' : 'font-sinter'
            }`}>
              {language === 'ar' ? 'التسجيل في قيمنق+' : 'Gaming+ Registration'}
            </h1>
            <div className="title-underline"></div>
          </div>
          <p className={`text-xl text-gray-300 mt-6 ${
            language === 'ar' ? 'font-mokhtar' : 'font-sinter'
          }`}>
            {language === 'ar' ? 'انضم إلى أكبر حدث ألعاب في المملكة' : 'Join the Kingdom\'s biggest gaming event'}
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          {/* Progress indicator */}
          <div className="mb-8">
            <div className="flex items-center justify-center space-x-4 rtl:space-x-reverse">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                currentPart >= 1 ? 'bg-primary-pink text-white' : 'bg-gray-700 text-gray-400'
              } ${language === 'ar' ? 'font-mokhtar' : 'font-sinter'}`}
              style={currentPart >= 1 ? { backgroundColor: '#ec0144' } : {}}>
                1
              </div>
              <div className={`h-1 w-16 transition-all duration-300`}
              style={{ backgroundColor: currentPart > 1 ? '#ec0144' : '#374151' }}></div>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                currentPart >= 2 ? 'bg-primary-pink text-white' : 'bg-gray-700 text-gray-400'
              } ${language === 'ar' ? 'font-mokhtar' : 'font-sinter'}`}
              style={currentPart >= 2 ? { backgroundColor: '#ec0144' } : {}}>
                2
              </div>
              <div className={`h-1 w-16 transition-all duration-300`}
              style={{ backgroundColor: currentPart > 2 ? '#ec0144' : '#374151' }}></div>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                currentPart >= 3 ? 'bg-primary-pink text-white' : 'bg-gray-700 text-gray-400'
              } ${language === 'ar' ? 'font-mokhtar' : 'font-sinter'}`}
              style={currentPart >= 3 ? { backgroundColor: '#ec0144' } : {}}>
                3
              </div>
            </div>
            <div className="flex justify-between mt-2 text-sm text-gray-400">
              <span className={language === 'ar' ? 'font-mokhtar' : 'font-sinter'}>
                {language === 'ar' ? 'المعلومات الشخصية' : 'Personal Information'}
              </span>
              <span className={language === 'ar' ? 'font-mokhtar' : 'font-sinter'}>
                {language === 'ar' ? 'مقدمة الاستبيان' : 'Survey Introduction'}
              </span>
              <span className={language === 'ar' ? 'font-mokhtar' : 'font-sinter'}>
                {language === 'ar' ? 'الاستبيان' : 'Survey'}
              </span>
            </div>
          </div>

          <form ref={formRef}>
            {/* Part 1: Personal Information */}
            {currentPart === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-12 border border-primary-pink/20 hover:border-primary-pink/40 transition-all duration-300"
              >
                <h2 className={`text-3xl font-bold text-white mb-12 text-center ${
                  language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                }`}>
                  {language === 'ar' ? 'الجزء الأول: المعلومات الشخصية' : 'Part One: Personal Information'}
                </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* First Name */}
                <div>
                  <label className={`block text-white text-lg font-semibold mb-3 ${
                    language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                  }`}>
                    {language === 'ar' ? 'اسمك الأول *' : 'First Name *'}
                  </label>
                  <input
                    name="firstName"
                    type="text"
                    className={`w-full px-4 py-3 bg-gray-800/70 border ${
                      errors.firstName ? 'border-red-500' : 'border-gray-700'
                    } rounded-lg text-white text-lg focus:outline-none transition-all duration-300 ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}
                    style={{
                     
                      borderColor: errors.firstName ? '#ef4444' : '#374151'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                    onBlur={(e) => e.target.style.borderColor = errors.firstName ? '#ef4444' : '#374151'}
                    dir={language === 'ar' ? 'rtl' : 'ltr'}
                    placeholder={language === 'ar' ? 'أدخل اسمك الأول' : 'Enter your first name'}
                  />
                  {errors.firstName && (
                    <p className={`text-red-400 text-sm mt-1 ${language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
                      {errors.firstName}
                    </p>
                  )}
                </div>

                {/* Last Name */}
                <div>
                  <label className={`block text-white text-lg font-semibold mb-3 ${
                    language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                  }`}>
                    {language === 'ar' ? 'اسمك الأخير *' : 'Last Name *'}
                  </label>
                  <input
                    name="lastName"
                    type="text"
                    className={`w-full px-4 py-3 bg-gray-800/70 border ${
                      errors.lastName ? 'border-red-500' : 'border-gray-700'
                    } rounded-lg text-white text-lg focus:outline-none transition-all duration-300 ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}
                    onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                    onBlur={(e) => e.target.style.borderColor = errors.lastName ? '#ef4444' : '#374151'}
                    dir={language === 'ar' ? 'rtl' : 'ltr'}
                    placeholder={language === 'ar' ? 'أدخل اسمك الأخير' : 'Enter your last name'}
                  />
                  {errors.lastName && (
                    <p className={`text-red-400 text-sm mt-1 ${language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
                      {errors.lastName}
                    </p>
                  )}
                </div>

                {/* University Level */}
                <div>
                  <label className={`block text-white text-lg font-semibold mb-3 ${
                    language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                  }`}>
                    {language === 'ar' ? 'المستوى الجامعي *' : 'University Level *'}
                  </label>
                  <select
                    name="universityLevel"
                    className={`w-full px-4 py-3 bg-gray-800/70 border ${
                      errors.universityLevel ? 'border-red-500' : 'border-gray-700'
                    } rounded-lg text-white text-lg focus:outline-none transition-all duration-300 ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}
                    onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                    onBlur={(e) => e.target.style.borderColor = errors.universityLevel ? '#ef4444' : '#374151'}
                    dir={language === 'ar' ? 'rtl' : 'ltr'}
                  >
                    <option value="">
                      {language === 'ar' ? 'اختر المستوى الجامعي' : 'Select University Level'}
                    </option>
                    {universityLevels[language].map((level, index) => (
                      <option key={index} value={level}>
                        {level}
                      </option>
                    ))}
                  </select>
                  {errors.universityLevel && (
                    <p className={`text-red-400 text-sm mt-1 ${language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
                      {errors.universityLevel}
                    </p>
                  )}
                </div>

                {/* Gender */}
                <div>
                  <label className={`block text-white text-lg font-semibold mb-3 ${
                    language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                  }`}>
                    {language === 'ar' ? 'الجنس *' : 'Gender *'}
                  </label>
                  <select
                    name="gender"
                    className={`w-full px-4 py-3 bg-gray-800/70 border ${
                      errors.gender ? 'border-red-500' : 'border-gray-700'
                    } rounded-lg text-white text-lg focus:outline-none transition-all duration-300 ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}
                    onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                    onBlur={(e) => e.target.style.borderColor = errors.gender ? '#ef4444' : '#374151'}
                    dir={language === 'ar' ? 'rtl' : 'ltr'}
                  >
                    <option value="">
                      {language === 'ar' ? 'اختر الجنس' : 'Select Gender'}
                    </option>
                    {genderOptions[language].map((gender, index) => (
                      <option key={index} value={gender}>
                        {gender}
                      </option>
                    ))}
                  </select>
                  {errors.gender && (
                    <p className={`text-red-400 text-sm mt-1 ${language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
                      {errors.gender}
                    </p>
                  )}
                </div>

                {/* University ID */}
                <div>
                  <label className={`block text-white text-lg font-semibold mb-3 ${
                    language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                  }`}>
                    {language === 'ar' ? 'الرقم الجامعي *' : 'University ID *'}
                  </label>
                  <input
                    name="universityId"
                    type="text"
                    className={`w-full px-4 py-3 bg-gray-800/70 border ${
                      errors.universityId ? 'border-red-500' : 'border-gray-700'
                    } rounded-lg text-white text-lg focus:outline-none transition-all duration-300 ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}
                    onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                    onBlur={(e) => e.target.style.borderColor = errors.universityId ? '#ef4444' : '#374151'}
                    dir={language === 'ar' ? 'rtl' : 'ltr'}
                    placeholder={language === 'ar' ? 'أدخل الرقم الجامعي (9 أرقام)' : 'Enter University ID (9 digits)'}
                    maxLength={9}
                  />
                  {errors.universityId && (
                    <p className={`text-red-400 text-sm mt-1 ${language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
                      {errors.universityId}
                    </p>
                  )}
                </div>

                {/* Major */}
                <div>
                  <label className={`block text-white text-lg font-semibold mb-3 ${
                    language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                  }`}>
                    {language === 'ar' ? 'التخصص *' : 'Major *'}
                  </label>
                  <input
                    name="major"
                    type="text"
                    className={`w-full px-4 py-3 bg-gray-800/70 border ${
                      errors.major ? 'border-red-500' : 'border-gray-700'
                    } rounded-lg text-white text-lg focus:outline-none transition-all duration-300 ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}
                    onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                    onBlur={(e) => e.target.style.borderColor = errors.major ? '#ef4444' : '#374151'}
                    dir={language === 'ar' ? 'rtl' : 'ltr'}
                    placeholder={language === 'ar' ? 'أدخل تخصصك' : 'Enter your major'}
                  />
                  {errors.major && (
                    <p className={`text-red-400 text-sm mt-1 ${language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
                      {errors.major}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className={`block text-white text-lg font-semibold mb-3 ${
                    language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                  }`}>
                    {language === 'ar' ? 'الإيميل *' : 'Email *'}
                  </label>
                  <input
                    name="email"
                    type="email"
                    className={`w-full px-4 py-3 bg-gray-800/70 border ${
                      errors.email ? 'border-red-500' : 'border-gray-700'
                    } rounded-lg text-white text-lg focus:outline-none transition-all duration-300 ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}
                    onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                    onBlur={(e) => e.target.style.borderColor = errors.email ? '#ef4444' : '#374151'}
                    dir="ltr"
                    placeholder={language === 'ar' ? 'أدخل الإيميل' : 'Enter your email'}
                  />
                  {errors.email && (
                    <p className={`text-red-400 text-sm mt-1 ${language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label className={`block text-white text-lg font-semibold mb-3 ${
                    language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                  }`}>
                    {language === 'ar' ? 'رقم الجوال *' : 'Phone Number *'}
                  </label>
                  <div className="flex gap-2">
                    <select
                      name="countryCode"
                      defaultValue="+966"
                      className={`px-3 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none transition-all duration-300 ${
                        language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                      }`}
                      style={{ minWidth: '120px' }}
                      onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                      onBlur={(e) => e.target.style.borderColor = '#374151'}
                    >
                      {countryCodes.map((country) => (
                        <option key={country.code} value={country.code}>
                          {country.flag} {country.code}
                        </option>
                      ))}
                    </select>
                    <input
                      name="phoneNumber"
                      type="tel"
                      className={`flex-1 px-4 py-3 bg-gray-800/70 border ${
                        errors.phoneNumber ? 'border-red-500' : 'border-gray-700'
                      } rounded-lg text-white text-lg focus:outline-none transition-all duration-300 ${
                        language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                      }`}
                      onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                      onBlur={(e) => e.target.style.borderColor = errors.phoneNumber ? '#ef4444' : '#374151'}
                      dir="ltr"
                      placeholder={language === 'ar' ? 'رقم الجوال' : 'Phone number'}
                    />
                  </div>
                  {errors.phoneNumber && (
                    <p className={`text-red-400 text-sm mt-1 ${language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
                      {errors.phoneNumber}
                    </p>
                  )}
                </div>

                {/* Availability for BBBG 2.5.1 */}
                <div className="md:col-span-2">
                  <label className={`block text-white text-lg font-semibold mb-3 ${
                    language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                  }`}>
                    {language === 'ar' ? 'هل أنت متفرغ للمشاركة في 2.5.1؟' : 'Are you available to participate in 2.5.1?'}
                  </label>
                  <textarea
                    name="availability251"
                    className={`w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-none ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}
                    rows={3}
                    onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                    onBlur={(e) => e.target.style.borderColor = '#374151'}
                    dir={language === 'ar' ? 'rtl' : 'ltr'}
                    placeholder={language === 'ar' ? 'أدخل مدى توفرك للمشاركة' : 'Enter your availability'}
                  />
                </div>
              </div>

              <div className="flex justify-center mt-12">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleNextPart}
                  className={`px-12 py-5 gaming-gradient text-white font-bold text-xl rounded-lg transition-all duration-300 hover:shadow-lg ${
                    language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                  }`}
                  
                >
                  {language === 'ar' ? 'المتابعة للجزء الثاني' : 'Continue to Part Two'}
                </motion.button>
              </div>
              </motion.div>
            )}

            {/* Part 2: Survey Introduction */}
            {currentPart === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-12 border border-primary-pink/20 hover:border-primary-pink/40 transition-all duration-300"
              >
                <h2 className={`text-3xl font-bold text-white mb-12 text-center ${
                  language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                }`}>
                  {language === 'ar' ? 'الجزء الثاني: مقدمة الاستبيان' : 'Part Two: Survey Introduction'}
                </h2>

              <div className="space-y-8">
                {/* Gaming Relation */}
                <div>
                  <label className={`block text-white text-lg font-semibold mb-3 ${
                    language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                  }`}>
                    {language === 'ar' ? 'ما علاقتك بالألعاب؟ *' : 'What is your relationship with gaming? *'}
                  </label>
                  <textarea
                    name="gamingRelation"
                    className={`w-full px-4 py-3 bg-gray-800/70 border ${
                      errors.gamingRelation ? 'border-red-500' : 'border-gray-700'
                    } rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-none ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}
                    rows={4}
                    onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                    onBlur={(e) => e.target.style.borderColor = errors.gamingRelation ? '#ef4444' : '#374151'}
                    dir={language === 'ar' ? 'rtl' : 'ltr'}
                    placeholder={language === 'ar' ? 'اشرح علاقتك بالألعاب وتجربتك معها' : 'Explain your relationship with gaming and your experience'}
                  />
                  {errors.gamingRelation && (
                    <p className={`text-red-400 text-sm mt-1 ${language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
                      {errors.gamingRelation}
                    </p>
                  )}
                </div>

                {/* Gaming Events Attendance */}
                <div>
                  <label className={`block text-white text-lg font-semibold mb-3 ${
                    language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                  }`}>
                    {language === 'ar' ? 'هل حضرت أحداث ألعاب من قبل؟ *' : 'Have you attended gaming events before? *'}
                  </label>
                  <textarea
                    name="attendedGamingEvents"
                    className={`w-full px-4 py-3 bg-gray-800/70 border ${
                      errors.attendedGamingEvents ? 'border-red-500' : 'border-gray-700'
                    } rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-none ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}
                    rows={4}
                    onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                    onBlur={(e) => e.target.style.borderColor = errors.attendedGamingEvents ? '#ef4444' : '#374151'}
                    dir={language === 'ar' ? 'rtl' : 'ltr'}
                    placeholder={language === 'ar' ? 'اشرح تجربتك في حضور أحداث الألعاب، أو اكتب "لا" إذا لم تحضر من قبل' : 'Describe your experience attending gaming events, or write "No" if you haven\'t attended before'}
                  />
                  {errors.attendedGamingEvents && (
                    <p className={`text-red-400 text-sm mt-1 ${language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
                      {errors.attendedGamingEvents}
                    </p>
                  )}
                </div>

                {/* LinkedIn Profile */}
                <div>
                  <label className={`block text-white text-lg font-semibold mb-3 ${
                    language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                  }`}>
                    {language === 'ar' ? 'رابط ملفك الشخصي على LinkedIn' : 'LinkedIn Profile URL'}
                  </label>
                  <input
                    name="linkedinProfile"
                    type="url"
                    className={`w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none transition-all duration-300 ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}
                    onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                    onBlur={(e) => e.target.style.borderColor = '#374151'}
                    dir="ltr"
                    placeholder={language === 'ar' ? 'https://linkedin.com/in/username' : 'https://linkedin.com/in/username'}
                  />
                </div>

                {/* CV File Upload */}
                <div>
                  <label className={`block text-white text-lg font-semibold mb-3 ${
                    language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                  }`}>
                    {language === 'ar' ? 'رفع السيرة الذاتية (PDF)' : 'Upload CV (PDF)'}
                  </label>
                  <input
                    name="cvFile"
                    type="file"
                    accept=".pdf"
                    className={`w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none transition-all duration-300 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary-pink file:text-white hover:file:bg-primary-pink/80 ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}
                    onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                    onBlur={(e) => e.target.style.borderColor = '#374151'}
                  />
                  <p className={`text-gray-400 text-sm mt-1 ${language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
                    {language === 'ar' ? 'الحد الأقصى: 5MB' : 'Max size: 5MB'}
                  </p>
                </div>

                {/* Notes */}
                <div>
                  <label className={`block text-white text-lg font-semibold mb-3 ${
                    language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                  }`}>
                    {language === 'ar' ? 'ملاحظات إضافية' : 'Additional Notes'}
                  </label>
                  <textarea
                    name="notes"
                    className={`w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-none ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}
                    rows={4}
                    onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                    onBlur={(e) => e.target.style.borderColor = '#374151'}
                    dir={language === 'ar' ? 'rtl' : 'ltr'}
                    placeholder={language === 'ar' ? 'أي ملاحظات إضافية تود إضافتها' : 'Any additional notes you would like to add'}
                  />
                </div>
              </div>

              <div className="flex justify-between mt-12">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setCurrentPart(1)}
                  className={`px-8 py-4 bg-gray-700 text-white font-bold text-lg rounded-lg transition-all duration-300 hover:bg-gray-600 ${
                    language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                  }`}
                >
                  {language === 'ar' ? 'العودة للجزء الأول' : 'Back to Part One'}
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setCurrentPart(3)}
                  className={`px-8 py-4 gaming-gradient text-white font-bold text-lg rounded-lg transition-all duration-300 hover:shadow-lg ${
                    language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                  }`}
                >
                  {language === 'ar' ? 'المتابعة للجزء الثالث' : 'Continue to Part Three'}
                </motion.button>
              </div>
              </motion.div>
            )}

          {/* Part 3: Survey */}
          {currentPart === 3 && (
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-12 border border-primary-pink/20 hover:border-primary-pink/40 transition-all duration-300"
            >
              <h2 className={`text-3xl font-bold text-white mb-12 text-center ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}>
                {language === 'ar' ? 'الجزء الثالث: الاستبيان' : 'Part Three: Survey'}
              </h2>

              <div className="space-y-8">
                {/* Team Preferences Section */}
                <div className="border-b border-gray-700 pb-8">
                  <h3 className={`text-2xl font-bold text-white mb-6 ${
                    language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                  }`}>
                    {language === 'ar' ? 'أفضلياتك للفرق' : 'Team Preferences'}
                  </h3>

                  {/* First Choice */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    <div>
                      <label className={`block text-white text-lg font-semibold mb-3 ${
                        language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                      }`}>
                        {language === 'ar' ? 'الرغبة الأولى *' : 'First Choice *'}
                      </label>
                      <select
                        name="firstChoice"
                        value={firstChoice}
                        onChange={(e) => handleFirstChoiceChange(e.target.value)}
                        className={`w-full px-4 py-3 bg-gray-800/70 border ${
                          errors.firstChoice ? 'border-red-500' : 'border-gray-700'
                        } rounded-lg text-white text-lg focus:outline-none transition-all duration-300 ${
                          language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                        }`}
                        onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                        onBlur={(e) => e.target.style.borderColor = errors.firstChoice ? '#ef4444' : '#374151'}
                        dir={language === 'ar' ? 'rtl' : 'ltr'}
                      >
                        <option value="">
                          {language === 'ar' ? 'اختر الفريق' : 'Select Team'}
                        </option>
                        {getAvailableTeams('first').map((team, index) => (
                          <option key={index} value={team}>
                            {team}
                          </option>
                        ))}
                      </select>
                      {errors.firstChoice && (
                        <p className={`text-red-400 text-sm mt-1 ${language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
                          {errors.firstChoice}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className={`block text-white text-lg font-semibold mb-3 ${
                        language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                      }`}>
                        {language === 'ar' ? 
                          (firstChoice ? `لماذا اخترت فريق ${firstChoice}؟ *` : 'سبب الاختيار *') :
                          (firstChoice ? `Why did you choose ${firstChoice}? *` : 'Reason for choice *')
                        }
                      </label>
                      <textarea
                        name="firstChoiceReason"
                        className={`w-full px-4 py-3 bg-gray-800/70 border ${
                          errors.firstChoiceReason ? 'border-red-500' : 'border-gray-700'
                        } rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-none ${
                          language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                        }`}
                        rows={3}
                        onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                        onBlur={(e) => e.target.style.borderColor = errors.firstChoiceReason ? '#ef4444' : '#374151'}
                        dir={language === 'ar' ? 'rtl' : 'ltr'}
                        placeholder={language === 'ar' ? 'اشرح سبب اختيارك لهذا الفريق' : 'Explain why you chose this team'}
                      />
                      {errors.firstChoiceReason && (
                        <p className={`text-red-400 text-sm mt-1 ${language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
                          {errors.firstChoiceReason}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Second Choice */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    <div>
                      <label className={`block text-white text-lg font-semibold mb-3 ${
                        language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                      }`}>
                        {language === 'ar' ? 'الرغبة الثانية *' : 'Second Choice *'}
                      </label>
                      <select
                        name="secondChoice"
                        value={secondChoice}
                        onChange={(e) => handleSecondChoiceChange(e.target.value)}
                        className={`w-full px-4 py-3 bg-gray-800/70 border ${
                          errors.secondChoice ? 'border-red-500' : 'border-gray-700'
                        } rounded-lg text-white text-lg focus:outline-none transition-all duration-300 ${
                          language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                        }`}
                        onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                        onBlur={(e) => e.target.style.borderColor = errors.secondChoice ? '#ef4444' : '#374151'}
                        dir={language === 'ar' ? 'rtl' : 'ltr'}
                      >
                        <option value="">
                          {language === 'ar' ? 'اختر الفريق' : 'Select Team'}
                        </option>
                        {getAvailableTeams('second').map((team, index) => (
                          <option key={index} value={team}>
                            {team}
                          </option>
                        ))}
                      </select>
                      {errors.secondChoice && (
                        <p className={`text-red-400 text-sm mt-1 ${language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
                          {errors.secondChoice}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className={`block text-white text-lg font-semibold mb-3 ${
                        language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                      }`}>
                        {language === 'ar' ? 
                          (secondChoice ? `لماذا اخترت فريق ${secondChoice}؟ *` : 'سبب الاختيار *') :
                          (secondChoice ? `Why did you choose ${secondChoice}? *` : 'Reason for choice *')
                        }
                      </label>
                      <textarea
                        name="secondChoiceReason"
                        className={`w-full px-4 py-3 bg-gray-800/70 border ${
                          errors.secondChoiceReason ? 'border-red-500' : 'border-gray-700'
                        } rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-none ${
                          language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                        }`}
                        rows={3}
                        onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                        onBlur={(e) => e.target.style.borderColor = errors.secondChoiceReason ? '#ef4444' : '#374151'}
                        dir={language === 'ar' ? 'rtl' : 'ltr'}
                        placeholder={language === 'ar' ? 'اشرح سبب اختيارك لهذا الفريق' : 'Explain why you chose this team'}
                      />
                      {errors.secondChoiceReason && (
                        <p className={`text-red-400 text-sm mt-1 ${language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
                          {errors.secondChoiceReason}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Third Choice */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    <div>
                      <label className={`block text-white text-lg font-semibold mb-3 ${
                        language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                      }`}>
                        {language === 'ar' ? 'الرغبة الثالثة *' : 'Third Choice *'}
                      </label>
                      <select
                        name="thirdChoice"
                        value={thirdChoice}
                        onChange={(e) => handleThirdChoiceChange(e.target.value)}
                        className={`w-full px-4 py-3 bg-gray-800/70 border ${
                          errors.thirdChoice ? 'border-red-500' : 'border-gray-700'
                        } rounded-lg text-white text-lg focus:outline-none transition-all duration-300 ${
                          language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                        }`}
                        onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                        onBlur={(e) => e.target.style.borderColor = errors.thirdChoice ? '#ef4444' : '#374151'}
                        dir={language === 'ar' ? 'rtl' : 'ltr'}
                      >
                        <option value="">
                          {language === 'ar' ? 'اختر الفريق' : 'Select Team'}
                        </option>
                        {getAvailableTeams('third').map((team, index) => (
                          <option key={index} value={team}>
                            {team}
                          </option>
                        ))}
                      </select>
                      {errors.thirdChoice && (
                        <p className={`text-red-400 text-sm mt-1 ${language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
                          {errors.thirdChoice}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className={`block text-white text-lg font-semibold mb-3 ${
                        language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                      }`}>
                        {language === 'ar' ? 
                          (thirdChoice ? `لماذا اخترت فريق ${thirdChoice}؟ *` : 'سبب الاختيار *') :
                          (thirdChoice ? `Why did you choose ${thirdChoice}? *` : 'Reason for choice *')
                        }
                      </label>
                      <textarea
                        name="thirdChoiceReason"
                        className={`w-full px-4 py-3 bg-gray-800/70 border ${
                          errors.thirdChoiceReason ? 'border-red-500' : 'border-gray-700'
                        } rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-none ${
                          language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                        }`}
                        rows={3}
                        onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                        onBlur={(e) => e.target.style.borderColor = errors.thirdChoiceReason ? '#ef4444' : '#374151'}
                        dir={language === 'ar' ? 'rtl' : 'ltr'}
                        placeholder={language === 'ar' ? 'اشرح سبب اختيارك لهذا الفريق' : 'Explain why you chose this team'}
                      />
                      {errors.thirdChoiceReason && (
                        <p className={`text-red-400 text-sm mt-1 ${language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
                          {errors.thirdChoiceReason}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Current Team Status */}
                <div>
                  <label className={`block text-white text-lg font-semibold mb-3 ${
                    language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                  }`}>
                    {language === 'ar' ? 'هل أنت عضو في أي فريق حالياً؟ *' : 'Are you currently a member of any team? *'}
                  </label>
                  <select
                    name="currentTeamStatus"
                    value={currentTeamStatus}
                    onChange={(e) => handleTeamStatusChange(e.target.value)}
                    className={`w-full px-4 py-3 bg-gray-800/70 border ${
                      errors.currentTeamStatus ? 'border-red-500' : 'border-gray-700'
                    } rounded-lg text-white text-lg focus:outline-none transition-all duration-300 ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}
                    onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                    onBlur={(e) => e.target.style.borderColor = errors.currentTeamStatus ? '#ef4444' : '#374151'}
                    dir={language === 'ar' ? 'rtl' : 'ltr'}
                  >
                    <option value="">
                      {language === 'ar' ? 'اختر' : 'Select'}
                    </option>
                    {currentTeamOptions[language].map((option, index) => (
                      <option key={index} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.currentTeamStatus && (
                    <p className={`text-red-400 text-sm mt-1 ${language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
                      {errors.currentTeamStatus}
                    </p>
                  )}
                </div>

                {/* Follow-up question if user is currently in a team */}
                {((currentTeamStatus === 'نعم' && language === 'ar') || 
                  (currentTeamStatus === 'Yes' && language === 'en')) && (
                  <div>
                    <label className={`block text-white text-lg font-semibold mb-3 ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}>
                      {language === 'ar' ? 'ما هو الحدث ودورك فيه؟ *' : 'What is the event and your role in it? *'}
                    </label>
                    <textarea
                      name="currentEventAndRole"
                      className={`w-full px-4 py-3 bg-gray-800/70 border ${
                        errors.currentEventAndRole ? 'border-red-500' : 'border-gray-700'
                      } rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-none ${
                        language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                      }`}
                      rows={3}
                      onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                      onBlur={(e) => e.target.style.borderColor = errors.currentEventAndRole ? '#ef4444' : '#374151'}
                      dir={language === 'ar' ? 'rtl' : 'ltr'}
                      placeholder={language === 'ar' ? 'اشرح الحدث ودورك فيه' : 'Explain the event and your role in it'}
                    />
                    {errors.currentEventAndRole && (
                      <p className={`text-red-400 text-sm mt-1 ${language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
                        {errors.currentEventAndRole}
                      </p>
                    )}
                  </div>
                )}

                {/* Committee-specific questions */}
                {/* Tech Committee Questions */}
                {[firstChoice, secondChoice, thirdChoice].some(team => 
                  team === 'التقنية' || team === 'Tech'
                ) && (
                  <div className="border-t border-gray-700 pt-8">
                    <h3 className={`text-xl font-bold text-white mb-4 ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}>
                      {language === 'ar' ? 'أسئلة فريق التقنية' : 'Tech Team Questions'}
                    </h3>
                    
                    <div>
                      <label className={`block text-white text-lg font-semibold mb-3 ${
                        language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                      }`}>
                        {language === 'ar' ? 'ما اهتمامك وخبرتك في التقنية؟ *' : 'What is your interest and experience in technology? *'}
                      </label>
                      <textarea
                        name="techInterestAndExperience"
                        className={`w-full px-4 py-3 bg-gray-800/70 border ${
                          errors.techInterestAndExperience ? 'border-red-500' : 'border-gray-700'
                        } rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-none ${
                          language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                        }`}
                        rows={4}
                        onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                        onBlur={(e) => e.target.style.borderColor = errors.techInterestAndExperience ? '#ef4444' : '#374151'}
                        dir={language === 'ar' ? 'rtl' : 'ltr'}
                        placeholder={language === 'ar' ? 'اشرح اهتمامك وخبرتك في المجال التقني' : 'Explain your interest and experience in technology'}
                      />
                      {errors.techInterestAndExperience && (
                        <p className={`text-red-400 text-sm mt-1 ${language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
                          {errors.techInterestAndExperience}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* Marketing Committee Questions */}
                {[firstChoice, secondChoice, thirdChoice].some(team => 
                  team === 'التسويق والإعلام' || team === 'Marketing and Media'
                ) && (
                  <div className="border-t border-gray-700 pt-8">
                    <h3 className={`text-xl font-bold text-white mb-4 ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}>
                      {language === 'ar' ? 'أسئلة فريق التسويق والإعلام' : 'Marketing and Media Team Questions'}
                    </h3>
                    
                    <div className="space-y-6">
                      <div>
                        <label className={`block text-white text-lg font-semibold mb-3 ${
                          language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                        }`}>
                          {language === 'ar' ? 'ما الأدوات التسويقية التي تجيد استخدامها؟ *' : 'What marketing tools are you proficient in? *'}
                        </label>
                        <textarea
                          name="marketingTools"
                          className={`w-full px-4 py-3 bg-gray-800/70 border ${
                            errors.marketingTools ? 'border-red-500' : 'border-gray-700'
                          } rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-none ${
                            language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                          }`}
                          rows={3}
                          onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                          onBlur={(e) => e.target.style.borderColor = errors.marketingTools ? '#ef4444' : '#374151'}
                          dir={language === 'ar' ? 'rtl' : 'ltr'}
                          placeholder={language === 'ar' ? 'مثل: وسائل التواصل الاجتماعي، التصميم، إلخ' : 'e.g., Social media, design, etc.'}
                        />
                        {errors.marketingTools && (
                          <p className={`text-red-400 text-sm mt-1 ${language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
                            {errors.marketingTools}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className={`block text-white text-lg font-semibold mb-3 ${
                          language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                        }`}>
                          {language === 'ar' ? 'ما خبرتك في إنشاء المحتوى؟ *' : 'What is your experience in content creation? *'}
                        </label>
                        <textarea
                          name="contentCreationExperience"
                          className={`w-full px-4 py-3 bg-gray-800/70 border ${
                            errors.contentCreationExperience ? 'border-red-500' : 'border-gray-700'
                          } rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-none ${
                            language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                          }`}
                          rows={3}
                          onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                          onBlur={(e) => e.target.style.borderColor = errors.contentCreationExperience ? '#ef4444' : '#374151'}
                          dir={language === 'ar' ? 'rtl' : 'ltr'}
                          placeholder={language === 'ar' ? 'اشرح خبرتك في إنشاء المحتوى' : 'Explain your content creation experience'}
                        />
                        {errors.contentCreationExperience && (
                          <p className={`text-red-400 text-sm mt-1 ${language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
                            {errors.contentCreationExperience}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* PMO Committee Questions */}
                {[firstChoice, secondChoice, thirdChoice].some(team => 
                  team === 'مكتب إدارة المشروع' || team === 'Project Management Office'
                ) && (
                  <div className="border-t border-gray-700 pt-8">
                    <h3 className={`text-xl font-bold text-white mb-4 ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}>
                      {language === 'ar' ? 'أسئلة مكتب إدارة المشروع' : 'Project Management Office Questions'}
                    </h3>
                    
                    <div className="space-y-6">
                      <div>
                        <label className={`block text-white text-lg font-semibold mb-3 ${
                          language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                        }`}>
                          {language === 'ar' ? 'ما خبرتك في إدارة الفرق؟ *' : 'What is your experience in team management? *'}
                        </label>
                        <textarea
                          name="pmoTeamManagement"
                          className={`w-full px-4 py-3 bg-gray-800/70 border ${
                            errors.pmoTeamManagement ? 'border-red-500' : 'border-gray-700'
                          } rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-none ${
                            language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                          }`}
                          rows={3}
                          onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                          onBlur={(e) => e.target.style.borderColor = errors.pmoTeamManagement ? '#ef4444' : '#374151'}
                          dir={language === 'ar' ? 'rtl' : 'ltr'}
                          placeholder={language === 'ar' ? 'اشرح خبرتك في إدارة الفرق' : 'Explain your team management experience'}
                        />
                        {errors.pmoTeamManagement && (
                          <p className={`text-red-400 text-sm mt-1 ${language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
                            {errors.pmoTeamManagement}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className={`block text-white text-lg font-semibold mb-3 ${
                          language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                        }`}>
                          {language === 'ar' ? 'ما خبرتك في الإدارة المالية؟ *' : 'What is your experience in financial management? *'}
                        </label>
                        <textarea
                          name="pmoFinancialManagement"
                          className={`w-full px-4 py-3 bg-gray-800/70 border ${
                            errors.pmoFinancialManagement ? 'border-red-500' : 'border-gray-700'
                          } rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-none ${
                            language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                          }`}
                          rows={3}
                          onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                          onBlur={(e) => e.target.style.borderColor = errors.pmoFinancialManagement ? '#ef4444' : '#374151'}
                          dir={language === 'ar' ? 'rtl' : 'ltr'}
                          placeholder={language === 'ar' ? 'اشرح خبرتك في الإدارة المالية' : 'Explain your financial management experience'}
                        />
                        {errors.pmoFinancialManagement && (
                          <p className={`text-red-400 text-sm mt-1 ${language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
                            {errors.pmoFinancialManagement}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* PR Committee Questions */}
                {[firstChoice, secondChoice, thirdChoice].some(team => 
                  team === 'العلاقات العامة' || team === 'Public Relations'
                ) && (
                  <div className="border-t border-gray-700 pt-8">
                    <h3 className={`text-xl font-bold text-white mb-4 ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}>
                      {language === 'ar' ? 'أسئلة فريق العلاقات العامة' : 'Public Relations Team Questions'}
                    </h3>
                    
                    <div>
                      <label className={`block text-white text-lg font-semibold mb-3 ${
                        language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                      }`}>
                        {language === 'ar' ? 'ما هي علاقاتك وشبكة معارفك؟ *' : 'What are your connections and network? *'}
                      </label>
                      <textarea
                        name="prConnections"
                        className={`w-full px-4 py-3 bg-gray-800/70 border ${
                          errors.prConnections ? 'border-red-500' : 'border-gray-700'
                        } rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-none ${
                          language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                        }`}
                        rows={3}
                        onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                        onBlur={(e) => e.target.style.borderColor = errors.prConnections ? '#ef4444' : '#374151'}
                        dir={language === 'ar' ? 'rtl' : 'ltr'}
                        placeholder={language === 'ar' ? 'اشرح شبكة علاقاتك ومعارفك' : 'Explain your connections and network'}
                      />
                      {errors.prConnections && (
                        <p className={`text-red-400 text-sm mt-1 ${language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
                          {errors.prConnections}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* Logistics Committee Questions */}
                {[firstChoice, secondChoice, thirdChoice].some(team => 
                  team === 'العمليات واللوجستيات' || team === 'Operations and Logistics'
                ) && (
                  <div className="border-t border-gray-700 pt-8">
                    <h3 className={`text-xl font-bold text-white mb-4 ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}>
                      {language === 'ar' ? 'أسئلة فريق العمليات واللوجستيات' : 'Operations and Logistics Team Questions'}
                    </h3>
                    
                    <div className="space-y-6">
                      <div>
                        <label className={`block text-white text-lg font-semibold mb-3 ${
                          language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                        }`}>
                          {language === 'ar' ? 'ما خبرتك في تنظيم الفعاليات؟ *' : 'What is your experience in event organization? *'}
                        </label>
                        <textarea
                          name="logisticsEventExperience"
                          className={`w-full px-4 py-3 bg-gray-800/70 border ${
                            errors.logisticsEventExperience ? 'border-red-500' : 'border-gray-700'
                          } rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-none ${
                            language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                          }`}
                          rows={3}
                          onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                          onBlur={(e) => e.target.style.borderColor = errors.logisticsEventExperience ? '#ef4444' : '#374151'}
                          dir={language === 'ar' ? 'rtl' : 'ltr'}
                          placeholder={language === 'ar' ? 'اشرح خبرتك في تنظيم الفعاليات' : 'Explain your event organization experience'}
                        />
                        {errors.logisticsEventExperience && (
                          <p className={`text-red-400 text-sm mt-1 ${language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
                            {errors.logisticsEventExperience}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className={`block text-white text-lg font-semibold mb-3 ${
                          language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                        }`}>
                          {language === 'ar' ? 'كيف تقيم مهارات التواصل لديك؟ *' : 'How would you rate your communication skills? *'}
                        </label>
                        <textarea
                          name="logisticsCommunicationSkills"
                          className={`w-full px-4 py-3 bg-gray-800/70 border ${
                            errors.logisticsCommunicationSkills ? 'border-red-500' : 'border-gray-700'
                          } rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-none ${
                            language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                          }`}
                          rows={3}
                          onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                          onBlur={(e) => e.target.style.borderColor = errors.logisticsCommunicationSkills ? '#ef4444' : '#374151'}
                          dir={language === 'ar' ? 'rtl' : 'ltr'}
                          placeholder={language === 'ar' ? 'قيم مهاراتك في التواصل' : 'Rate your communication skills'}
                        />
                        {errors.logisticsCommunicationSkills && (
                          <p className={`text-red-400 text-sm mt-1 ${language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
                            {errors.logisticsCommunicationSkills}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Stage Committee Questions */}
                {[firstChoice, secondChoice, thirdChoice].some(team => 
                  team === 'المسابقات والمسرح' || team === 'Competition and Stage'
                ) && (
                  <div className="border-t border-gray-700 pt-8">
                    <h3 className={`text-xl font-bold text-white mb-4 ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}>
                      {language === 'ar' ? 'أسئلة فريق المسابقات والمسرح' : 'Competition and Stage Team Questions'}
                    </h3>
                    
                    <div>
                      <label className={`block text-white text-lg font-semibold mb-3 ${
                        language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                      }`}>
                        {language === 'ar' ? 'ما خبرتك في إدارة الفرق؟ *' : 'What is your experience in team management? *'}
                      </label>
                      <textarea
                        name="stageTeamManagement"
                        className={`w-full px-4 py-3 bg-gray-800/70 border ${
                          errors.stageTeamManagement ? 'border-red-500' : 'border-gray-700'
                        } rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-none ${
                          language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                        }`}
                        rows={3}
                        onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                        onBlur={(e) => e.target.style.borderColor = errors.stageTeamManagement ? '#ef4444' : '#374151'}
                        dir={language === 'ar' ? 'rtl' : 'ltr'}
                        placeholder={language === 'ar' ? 'اشرح خبرتك في إدارة الفرق' : 'Explain your team management experience'}
                      />
                      {errors.stageTeamManagement && (
                        <p className={`text-red-400 text-sm mt-1 ${language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
                          {errors.stageTeamManagement}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* Exhibitions Committee Questions */}
                {[firstChoice, secondChoice, thirdChoice].some(team => 
                  team === 'المعرض والفعاليات' || team === 'Exhibitions and Activities'
                ) && (
                  <div className="border-t border-gray-700 pt-8">
                    <h3 className={`text-xl font-bold text-white mb-4 ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}>
                      {language === 'ar' ? 'أسئلة فريق المعرض والفعاليات' : 'Exhibitions and Activities Team Questions'}
                    </h3>
                    
                    <div>
                      <label className={`block text-white text-lg font-semibold mb-3 ${
                        language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                      }`}>
                        {language === 'ar' ? 'ما خبرتك في المشاركة في الهاكاثون؟ *' : 'What is your experience in hackathon participation? *'}
                      </label>
                      <textarea
                        name="hackathonParticipation"
                        className={`w-full px-4 py-3 bg-gray-800/70 border ${
                          errors.hackathonParticipation ? 'border-red-500' : 'border-gray-700'
                        } rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-none ${
                          language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                        }`}
                        rows={3}
                        onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                        onBlur={(e) => e.target.style.borderColor = errors.hackathonParticipation ? '#ef4444' : '#374151'}
                        dir={language === 'ar' ? 'rtl' : 'ltr'}
                        placeholder={language === 'ar' ? 'اشرح خبرتك في المشاركة في الهاكاثون' : 'Explain your hackathon participation experience'}
                      />
                      {errors.hackathonParticipation && (
                        <p className={`text-red-400 text-sm mt-1 ${language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
                          {errors.hackathonParticipation}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex justify-between mt-12">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setCurrentPart(2)}
                  className={`px-8 py-4 bg-gray-700 text-white font-bold text-lg rounded-lg transition-all duration-300 hover:bg-gray-600 ${
                    language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                  }`}
                >
                  {language === 'ar' ? 'العودة للجزء الثاني' : 'Back to Part Two'}
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSubmit}
                  data-submit-button
                  className={`px-12 py-5 gaming-gradient text-white font-bold text-xl rounded-lg transition-all duration-300 hover:shadow-lg ${
                    language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                  }`}
                >
                  {language === 'ar' ? 'إرسال الطلب' : 'Submit Application'}
                </motion.button>
              </div>
            </motion.div>
          )}
          </form>
        </div>
      </div>
    </div>
  );
}

// Main component that provides the LanguageProvider
export default function RegistrationPage() {
  return (
    <LanguageProvider>
      <RegistrationFormContent />
    </LanguageProvider>
  );
}
