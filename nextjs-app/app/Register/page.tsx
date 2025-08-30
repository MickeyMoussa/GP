'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import MinimalNavBar from '../../components/MinimalNavBar';
import { LanguageProvider, useTranslation, useLanguage } from '../../hooks/useLanguage';
import BackgroundParticles from '@/components/BackgroundParticles';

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

// Team name mapping for dynamic questions
const teamNameMapping = {
  ar: {
    'التقنية': 'التقنية',
    'المعرض والفعاليات':'المعرض والفعاليات',
    'المسابقات والمسرح': 'المسابقات والمسرح',
    'مكتب إدارة المشروع': 'مكتب إدارة المشروع',
    'العمليات واللوجستيات': 'العمليات واللوجستيات',
    'العلاقات العامة': 'العلاقات العامة',
    'التسويق والإعلام': 'التسويق والإعلام'
  },
  en: {
    'Tech': 'Tech',
    'Exhibitions and Activities': 'Exhibitions and Activities',
    'Competition and Stage': 'Competition and Stage',
    'Project Management Offic': 'Project Management Offic',
    'Operations and Logistics': 'Operations and Logistics',
    'Public Relations': 'Public Relations',
    'Marketing and Media': 'Marketing and Media'
  }
};

// Gaming events attendance options
const gamingEventsOptions = {
  ar: ['نعم', 'لا'],
  en: ['Yes', 'No']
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
  const { t, language } = useTranslation();
  const router = useRouter();
  
  // Registration status - set to true to close registration
  const isRegistrationClosed = false;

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

  const [currentPart, setCurrentPart] = useState(1);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    universityLevel: '',
    gender: '',
    universityId: '',
    major: '',
    availability251: '',
    phoneNumber: '',
    countryCode: '+966', // Default to Saudi Arabia
    email: '',
    // Part 2 fields
    gamingRelation: '',
    attendedGamingEvents: '',
    firstChoice: '',
    firstChoiceReason: '',
    secondChoice: '',
    secondChoiceReason: '',
    thirdChoice: '',
    thirdChoiceReason: '',
    currentTeamStatus: '',
    currentEventAndRole: '', // New field for follow-up question
    linkedinProfile: '',
    resume: '',
    cvFile: null,
    notes: '',
    // Committee-specific questions
    techInterestAndExperience: '',
    marketingTools: '',
    contentCreationExperience: '',
    pmoTeamManagement: '',
    pmoFinancialManagement: '',
    prConnections: '',
    logisticsEventExperience: '',
    logisticsCommunicationSkills: '',
    stageTeamManagement: '',
    hackathonParticipation: ''
  });

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear related choices if team selection changes to prevent duplicates
    if (field === 'firstChoice') {
      if (formData.secondChoice === value) {
        setFormData(prevData => ({ ...prevData, secondChoice: '', secondChoiceReason: '' }));
      }
      if (formData.thirdChoice === value) {
        setFormData(prevData => ({ ...prevData, thirdChoice: '', thirdChoiceReason: '' }));
      }
    }
    if (field === 'secondChoice') {
      if (formData.thirdChoice === value) {
        setFormData(prevData => ({ ...prevData, thirdChoice: '', thirdChoiceReason: '' }));
      }
    }
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  // Handle file upload
  const handleFileChange = (file: File | null) => {
    setFormData(prev => ({ ...prev, cvFile: file }));
  };

  // Helper function to get available team options (excluding already selected ones)
  const getAvailableTeams = (currentChoice: 'first' | 'second' | 'third') => {
    const allTeams = teamOptions[language];
    const selectedTeams: string[] = [];
    
    if (currentChoice !== 'first' && formData.firstChoice) {
      selectedTeams.push(formData.firstChoice);
    }
    if (currentChoice !== 'second' && formData.secondChoice) {
      selectedTeams.push(formData.secondChoice);
    }
    if (currentChoice !== 'third' && formData.thirdChoice) {
      selectedTeams.push(formData.thirdChoice);
    }
    
    return allTeams.filter(team => !selectedTeams.includes(team));
  };

  // Helper function to get dynamic question text
  const getChoiceQuestionText = (choice: 'first' | 'second' | 'third', teamName: string) => {
    const choiceText = {
      first: 'الأولى',
      second: 'الثانية', 
      third: 'الثالثة'
    };
    
    if (teamName) {
      return `لماذا اخترت لجنة ${teamName} كرغبة ${choiceText[choice]}؟`;
    } else {
      return `لماذا اخترت هذا كرغبة ${choiceText[choice]}؟`;
    }
  };

  // Validation for Part 1 (Personal Information)
  const validatePart1 = (): boolean => {
    const newErrors: ValidationErrors = {};

    // Required field validation
    if (!formData.firstName.trim()) {
      newErrors.firstName = language === 'ar' ? 'الاسم الأول مطلوب' : 'First name is required';
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = language === 'ar' ? 'الاسم الأخير مطلوب' : 'Last name is required';
    }
    if (!formData.universityLevel) {
      newErrors.universityLevel = language === 'ar' ? 'المستوى الجامعي مطلوب' : 'University level is required';
    }
    if (!formData.gender) {
      newErrors.gender = language === 'ar' ? 'الجنس مطلوب' : 'Gender is required';
    }
    if (!formData.major.trim()) {
      newErrors.major = language === 'ar' ? 'التخصص مطلوب' : 'Major is required';
    }

    // University ID validation (must be exactly 9 digits)
    if (!formData.universityId.trim()) {
      newErrors.universityId = language === 'ar' ? 'الرقم الجامعي مطلوب' : 'University ID is required';
    } else if (!validateUniversityId(formData.universityId)) {
      newErrors.universityId = language === 'ar' ? 'الرقم الجامعي يجب أن يكون 9 أرقام' : 'University ID must be exactly 9 digits';
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = language === 'ar' ? 'الإيميل مطلوب' : 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = language === 'ar' ? 'الإيميل غير صحيح' : 'Please enter a valid email address';
    }

    // Phone number validation
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = language === 'ar' ? 'رقم الجوال مطلوب' : 'Phone number is required';
    } else if (!validatePhoneNumber(formData.phoneNumber)) {
      newErrors.phoneNumber = language === 'ar' ? 'رقم الجوال غير صحيح' : 'Please enter a valid phone number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Validation for Part 3 (Survey)
  const validatePart3 = (): boolean => {
    const newErrors: ValidationErrors = {};

    // Gaming relation - required
    if (!formData.gamingRelation.trim()) {
      newErrors.gamingRelation = language === 'ar' ? 'يرجى تعبئة هذا الحقل' : 'This field is required';
    }

    // Gaming events attendance - required
    if (!formData.attendedGamingEvents.trim()) {
      newErrors.attendedGamingEvents = language === 'ar' ? 'يرجى تعبئة هذا الحقل' : 'This field is required';
    }

    // Team choices - required
    if (!formData.firstChoice) {
      newErrors.firstChoice = language === 'ar' ? 'يرجى اختيار الرغبة الأولى' : 'First choice is required';
    }
    if (!formData.firstChoiceReason.trim()) {
      newErrors.firstChoiceReason = language === 'ar' ? 'يرجى توضيح سبب الاختيار' : 'Please explain your choice';
    }

    if (!formData.secondChoice) {
      newErrors.secondChoice = language === 'ar' ? 'يرجى اختيار الرغبة الثانية' : 'Second choice is required';
    }
    if (!formData.secondChoiceReason.trim()) {
      newErrors.secondChoiceReason = language === 'ar' ? 'يرجى توضيح سبب الاختيار' : 'Please explain your choice';
    }

    if (!formData.thirdChoice) {
      newErrors.thirdChoice = language === 'ar' ? 'يرجى اختيار الرغبة الثالثة' : 'Third choice is required';
    }
    if (!formData.thirdChoiceReason.trim()) {
      newErrors.thirdChoiceReason = language === 'ar' ? 'يرجى توضيح سبب الاختيار' : 'Please explain your choice';
    }

    // Current team status - required
    if (!formData.currentTeamStatus) {
      newErrors.currentTeamStatus = language === 'ar' ? 'يرجى تعبئة هذا الحقل' : 'This field is required';
    }

    // If user answered "Yes" to current team status, follow-up question is required
    if ((formData.currentTeamStatus === 'نعم' && language === 'ar') || 
        (formData.currentTeamStatus === 'Yes' && language === 'en')) {
      if (!formData.currentEventAndRole.trim()) {
        newErrors.currentEventAndRole = language === 'ar' ? 'يرجى توضيح الحدث والدور' : 'Please specify the event and role';
      }
    }

    // Committee-specific validations
    const selectedTeams = [formData.firstChoice, formData.secondChoice, formData.thirdChoice];

    // Tech committee questions
    if (selectedTeams.some(team => team === 'التقنية' || team === 'Tech')) {
      if (!formData.techInterestAndExperience.trim()) {
        newErrors.techInterestAndExperience = language === 'ar' ? 'يرجى تعبئة هذا الحقل' : 'This field is required';
      }
    }

    // Marketing committee questions
    if (selectedTeams.some(team => team === 'التسويق والإعلام' || team === 'Marketing and Media')) {
      if (!formData.marketingTools.trim()) {
        newErrors.marketingTools = language === 'ar' ? 'يرجى تعبئة هذا الحقل' : 'This field is required';
      }
      if (!formData.contentCreationExperience.trim()) {
        newErrors.contentCreationExperience = language === 'ar' ? 'يرجى تعبئة هذا الحقل' : 'This field is required';
      }
    }

    // PMO committee questions
    if (selectedTeams.some(team => team === 'مكتب إدارة المشروع' || team === 'Project Management Office')) {
      if (!formData.pmoTeamManagement.trim()) {
        newErrors.pmoTeamManagement = language === 'ar' ? 'يرجى تعبئة هذا الحقل' : 'This field is required';
      }
      if (!formData.pmoFinancialManagement.trim()) {
        newErrors.pmoFinancialManagement = language === 'ar' ? 'يرجى تعبئة هذا الحقل' : 'This field is required';
      }
    }

    // PR committee questions
    if (selectedTeams.some(team => team === 'العلاقات العامة' || team === 'Public Relations')) {
      if (!formData.prConnections.trim()) {
        newErrors.prConnections = language === 'ar' ? 'يرجى تعبئة هذا الحقل' : 'This field is required';
      }
    }

    // Logistics committee questions
    if (selectedTeams.some(team => team === 'العمليات واللوجستيات' || team === 'Operations and Logistics')) {
      if (!formData.logisticsEventExperience.trim()) {
        newErrors.logisticsEventExperience = language === 'ar' ? 'يرجى تعبئة هذا الحقل' : 'This field is required';
      }
      if (!formData.logisticsCommunicationSkills.trim()) {
        newErrors.logisticsCommunicationSkills = language === 'ar' ? 'يرجى تعبئة هذا الحقل' : 'This field is required';
      }
    }

    // Stage committee questions
    if (selectedTeams.some(team => team === 'المسابقات والمسرح' || team === 'Competition and Stage')) {
      if (!formData.stageTeamManagement.trim()) {
        newErrors.stageTeamManagement = language === 'ar' ? 'يرجى تعبئة هذا الحقل' : 'This field is required';
      }
    }

    // Exhibitions committee questions
    if (selectedTeams.some(team => team === 'المعرض والفعاليات' || team === 'Exhibitions and Activities')) {
      if (!formData.hackathonParticipation.trim()) {
        newErrors.hackathonParticipation = language === 'ar' ? 'يرجى تعبئة هذا الحقل' : 'This field is required';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateForm = validatePart1;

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
    if (!formData.firstChoice && !formData.secondChoice && !formData.thirdChoice) {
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
      submitData.append('firstName', formData.firstName.trim());
      submitData.append('lastName', formData.lastName.trim());
      submitData.append('universityLevel', formData.universityLevel);
      submitData.append('gender', formData.gender);
      submitData.append('universityId', formData.universityId);
      submitData.append('major', formData.major.trim());
      submitData.append('availability251', formData.availability251.trim());
      submitData.append('phoneNumber', formData.phoneNumber.trim());
      submitData.append('countryCode', formData.countryCode);
      submitData.append('email', formData.email.toLowerCase().trim());
      submitData.append('gamingRelation', formData.gamingRelation.trim());
      submitData.append('attendedGamingEvents', formData.attendedGamingEvents.trim());
      submitData.append('firstChoice', formData.firstChoice);
      submitData.append('firstChoiceReason', formData.firstChoiceReason.trim());
      submitData.append('secondChoice', formData.secondChoice);
      submitData.append('secondChoiceReason', formData.secondChoiceReason.trim());
      submitData.append('thirdChoice', formData.thirdChoice);
      submitData.append('thirdChoiceReason', formData.thirdChoiceReason.trim());
      submitData.append('currentTeamStatus', formData.currentTeamStatus);
      submitData.append('currentEventAndRole', formData.currentEventAndRole.trim());
      submitData.append('linkedinProfile', formData.linkedinProfile.trim());
      submitData.append('resume', formData.resume.trim());
      submitData.append('notes', formData.notes.trim());
      
      // Add committee-specific questions
      submitData.append('techInterestAndExperience', formData.techInterestAndExperience.trim());
      submitData.append('marketingTools', formData.marketingTools.trim());
      submitData.append('contentCreationExperience', formData.contentCreationExperience.trim());
      submitData.append('pmoTeamManagement', formData.pmoTeamManagement.trim());
      submitData.append('pmoFinancialManagement', formData.pmoFinancialManagement.trim());
      submitData.append('prConnections', formData.prConnections.trim());
      submitData.append('logisticsEventExperience', formData.logisticsEventExperience.trim());
      submitData.append('logisticsCommunicationSkills', formData.logisticsCommunicationSkills.trim());
      submitData.append('stageTeamManagement', formData.stageTeamManagement.trim());
      submitData.append('hackathonParticipation', formData.hackathonParticipation.trim());
      
      // Add CV file if present
      if (formData.cvFile) {
        submitData.append('cvFile', formData.cvFile);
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
      <BackgroundParticles />
      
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
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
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

                {/* ...existing form fields... */}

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

          {/* ...existing Part 2 and Part 3 components... */}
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