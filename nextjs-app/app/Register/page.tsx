'use client';

import { useState } from 'react';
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

                {/* Last Name */}
                <div>
                  <label className={`block text-white text-lg font-semibold mb-3 ${
                    language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                  }`}>
                    {language === 'ar' ? 'اسمك الأخير *' : 'Last Name *'}
                  </label>
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    className={`w-full px-4 py-3 bg-gray-800/70 border ${
                      errors.lastName ? 'border-red-500' : 'border-gray-700'
                    } rounded-lg text-white text-lg focus:outline-none focus:ring-2 focus:ring-primary-pink focus:border-primary-pink transition-all duration-300 ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}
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
                    {language === 'ar' ? 'مستواك الجامعي *' : 'University Level *'}
                  </label>
                  <select
                    value={formData.universityLevel}
                    onChange={(e) => handleInputChange('universityLevel', e.target.value)}
                    className={`w-full px-4 py-3 bg-gray-800/70 border ${
                      errors.universityLevel ? 'border-red-500' : 'border-gray-700'
                    } rounded-lg text-white text-lg focus:outline-none focus:ring-2 focus:ring-primary-pink focus:border-primary-pink transition-all duration-300 ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}
                    dir={language === 'ar' ? 'rtl' : 'ltr'}
                  >
                    <option value="">{language === 'ar' ? 'اختر المستوى' : 'Select Level'}</option>
                    {universityLevels[language].map((level, index) => (
                      <option key={index} value={level}>{level}</option>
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
                    {language === 'ar' ? 'جنسك *' : 'Gender *'}
                  </label>
                  <select
                    value={formData.gender}
                    onChange={(e) => handleInputChange('gender', e.target.value)}
                    className={`w-full px-4 py-3 bg-gray-800/70 border ${
                      errors.gender ? 'border-red-500' : 'border-gray-700'
                    } rounded-lg text-white text-lg focus:outline-none focus:ring-2 focus:ring-primary-pink focus:border-primary-pink transition-all duration-300 ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}
                    dir={language === 'ar' ? 'rtl' : 'ltr'}
                  >
                    <option value="">{language === 'ar' ? 'اختر الجنس' : 'Select Gender'}</option>
                    {genderOptions[language].map((gender, index) => (
                      <option key={index} value={gender}>{gender}</option>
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
                    {language === 'ar' ? 'رقمك الجامعي *' : 'University ID *'}
                  </label>
                  <input
                    type="text"
                    value={formData.universityId}
                    onChange={(e) => {
                      // Only allow numbers and limit to 9 digits
                      const value = e.target.value.replace(/\D/g, '').slice(0, 9);
                      handleInputChange('universityId', value);
                    }}
                    className={`w-full px-4 py-3 bg-gray-800/70 border ${
                      errors.universityId ? 'border-red-500' : 'border-gray-700'
                    } rounded-lg text-white text-lg focus:outline-none focus:ring-2 focus:ring-primary-pink focus:border-primary-pink transition-all duration-300 ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}
                    dir={language === 'ar' ? 'rtl' : 'ltr'}
                    placeholder={language === 'ar' ? 'أدخل رقمك الجامعي' : 'Enter your university ID'}
                    maxLength={9}
                  />
                  <p className={`text-gray-400 text-xs mt-1 ${language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
                    {formData.universityId.length}/9 {language === 'ar' ? 'أرقام' : 'digits'}
                  </p>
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
                    {language === 'ar' ? 'تخصصك *' : 'Your Major *'}
                  </label>
                  <input
                    type="text"
                    value={formData.major}
                    onChange={(e) => handleInputChange('major', e.target.value)}
                    className={`w-full px-4 py-3 bg-gray-800/70 border ${
                      errors.major ? 'border-red-500' : 'border-gray-700'
                    } rounded-lg text-white text-lg focus:outline-none focus:ring-2 focus:ring-primary-pink focus:border-primary-pink transition-all duration-300 ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}
                    dir={language === 'ar' ? 'rtl' : 'ltr'}
                    placeholder={language === 'ar' ? 'أدخل تخصصك (مثال: SWE, ITD)' : 'Enter your major (e.g., SWE, ITD)'}
                  />
                  {errors.major && (
                    <p className={`text-red-400 text-sm mt-1 ${language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
                      {errors.major}
                    </p>
                  )}
                </div>

                {/* Availability 251 */}
                <div className="md:col-span-2">
                  <label className={`block text-white text-lg font-semibold mb-3 ${
                    language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                  }`}>
                    {language === 'ar' ? 'التفرغ 251' : 'Availability 251'}
                  </label>
                  <textarea
                    value={formData.availability251}
                    onChange={(e) => handleInputChange('availability251', e.target.value)}
                    rows={4}
                    className={`w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none focus:ring-2 focus:ring-primary-pink focus:border-primary-pink transition-all duration-300 resize-vertical ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}
                    dir={language === 'ar' ? 'rtl' : 'ltr'}
                    placeholder={language === 'ar' ? 'أدخل تفاصيل التفرغ' : 'Enter availability details'}
                  />
                </div>

                {/* Phone Number with Country Code */}
                <div>
                  <label className={`block text-white text-lg font-semibold mb-3 ${
                    language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                  }`}>
                    {language === 'ar' ? 'رقم الجوال *' : 'Phone Number *'}
                  </label>
                  <div className={`flex flex-col sm:flex-row gap-2 ${language === 'ar' ? 'sm:flex-row-reverse' : ''}`}>
                    {/* Country Code Selector */}
                    <select
                      value={formData.countryCode}
                      onChange={(e) => handleInputChange('countryCode', e.target.value)}
                      className={`w-full sm:w-auto px-3 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none focus:ring-2 focus:ring-primary-pink focus:border-primary-pink transition-all duration-300 ${
                        language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                      }`}
                      style={{ minWidth: '120px' }}
                    >
                      {countryCodes.map((country, index) => (
                        <option key={index} value={country.code}>
                          {country.flag} {country.code}
                        </option>
                      ))}
                    </select>
                    
                    {/* Phone Number Input */}
                    <input
                      type="tel"
                      value={formData.phoneNumber}
                      onChange={(e) => {
                        // Allow only numbers, spaces, and dashes
                        const value = e.target.value.replace(/[^\d\s-]/g, '');
                        handleInputChange('phoneNumber', value);
                      }}
                      className={`w-full sm:flex-1 px-4 py-3 bg-gray-800/70 border ${
                        errors.phoneNumber ? 'border-red-500' : 'border-gray-700'
                      } rounded-lg text-white text-lg focus:outline-none focus:ring-2 focus:ring-primary-pink focus:border-primary-pink transition-all duration-300 ${
                        language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                      }`}
                      dir="ltr"
                      placeholder={language === 'ar' ? 'أدخل رقم الجوال' : 'Enter phone number'}
                    />
                  </div>
                  {errors.phoneNumber && (
                    <p className={`text-red-400 text-sm mt-1 ${language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
                      {errors.phoneNumber}
                    </p>
                  )}
                  <p className={`text-gray-400 text-xs mt-1 ${language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
                    {language === 'ar' ? 'مثال: 50 123 4567' : 'Example: 50 123 4567'}
                  </p>
                </div>

                {/* Email */}
                <div>
                  <label className={`block text-white text-lg font-semibold mb-3 ${
                    language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                  }`}>
                    {language === 'ar' ? 'الإيميل الشخصي *' : 'Personal Email *'}
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value.toLowerCase())}
                    className={`w-full px-4 py-3 bg-gray-800/70 border ${
                      errors.email ? 'border-red-500' : 'border-gray-700'
                    } rounded-lg text-white text-lg focus:outline-none focus:ring-2 focus:ring-primary-pink focus:border-primary-pink transition-all duration-300 font-sinter text-left`}
                    dir="ltr"
                    placeholder="example@email.com"
                  />
                  {errors.email && (
                    <p className={`text-red-400 text-sm mt-1 ${language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
                      {errors.email}
                    </p>
                  )}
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
                {language === 'ar' ? 'الجزء الثاني: معلومات التفضيلات والخبرات' : 'Part Two: Preferences and Experience Information'}
              </h2>

              <div className={`bg-gray-800/50 rounded-2xl p-6 border border-accent-cyan/20 text-white leading-relaxed text-lg ${
                language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
              }`} dir={language === 'ar' ? 'rtl' : 'ltr'}>
                {language === 'ar' ? (
                  <>
                    <p className="mb-6">
                      المرحلة التالية تحتوي على استبيان يتمحور على تفضيلاتك فيما يخص مجالات الحدث التي تريد العمل عليها، مع وجود اسئلة تهتم بالخبرات والاهتمامات, علما بأن آلية القبول لن تقتصر على هذه المعلومات فحسب, بل هي مجرد جزء من عدة اجزاء في عملية القبول.
                    </p>
                    
                    <p className="mb-6">
                      عدم توافر خبرات للفرد لا يعني عدم وجود مكان له في قيمنق+, رؤيتنا تكمن في اعطاء الفرصة للنجوم أن تشع وتسطع, الاهتمام والاستعدادية لخوض التجربة أسباب كافية لجعل فريق قيمنق+ يثق بانك الشخص الذي نبحث عنه.
                    </p>
                    
                    <p className="mb-4">
                      لمعرفة تفاصيل أكثر حول كل لجنة وفرقها ومهامها عبر الرابط:
                    </p>
                  </>
                ) : (
                  <>
                    <p className="mb-6">
                      The next stage contains a survey that focuses on your preferences regarding the event areas you want to work on, along with questions about your experiences and interests. Please note that the acceptance process will not be limited to this information alone, but it is just one part of several components in the acceptance process.
                    </p>
                    
                    <p className="mb-6">
                      Lack of experience does not mean there is no place for you in Gaming+. Our vision is to give stars the opportunity to shine and sparkle. Interest and readiness to take on the experience are sufficient reasons to make the Gaming+ team trust that you are the person we are looking for.
                    </p>
                    
                    <p className="mb-4">
                      For more details about each committee, its teams, and tasks, visit the link:
                    </p>
                  </>
                )}
                
                <a 
                  href="https://cutt.ly/6rzHUWcA" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-accent-cyan hover:text-primary-pink transition-colors duration-300 underline break-all"
                >
                  https://cutt.ly/6rzHUWcA
                </a>
              </div>

              <div className="flex flex-col sm:flex-row justify-center items-center mt-12 gap-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setCurrentPart(1)}
                  className={`w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-gray-700 hover:bg-gray-600 text-white font-bold text-lg rounded-lg transition-all duration-300 ${
                    language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                  }`}
                >
                  {language === 'ar' ? 'العودة للجزء الأول' : 'Back to Part One'}
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setCurrentPart(3)}
                  className={`w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 gaming-gradient text-white font-bold text-lg sm:text-xl rounded-lg transition-all duration-300 hover:shadow-lg ${
                    language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                  }`}
                >
                  {language === 'ar' ? 'المتابعة للاستبيان' : 'Continue to Survey'}
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* Part 3: Survey Form */}
          {currentPart === 3 && (
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-12 border border-accent-green/20 hover:border-accent-green/40 transition-all duration-300"
            >
              <h2 className={`text-3xl font-bold text-white mb-12 text-center ${
                language === 'ar' ? 'font-mokhtar' : 'font-sinter'
              }`}>
                {language === 'ar' ? 'الجزء الثالث: الاستبيان' : 'Part Three: Survey'}
              </h2>

              <div className="grid grid-cols-1 gap-8">
                {/* Gaming Relation */}
                <div>
                  <label className={`block text-white text-lg font-semibold mb-3 ${
                    language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                  }`}>
                    {language === 'ar' ? 'تحدث عن علاقتك بمجال القيمنق' : 'Tell us about your relationship with gaming'}
                  </label>
                  <textarea
                    value={formData.gamingRelation}
                    onChange={(e) => handleInputChange('gamingRelation', e.target.value)}
                    rows={4}
                    className={`w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-vertical ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}
                    style={{
                      borderColor: '#374151'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                    onBlur={(e) => e.target.style.borderColor = '#374151'}
                    dir={language === 'ar' ? 'rtl' : 'ltr'}
                    placeholder={language === 'ar' ? 'اكتب عن تجربتك وعلاقتك بمجال الألعاب...' : 'Write about your experience and relationship with gaming...'}
                  />
                </div>

                {/* Gaming Events Attendance */}
                <div>
                  <label className={`block text-white text-lg font-semibold mb-3 ${
                    language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                  }`}>
                    {language === 'ar' ? 'هل قد حضرت من قبل فعاليات متعلقة بمجال القيمنق؟' : 'Have you previously attended gaming-related events?'}
                  </label>
                <textarea
                    value={formData.attendedGamingEvents}
                    onChange={(e) => handleInputChange('attendedGamingEvents', e.target.value)}
                    rows={4}
                    className={`w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-vertical ${
                        language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}
                    style={{
                        borderColor: '#374151'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                    onBlur={(e) => e.target.style.borderColor = '#374151'}
                    dir={language === 'ar' ? 'rtl' : 'ltr'}
                    placeholder={language === 'ar' ? 'اكتب عن تجربتك في حضور فعاليات الألعاب...' : 'Write about your experience attending gaming events...'}
                />
                </div>

                {/* First Choice */}
                <div>
                  <label className={`block text-white text-lg font-semibold mb-3 ${
                    language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                  }`}>
                    {language === 'ar' ? 'الفريق الي تبي تنظم له كرغبة اولى' : 'Team you want to organize for as first choice'}
                  </label>
                  <select
                    value={formData.firstChoice}
                    onChange={(e) => handleInputChange('firstChoice', e.target.value)}
                    className={`w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none transition-all duration-300 ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}
                    style={{
                      borderColor: '#374151'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                    onBlur={(e) => e.target.style.borderColor = '#374151'}
                    dir={language === 'ar' ? 'rtl' : 'ltr'}
                  >
                    <option value="">{language === 'ar' ? 'اختر الفريق' : 'Select Team'}</option>
                    {getAvailableTeams('first').map((team, index) => (
                      <option key={index} value={team}>{team}</option>
                    ))}
                  </select>
                </div>

                {/* First Choice Reason */}
                <div>
                  <label className={`block text-white text-lg font-semibold mb-3 ${
                    language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                  }`}>
                    {language === 'ar' ? 
                      getChoiceQuestionText('first', formData.firstChoice) :
                      `Why did you choose ${formData.firstChoice || 'this team'} as your first choice?`
                    }
                  </label>
                  <textarea
                    value={formData.firstChoiceReason}
                    onChange={(e) => handleInputChange('firstChoiceReason', e.target.value)}
                    rows={3}
                    className={`w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-vertical ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}
                    style={{
                      borderColor: '#374151'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                    onBlur={(e) => e.target.style.borderColor = '#374151'}
                    dir={language === 'ar' ? 'rtl' : 'ltr'}
                    placeholder={language === 'ar' ? 'اشرح سبب اختيارك لهذا الفريق...' : 'Explain why you chose this team...'}
                  />
                </div>

                {/* Second Choice */}
                <div>
                  <label className={`block text-white text-lg font-semibold mb-3 ${
                    language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                  }`}>
                    {language === 'ar' ? 'الفريق الي تبي تنظم له كرغبة ثانية' : 'Team you want to organize for as second choice'}
                  </label>
                  <select
                    value={formData.secondChoice}
                    onChange={(e) => handleInputChange('secondChoice', e.target.value)}
                    className={`w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none transition-all duration-300 ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}
                    style={{
                      borderColor: '#374151'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                    onBlur={(e) => e.target.style.borderColor = '#374151'}
                    dir={language === 'ar' ? 'rtl' : 'ltr'}
                  >
                    <option value="">{language === 'ar' ? 'اختر الفريق' : 'Select Team'}</option>
                    {getAvailableTeams('second').map((team, index) => (
                      <option key={index} value={team}>{team}</option>
                    ))}
                  </select>
                </div>

                {/* Second Choice Reason */}
                <div>
                  <label className={`block text-white text-lg font-semibold mb-3 ${
                    language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                  }`}>
                    {language === 'ar' ? 
                      getChoiceQuestionText('second', formData.secondChoice) :
                      `Why did you choose ${formData.secondChoice || 'this team'} as your second choice?`
                    }
                  </label>
                  <textarea
                    value={formData.secondChoiceReason}
                    onChange={(e) => handleInputChange('secondChoiceReason', e.target.value)}
                    rows={3}
                    className={`w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-vertical ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}
                    style={{
                      borderColor: '#374151'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                    onBlur={(e) => e.target.style.borderColor = '#374151'}
                    dir={language === 'ar' ? 'rtl' : 'ltr'}
                    placeholder={language === 'ar' ? 'اشرح سبب اختيارك لهذا الفريق...' : 'Explain why you chose this team...'}
                  />
                </div>

                {/* Third Choice */}
                <div>
                  <label className={`block text-white text-lg font-semibold mb-3 ${
                    language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                  }`}>
                    {language === 'ar' ? 'الفريق الي تبي تنظم له كرغبة ثالثة' : 'Team you want to organize for as third choice'}
                  </label>
                  <select
                    value={formData.thirdChoice}
                    onChange={(e) => handleInputChange('thirdChoice', e.target.value)}
                    className={`w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none transition-all duration-300 ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}
                    style={{
                      borderColor: '#374151'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                    onBlur={(e) => e.target.style.borderColor = '#374151'}
                    dir={language === 'ar' ? 'rtl' : 'ltr'}
                  >
                    <option value="">{language === 'ar' ? 'اختر الفريق' : 'Select Team'}</option>
                    {getAvailableTeams('third').map((team, index) => (
                      <option key={index} value={team}>{team}</option>
                    ))}
                  </select>
                </div>

                {/* Third Choice Reason */}
                <div>
                  <label className={`block text-white text-lg font-semibold mb-3 ${
                    language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                  }`}>
                    {language === 'ar' ? 
                      getChoiceQuestionText('third', formData.thirdChoice) :
                      `Why did you choose ${formData.thirdChoice || 'this team'} as your third choice?`
                    }
                  </label>
                  <textarea
                    value={formData.thirdChoiceReason}
                    onChange={(e) => handleInputChange('thirdChoiceReason', e.target.value)}
                    rows={3}
                    className={`w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-vertical ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}
                    style={{
                      borderColor: '#374151'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                    onBlur={(e) => e.target.style.borderColor = '#374151'}
                    dir={language === 'ar' ? 'rtl' : 'ltr'}
                    placeholder={language === 'ar' ? 'اشرح سبب اختيارك لهذا الفريق...' : 'Explain why you chose this team...'}
                  />
                </div>

                {/* Current Team Status */}
                <div>
                  <label className={`block text-white text-lg font-semibold mb-3 ${
                    language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                  }`}>
                    {language === 'ar' ? 'هل انت حاليا ضمن فريق لحدث اخر او لا ؟' : 'Are you currently part of a team for another event?'}
                  </label>
                  <select
                    value={formData.currentTeamStatus}
                    onChange={(e) => handleInputChange('currentTeamStatus', e.target.value)}
                    className={`w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none transition-all duration-300 ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}
                    style={{
                      borderColor: '#374151'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                    onBlur={(e) => e.target.style.borderColor = '#374151'}
                    dir={language === 'ar' ? 'rtl' : 'ltr'}
                  >
                    <option value="">{language === 'ar' ? 'اختر الإجابة' : 'Select Answer'}</option>
                    {currentTeamOptions[language].map((option, index) => (
                      <option key={index} value={option}>{option}</option>
                    ))}
                  </select>
                </div>

                {/* Follow-up question when user selects "Yes" for current team status */}
                {((formData.currentTeamStatus === 'نعم' && language === 'ar') || 
                  (formData.currentTeamStatus === 'Yes' && language === 'en')) && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <label className={`block text-white text-lg font-semibold mb-3 ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}>
                      {language === 'ar' ? 'ما هو الحدث والدور الخاص بك؟' : 'What is the event and your role?'}
                    </label>
                    <textarea
                      value={formData.currentEventAndRole}
                      onChange={(e) => handleInputChange('currentEventAndRole', e.target.value)}
                      rows={3}
                      className={`w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-vertical ${
                        language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                      }`}
                      style={{
                        borderColor: '#374151'
                      }}
                      onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                      onBlur={(e) => e.target.style.borderColor = '#374151'}
                      dir={language === 'ar' ? 'rtl' : 'ltr'}
                      placeholder={language === 'ar' ? 'اكتب اسم الحدث ودورك فيه...' : 'Write the event name and your role in it...'}
                    />
                  </motion.div>
                )}

                {/* LinkedIn Profile */}
                <div>
                  <label className={`block text-white text-lg font-semibold mb-3 ${
                    language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                  }`}>
                    {language === 'ar' ? 'حساب LinkedIn (اختياري)' : 'LinkedIn Profile (Optional)'}
                  </label>
                  <input
                    type="url"
                    value={formData.linkedinProfile}
                    onChange={(e) => handleInputChange('linkedinProfile', e.target.value)}
                    className={`w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none transition-all duration-300 font-sinter text-left`}
                    style={{
                      borderColor: '#374151'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                    onBlur={(e) => e.target.style.borderColor = '#374151'}
                    dir="ltr"
                    placeholder="https://linkedin.com/in/your-profile"
                  />
                </div>

                {/* CV File Upload */}
                <div>
                  <label className={`block text-white text-lg font-semibold mb-3 ${
                    language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                  }`}>
                    {language === 'ar' ? 'السيرة الذاتية (PDF)' : 'Resume/CV (PDF)'}
                  </label>
                  <div className="relative">
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={(e) => {
                        const file = e.target.files?.[0] || null;
                        if (file && file.type !== 'application/pdf') {
                          alert(language === 'ar' ? 'يرجى اختيار ملف PDF فقط' : 'Please select PDF files only');
                          e.target.value = '';
                          return;
                        }
                        handleFileChange(file);
                      }}
                      className="hidden"
                      id="cvFileInput"
                    />
                    <label
                      htmlFor="cvFileInput"
                      className={`w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg cursor-pointer hover:bg-gray-700/70 transition-all duration-300 flex items-center justify-between ${
                        language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                      }`}
                      style={{
                        borderColor: '#374151'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.borderColor = '#ec0144'}
                      onMouseLeave={(e) => e.currentTarget.style.borderColor = '#374151'}
                    >
                      <span className={formData.cvFile ? 'text-white' : 'text-gray-400'}>
                        {formData.cvFile 
                          ? formData.cvFile.name 
                          : (language === 'ar' ? 'اختر ملف السيرة الذاتية (PDF)' : 'Choose CV file (PDF)')
                        }
                      </span>
                      <svg 
                        className="w-6 h-6 text-gray-400" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                      </svg>
                    </label>
                    {formData.cvFile && (
                      <p className={`text-green-400 text-sm mt-1 ${language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'}`}>
                        ✓ {language === 'ar' ? 'تم اختيار الملف' : 'File selected'} ({(formData.cvFile.size / 1024 / 1024).toFixed(2)} MB)
                      </p>
                    )}
                  </div>
                </div>

               
                {/* Notes */}
                <div>
                  <label className={`block text-white text-lg font-semibold mb-3 ${
                    language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                  }`}>
                    {language === 'ar' ? 'ملاحظات (اختياري)' : 'Notes (Optional)'}
                  </label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => handleInputChange('notes', e.target.value)}
                    rows={4}
                    className={`w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-vertical ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}
                    style={{
                      borderColor: '#374151'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                    onBlur={(e) => e.target.style.borderColor = '#374151'}
                    dir={language === 'ar' ? 'rtl' : 'ltr'}
                    placeholder={language === 'ar' ? 'أي ملاحظات أو معلومات إضافية تريد إضافتها...' : 'Any additional notes or information you want to add...'}
                  />
                </div>

                {/* Committee-Specific Questions */}
                {/* Tech Committee Questions */}
                {(formData.firstChoice === 'التقنية' || formData.firstChoice === 'Tech' || 
                  formData.secondChoice === 'التقنية' || formData.secondChoice === 'Tech' || 
                  formData.thirdChoice === 'التقنية' || formData.thirdChoice === 'Tech') && (
                  <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-xl p-6 border border-blue-500/30">
                    <h3 className={`text-xl font-bold text-blue-400 mb-4 ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}>
                      {language === 'ar' ? 'أسئلة خاصة بلجنة التقنية' : 'Tech Committee Specific Questions'}
                    </h3>
                    <div>
                      <label className={`block text-white text-lg font-semibold mb-3 ${
                        language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                      }`}>
                        {language === 'ar' ? 'شاركنا مجال اهتمامك التقني وتجاربك فيه' : 'Share your technical interests and experiences'}
                      </label>
                      <textarea
                        value={formData.techInterestAndExperience}
                        onChange={(e) => handleInputChange('techInterestAndExperience', e.target.value)}
                        rows={4}
                        className={`w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-vertical ${
                          language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                        }`}
                        style={{ borderColor: '#374151' }}
                        onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                        onBlur={(e) => e.target.style.borderColor = '#374151'}
                        dir={language === 'ar' ? 'rtl' : 'ltr'}
                        placeholder={language === 'ar' ? 'اكتب عن اهتماماتك التقنية وخبراتك...' : 'Write about your technical interests and experiences...'}
                      />
                    </div>
                  </div>
                )}

                {/* Marketing Committee Questions */}
                {(formData.firstChoice === 'التسويق والإعلام' || formData.firstChoice === 'Marketing and Media' || 
                  formData.secondChoice === 'التسويق والإعلام' || formData.secondChoice === 'Marketing and Media' || 
                  formData.thirdChoice === 'التسويق والإعلام' || formData.thirdChoice === 'Marketing and Media') && (
                  <div className="bg-gradient-to-r from-pink-900/20 to-red-900/20 rounded-xl p-6 border border-pink-500/30">
                    <h3 className={`text-xl font-bold text-pink-400 mb-4 ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}>
                      {language === 'ar' ? 'أسئلة خاصة بلجنة التسويق' : 'Marketing Committee Specific Questions'}
                    </h3>
                    <div className="space-y-6">
                      <div>
                        <label className={`block text-white text-lg font-semibold mb-3 ${
                          language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                        }`}>
                          {language === 'ar' ? 'تكلم عن بعض البرامج او الادوات اللي تستعملها في التسويق أو التصميم' : 'Tell us about the tools or programs you use in marketing or design'}
                        </label>
                        <textarea
                          value={formData.marketingTools}
                          onChange={(e) => handleInputChange('marketingTools', e.target.value)}
                          rows={3}
                          className={`w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-vertical ${
                            language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                          }`}
                          style={{ borderColor: '#374151' }}
                          onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                          onBlur={(e) => e.target.style.borderColor = '#374151'}
                          dir={language === 'ar' ? 'rtl' : 'ltr'}
                          placeholder={language === 'ar' ? 'اذكر الأدوات والبرامج التي تستخدمها...' : 'Mention the tools and programs you use...'}
                        />
                      </div>
                      <div>
                        <label className={`block text-white text-lg font-semibold mb-3 ${
                          language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                        }`}>
                          {language === 'ar' ? 'ايش تجاربك في صناعة المحتوى؟' : 'What is your experience in content creation?'}
                        </label>
                        <textarea
                          value={formData.contentCreationExperience}
                          onChange={(e) => handleInputChange('contentCreationExperience', e.target.value)}
                          rows={3}
                          className={`w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-vertical ${
                            language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                          }`}
                          style={{ borderColor: '#374151' }}
                          onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                          onBlur={(e) => e.target.style.borderColor = '#374151'}
                          dir={language === 'ar' ? 'rtl' : 'ltr'}
                          placeholder={language === 'ar' ? 'اكتب عن تجربتك في صناعة المحتوى...' : 'Write about your content creation experience...'}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* PMO Committee Questions */}
                {(formData.firstChoice === 'مكتب إدارة المشروع' || formData.firstChoice === 'Project Management Office' || 
                  formData.secondChoice === 'مكتب إدارة المشروع' || formData.secondChoice === 'Project Management Office' || 
                  formData.thirdChoice === 'مكتب إدارة المشروع' || formData.thirdChoice === 'Project Management Office') && (
                  <div className="bg-gradient-to-r from-green-900/20 to-teal-900/20 rounded-xl p-6 border border-green-500/30">
                    <h3 className={`text-xl font-bold text-green-400 mb-4 ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}>
                      {language === 'ar' ? 'أسئلة خاصة بلجنة إدارة المشروع' : 'Project Management Office Committee Specific Questions'}
                    </h3>
                    <div className="space-y-6">
                      <div>
                        <label className={`block text-white text-lg font-semibold mb-3 ${
                          language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                        }`}>
                          {language === 'ar' ? 'هل شاركت في إدارة الفرق خلال فعاليات أو أندية جامعية؟' : 'Have you participated in team management during events or university clubs?'}
                        </label>
                        <textarea
                          value={formData.pmoTeamManagement}
                          onChange={(e) => handleInputChange('pmoTeamManagement', e.target.value)}
                          rows={3}
                          className={`w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-vertical ${
                            language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                          }`}
                          style={{ borderColor: '#374151' }}
                          onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                          onBlur={(e) => e.target.style.borderColor = '#374151'}
                          dir={language === 'ar' ? 'rtl' : 'ltr'}
                          placeholder={language === 'ar' ? 'اكتب عن تجربتك في إدارة الفرق...' : 'Write about your team management experience...'}
                        />
                      </div>
                      <div>
                        <label className={`block text-white text-lg font-semibold mb-3 ${
                          language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                        }`}>
                          {language === 'ar' ? 'هل شاركت في إدارة الأمور المالية خلال فعاليات أو أندية جامعية؟' : 'Have you participated in financial management during events or university clubs?'}
                        </label>
                        <textarea
                          value={formData.pmoFinancialManagement}
                          onChange={(e) => handleInputChange('pmoFinancialManagement', e.target.value)}
                          rows={3}
                          className={`w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-vertical ${
                            language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                          }`}
                          style={{ borderColor: '#374151' }}
                          onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                          onBlur={(e) => e.target.style.borderColor = '#374151'}
                          dir={language === 'ar' ? 'rtl' : 'ltr'}
                          placeholder={language === 'ar' ? 'اكتب عن تجربتك في الإدارة المالية...' : 'Write about your financial management experience...'}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* PR Committee Questions */}
                {(formData.firstChoice === 'العلاقات العامة' || formData.firstChoice === 'Public Relations' || 
                  formData.secondChoice === 'العلاقات العامة' || formData.secondChoice === 'Public Relations' || 
                  formData.thirdChoice === 'العلاقات العامة' || formData.thirdChoice === 'Public Relations') && (
                  <div className="bg-gradient-to-r from-yellow-900/20 to-orange-900/20 rounded-xl p-6 border border-yellow-500/30">
                    <h3 className={`text-xl font-bold text-yellow-400 mb-4 ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}>
                      {language === 'ar' ? 'أسئلة خاصة بلجنة العلاقات العامة' : 'PR Committee Specific Questions'}
                    </h3>
                    <div>
                      <label className={`block text-white text-lg font-semibold mb-3 ${
                        language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                      }`}>
                        {language === 'ar' ? 'هل لديك معارف في جهات لها علاقة بالحدث؟' : 'Do you have connections with entities related to the event?'}
                      </label>
                      <textarea
                        value={formData.prConnections}
                        onChange={(e) => handleInputChange('prConnections', e.target.value)}
                        rows={3}
                        className={`w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-vertical ${
                          language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                        }`}
                        style={{ borderColor: '#374151' }}
                        onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                        onBlur={(e) => e.target.style.borderColor = '#374151'}
                        dir={language === 'ar' ? 'rtl' : 'ltr'}
                        placeholder={language === 'ar' ? 'اكتب عن معارفك وعلاقاتك المهنية...' : 'Write about your professional connections and relationships...'}
                      />
                    </div>
                  </div>
                )}

                {/* Logistics Committee Questions */}
                {(formData.firstChoice === 'العمليات واللوجستيات' || formData.firstChoice === 'Operations and Logistics' || 
                  formData.secondChoice === 'العمليات واللوجستيات' || formData.secondChoice === 'Operations and Logistics' || 
                  formData.thirdChoice === 'العمليات واللوجستيات' || formData.thirdChoice === 'Operations and Logistics') && (
                  <div className="bg-gradient-to-r from-indigo-900/20 to-purple-900/20 rounded-xl p-6 border border-indigo-500/30">
                    <h3 className={`text-xl font-bold text-indigo-400 mb-4 ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}>
                      {language === 'ar' ? 'أسئلة خاصة بلجنة العمليات واللوجستيات' : 'Operations and Logistics Committee Specific Questions'}
                    </h3>
                    <div className="space-y-6">
                      <div>
                        <label className={`block text-white text-lg font-semibold mb-3 ${
                          language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                        }`}>
                          {language === 'ar' ? 'هل قد شاركت في تنظيم حدث كبير؟' : 'Have you participated in organizing a large event?'}
                        </label>
                        <textarea
                          value={formData.logisticsEventExperience}
                          onChange={(e) => handleInputChange('logisticsEventExperience', e.target.value)}
                          rows={3}
                          className={`w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-vertical ${
                            language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                          }`}
                          style={{ borderColor: '#374151' }}
                          onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                          onBlur={(e) => e.target.style.borderColor = '#374151'}
                          dir={language === 'ar' ? 'rtl' : 'ltr'}
                          placeholder={language === 'ar' ? 'اكتب عن تجربتك في تنظيم الأحداث...' : 'Write about your event organization experience...'}
                        />
                      </div>
                      <div>
                        <label className={`block text-white text-lg font-semibold mb-3 ${
                          language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                        }`}>
                          {language === 'ar' ? 'هل لديك مهارة في التعامل والتواصل مع الضيوف والمتحدثين؟' : 'Do you have skills in dealing and communicating with guests and speakers?'}
                        </label>
                        <textarea
                          value={formData.logisticsCommunicationSkills}
                          onChange={(e) => handleInputChange('logisticsCommunicationSkills', e.target.value)}
                          rows={3}
                          className={`w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-vertical ${
                            language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                          }`}
                          style={{ borderColor: '#374151' }}
                          onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                          onBlur={(e) => e.target.style.borderColor = '#374151'}
                          dir={language === 'ar' ? 'rtl' : 'ltr'}
                          placeholder={language === 'ar' ? 'اكتب عن مهاراتك في التواصل...' : 'Write about your communication skills...'}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Stage Committee Questions */}
                {(formData.firstChoice === 'المسابقات والمسرح' || formData.firstChoice === 'Competition and Stage' || 
                  formData.secondChoice === 'المسابقات والمسرح' || formData.secondChoice === 'Competition and Stage' || 
                  formData.thirdChoice === 'المسابقات والمسرح' || formData.thirdChoice === 'Competition and Stage') && (
                  <div className="bg-gradient-to-r from-red-900/20 to-pink-900/20 rounded-xl p-6 border border-red-500/30">
                    <h3 className={`text-xl font-bold text-red-400 mb-4 ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}>
                      {language === 'ar' ? 'أسئلة خاصة بلجنة المسابقات والمسرح' : 'Competition and Stage Committee Specific Questions'}
                    </h3>
                    <div>
                      <label className={`block text-white text-lg font-semibold mb-3 ${
                        language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                      }`}>
                        {language === 'ar' ? 'هل شاركت في إدارة الفرق خلال فعاليات أو التخطيط؟' : 'Have you participated in team management during events or planning?'}
                      </label>
                      <textarea
                        value={formData.stageTeamManagement}
                        onChange={(e) => handleInputChange('stageTeamManagement', e.target.value)}
                        rows={3}
                        className={`w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-vertical ${
                          language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                        }`}
                        style={{ borderColor: '#374151' }}
                        onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                        onBlur={(e) => e.target.style.borderColor = '#374151'}
                        dir={language === 'ar' ? 'rtl' : 'ltr'}
                        placeholder={language === 'ar' ? 'اكتب عن تجربتك في إدارة الفرق والتخطيط...' : 'Write about your team management and planning experience...'}
                      />
                    </div>
                  </div>
                )}

                {/* Exhibitions Committee Questions */}
                {(formData.firstChoice === 'المعرض والفعاليات' || formData.firstChoice === 'Exhibitions and Activities' || 
                  formData.secondChoice === 'المعرض والفعاليات' || formData.secondChoice === 'Exhibitions and Activities' || 
                  formData.thirdChoice === 'المعرض والفعاليات' || formData.thirdChoice === 'Exhibitions and Activities') && (
                  <div className="bg-gradient-to-r from-purple-900/20 to-indigo-900/20 rounded-xl p-6 border border-purple-500/30">
                    <h3 className={`text-xl font-bold text-purple-400 mb-4 ${
                      language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                    }`}>
                      {language === 'ar' ? 'أسئلة خاصة بلجنة المعارض والفعاليات' : 'Exhibitions and Activities Committee Specific Questions'}
                    </h3>
                    <div>
                      <label className={`block text-white text-lg font-semibold mb-3 ${
                        language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                      }`}>
                        {language === 'ar' ? 'هل قد شاركت في هاكاثونات؟' : 'Have you participated in hackathons?'}
                      </label>
                      <textarea
                        value={formData.hackathonParticipation}
                        onChange={(e) => handleInputChange('hackathonParticipation', e.target.value)}
                        rows={3}
                        className={`w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-vertical ${
                          language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                        }`}
                        style={{ borderColor: '#374151' }}
                        onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                        onBlur={(e) => e.target.style.borderColor = '#374151'}
                        dir={language === 'ar' ? 'rtl' : 'ltr'}
                        placeholder={language === 'ar' ? 'اكتب عن تجربتك في المشاركة في الهاكاثونات...' : 'Write about your experience participating in hackathons...'}
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row justify-center items-center mt-12 gap-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setCurrentPart(2)}
                  className={`w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-gray-700 hover:bg-gray-600 text-white font-bold text-lg rounded-lg transition-all duration-300 ${
                    language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                  }`}
                >
                  {language === 'ar' ? 'العودة للجزء الثاني' : 'Back to Part Two'}
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSubmit}
                  className={`w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 gaming-gradient text-white font-bold text-lg sm:text-xl rounded-lg transition-all duration-300 hover:shadow-lg ${
                    language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                  }`}
                >
                  {language === 'ar' ? 'إرسال الطلب' : 'Submit Application'}
                </motion.button>
              </div>
            </motion.div>
          )}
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