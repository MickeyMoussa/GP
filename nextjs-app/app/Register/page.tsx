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
    'خريج',
    'دراسات عليا'
  ],
  en: [
    'Uria',
    'Freshman',
    'Sophomore',
    'Junior', 
    'Senior',
    'Graduate',
    'Postgraduate'
  ]
};

// Gender options
const genderOptions = {
  ar: ['ذكر', 'أنثى'],
  en: ['Male', 'Female']
};

// Availability options
const availabilityOptions = {
  ar: ['متاح', 'غير متاح', 'متاح جزئياً'],
  en: ['Available', 'Not Available', 'Partially Available']
};

// Team options for dropdowns
const teamOptions = {
  ar: [
    'التقنية',
    'المعارض والأنشطة',
    'المسابقات والمسرح',
    'مكتب إدارة المشاريع',
    'العمليات واللوجستيات',
    'العلاقات العامة',
    'التسويق والإعلام'
  ],
  en: [
    'Tech',
    'Exhibitions and Activities',
    'Competition and Stage',
    'PMO',
    'Operations and Logistics',
    'PR',
    'Marketing and Media'
  ]
};

// Team name mapping for dynamic questions
const teamNameMapping = {
  ar: {
    'التقنية': 'التقنية',
    'المعارض والأنشطة': 'المعارض والأنشطة',
    'المسابقات والمسرح': 'المسابقات والمسرح',
    'مكتب إدارة المشاريع': 'مكتب إدارة المشاريع',
    'العمليات واللوجستيات': 'العمليات واللوجستيات',
    'العلاقات العامة': 'العلاقات العامة',
    'التسويق والإعلام': 'التسويق والإعلام'
  },
  en: {
    'Tech': 'Tech',
    'Exhibitions and Activities': 'Exhibitions and Activities',
    'Competition and Stage': 'Competition and Stage',
    'PMO': 'PMO',
    'Operations and Logistics': 'Operations and Logistics',
    'PR': 'PR',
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
    stageTeamManagement: ''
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

  const validateForm = (): boolean => {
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

  const handleNextPart = () => {
    if (validateForm()) {
      setCurrentPart(2);
    }
  };

  const handleSubmit = async () => {
    try {
      // Create FormData object
      const submitData = new FormData();
      
      // Add all form fields
      submitData.append('firstName', formData.firstName);
      submitData.append('lastName', formData.lastName);
      submitData.append('universityLevel', formData.universityLevel);
      submitData.append('gender', formData.gender);
      submitData.append('universityId', formData.universityId);
      submitData.append('major', formData.major);
      submitData.append('availability251', formData.availability251);
      submitData.append('phoneNumber', formData.phoneNumber);
      submitData.append('countryCode', formData.countryCode);
      submitData.append('email', formData.email);
      submitData.append('gamingRelation', formData.gamingRelation);
      submitData.append('attendedGamingEvents', formData.attendedGamingEvents);
      submitData.append('firstChoice', formData.firstChoice);
      submitData.append('firstChoiceReason', formData.firstChoiceReason);
      submitData.append('secondChoice', formData.secondChoice);
      submitData.append('secondChoiceReason', formData.secondChoiceReason);
      submitData.append('thirdChoice', formData.thirdChoice);
      submitData.append('thirdChoiceReason', formData.thirdChoiceReason);
      submitData.append('currentTeamStatus', formData.currentTeamStatus);
      submitData.append('linkedinProfile', formData.linkedinProfile);
      submitData.append('resume', formData.resume);
      submitData.append('notes', formData.notes);
      
      // Add committee-specific questions
      submitData.append('techInterestAndExperience', formData.techInterestAndExperience);
      submitData.append('marketingTools', formData.marketingTools);
      submitData.append('contentCreationExperience', formData.contentCreationExperience);
      submitData.append('pmoTeamManagement', formData.pmoTeamManagement);
      submitData.append('pmoFinancialManagement', formData.pmoFinancialManagement);
      submitData.append('prConnections', formData.prConnections);
      submitData.append('logisticsEventExperience', formData.logisticsEventExperience);
      submitData.append('logisticsCommunicationSkills', formData.logisticsCommunicationSkills);
      submitData.append('stageTeamManagement', formData.stageTeamManagement);
      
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
                    
                    dir={language === 'ar' ? 'rtl' : 'ltr'}
                  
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
                    placeholder={language === 'ar' ? 'أدخل تخصصك' : 'Enter your major'}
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
                  <div className={`flex gap-2 ${language === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}>
                    {/* Country Code Selector */}
                    <select
                      value={formData.countryCode}
                      onChange={(e) => handleInputChange('countryCode', e.target.value)}
                      className={`px-3 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none focus:ring-2 focus:ring-primary-pink focus:border-primary-pink transition-all duration-300 ${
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
                      className={`flex-1 px-4 py-3 bg-gray-800/70 border ${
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
                    {language === 'ar' ? 'الإيميل *' : 'Email *'}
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
                <p className="mb-6">
                  المرحلة التالية تحتوي على استبيان يتمحور على تفضيلاتك فيما يخص مجالات الحدث التي تريد العمل عليها، مع وجود اسئلة تهتم بالخبرات والاهتمامات, علما بأن آلية القبول لن تقتصر على هذه المعلومات فحسب, بل هي مجرد جزء من عدة اجزاء في عملية القبول.
                </p>
                
                <p className="mb-6">
                  عدم توافر خبرات للفرد لا يعني عدم وجود مكان له في قيمنق+, رؤيتنا تكمن في اعطاء الفرصة للنجوم أن تشع وتسطع, الاهتمام والاستعدادية لخوض التجربة أسباب كافية لجعل فريق قيمنق+ يثق بانك الشخص الذي نبحث عنه.
                </p>
                
                <p className="mb-4">
                  لمعرفة تفاصيل أكثر حول كل لجنة وفرقها ومهامها عبر الرابط:
                </p>
                
                <a 
                  href="https://cutt.ly/6rzHUWcA" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-accent-cyan hover:text-primary-pink transition-colors duration-300 underline break-all"
                >
                  https://cutt.ly/6rzHUWcA
                </a>
              </div>

              <div className="flex justify-center items-center mt-12 space-x-4 rtl:space-x-reverse">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setCurrentPart(1)}
                  className={`px-8 py-4 gaming-gradient text-white font-bold text-xl rounded-lg transition-all duration-300 ${
                    language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                  }`}
                >
                  {language === 'ar' ? 'العودة للجزء الأول' : 'Back to Part One'}
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setCurrentPart(3)}
                  className={`px-8 py-4 gaming-gradient text-white font-bold text-xl rounded-lg transition-all duration-300 hover:shadow-lg ${
                    language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                  } ${language === 'ar' ? 'mr-4' : 'ml-4'}`}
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
                    تحدث عن علاقتك بمجال القيمنق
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
                    placeholder="اكتب عن تجربتك وعلاقتك بمجال الألعاب..."
                  />
                </div>

                {/* Gaming Events Attendance */}
                <div>
                  <label className={`block text-white text-lg font-semibold mb-3 ${
                    language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                  }`}>
                    هل قد حضرت من قبل فعاليات متعلقة بمجال القيمنق؟
                  </label>
                  <select
                    value={formData.attendedGamingEvents}
                    onChange={(e) => handleInputChange('attendedGamingEvents', e.target.value)}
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
                    <option value="">اختر الإجابة</option>
                    {gamingEventsOptions[language].map((option, index) => (
                      <option key={index} value={option}>{option}</option>
                    ))}
                  </select>
                </div>

                {/* First Choice */}
                <div>
                  <label className={`block text-white text-lg font-semibold mb-3 ${
                    language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                  }`}>
                    الفريق الي تبي تنظم له كرغبة اولى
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
                    <option value="">اختر الفريق</option>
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
                    {getChoiceQuestionText('first', formData.firstChoice)}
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
                    placeholder="اشرح سبب اختيارك لهذا الفريق..."
                  />
                </div>

                {/* Second Choice */}
                <div>
                  <label className={`block text-white text-lg font-semibold mb-3 ${
                    language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                  }`}>
                    الفريق الي تبي تنظم له كرغبة اثانية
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
                    <option value="">اختر الفريق</option>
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
                    {getChoiceQuestionText('second', formData.secondChoice)}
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
                    placeholder="اشرح سبب اختيارك لهذا الفريق..."
                  />
                </div>

                {/* Third Choice */}
                <div>
                  <label className={`block text-white text-lg font-semibold mb-3 ${
                    language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                  }`}>
                    الفريق الي تبي تنظم له كرغبة ثالثة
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
                    <option value="">اختر الفريق</option>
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
                    {getChoiceQuestionText('third', formData.thirdChoice)}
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
                    placeholder="اشرح سبب اختيارك لهذا الفريق..."
                  />
                </div>

                {/* Current Team Status */}
                <div>
                  <label className={`block text-white text-lg font-semibold mb-3 ${
                    language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                  }`}>
                    هل انت حاليا ضمن فريق لحدث اخر او لا ؟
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
                    <option value="">اختر الإجابة</option>
                    {currentTeamOptions[language].map((option, index) => (
                      <option key={index} value={option}>{option}</option>
                    ))}
                  </select>
                </div>

                {/* LinkedIn Profile */}
                <div>
                  <label className={`block text-white text-lg font-semibold mb-3 ${
                    language === 'ar' ? 'font-mokhtar text-right' : 'font-sinter text-left'
                  }`}>
                    حساب LinkedIn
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
                    السيرة الذاتية (PDF)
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
                    ملاحظات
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
                    placeholder="أي ملاحظات أو معلومات إضافية تريد إضافتها..."
                  />
                </div>

                {/* Committee-Specific Questions */}
                {/* Tech Committee Questions */}
                {(formData.firstChoice === 'التقنية' || formData.secondChoice === 'التقنية' || formData.thirdChoice === 'التقنية') && (
                  <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-xl p-6 border border-blue-500/30">
                    <h3 className="text-xl font-bold text-blue-400 mb-4 font-mokhtar text-right">
                      أسئلة خاصة بلجنة التقنية
                    </h3>
                    <div>
                      <label className="block text-white text-lg font-semibold mb-3 font-mokhtar text-right">
                        شاركنا مجال اهتمامك التقني وتجاربك فيه
                      </label>
                      <textarea
                        value={formData.techInterestAndExperience}
                        onChange={(e) => handleInputChange('techInterestAndExperience', e.target.value)}
                        rows={4}
                        className="w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-vertical font-mokhtar text-right"
                        style={{ borderColor: '#374151' }}
                        onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                        onBlur={(e) => e.target.style.borderColor = '#374151'}
                        dir="rtl"
                        placeholder="اكتب عن اهتماماتك التقنية وخبراتك..."
                      />
                    </div>
                  </div>
                )}

                {/* Marketing Committee Questions */}
                {(formData.firstChoice === 'التسويق والإعلام' || formData.secondChoice === 'التسويق والإعلام' || formData.thirdChoice === 'التسويق والإعلام') && (
                  <div className="bg-gradient-to-r from-pink-900/20 to-red-900/20 rounded-xl p-6 border border-pink-500/30">
                    <h3 className="text-xl font-bold text-pink-400 mb-4 font-mokhtar text-right">
                      أسئلة خاصة بلجنة التسويق
                    </h3>
                    <div className="space-y-6">
                      <div>
                        <label className="block text-white text-lg font-semibold mb-3 font-mokhtar text-right">
                          تكلم عن بعض البرامج او الادوات اللي تستعملها في التسويق أو التصميم
                        </label>
                        <textarea
                          value={formData.marketingTools}
                          onChange={(e) => handleInputChange('marketingTools', e.target.value)}
                          rows={3}
                          className="w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-vertical font-mokhtar text-right"
                          style={{ borderColor: '#374151' }}
                          onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                          onBlur={(e) => e.target.style.borderColor = '#374151'}
                          dir="rtl"
                          placeholder="اذكر الأدوات والبرامج التي تستخدمها..."
                        />
                      </div>
                      <div>
                        <label className="block text-white text-lg font-semibold mb-3 font-mokhtar text-right">
                          ايش تجاربك في صناعة المحتوى؟
                        </label>
                        <textarea
                          value={formData.contentCreationExperience}
                          onChange={(e) => handleInputChange('contentCreationExperience', e.target.value)}
                          rows={3}
                          className="w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-vertical font-mokhtar text-right"
                          style={{ borderColor: '#374151' }}
                          onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                          onBlur={(e) => e.target.style.borderColor = '#374151'}
                          dir="rtl"
                          placeholder="اكتب عن تجربتك في صناعة المحتوى..."
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* PMO Committee Questions */}
                {(formData.firstChoice === 'مكتب إدارة المشاريع' || formData.secondChoice === 'مكتب إدارة المشاريع' || formData.thirdChoice === 'مكتب إدارة المشاريع') && (
                  <div className="bg-gradient-to-r from-green-900/20 to-teal-900/20 rounded-xl p-6 border border-green-500/30">
                    <h3 className="text-xl font-bold text-green-400 mb-4 font-mokhtar text-right">
                      أسئلة خاصة بلجنة إدارة المشاريع
                    </h3>
                    <div className="space-y-6">
                      <div>
                        <label className="block text-white text-lg font-semibold mb-3 font-mokhtar text-right">
                          هل شاركت في إدارة الفرق خلال فعاليات أو أندية جامعية؟
                        </label>
                        <textarea
                          value={formData.pmoTeamManagement}
                          onChange={(e) => handleInputChange('pmoTeamManagement', e.target.value)}
                          rows={3}
                          className="w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-vertical font-mokhtar text-right"
                          style={{ borderColor: '#374151' }}
                          onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                          onBlur={(e) => e.target.style.borderColor = '#374151'}
                          dir="rtl"
                          placeholder="اكتب عن تجربتك في إدارة الفرق..."
                        />
                      </div>
                      <div>
                        <label className="block text-white text-lg font-semibold mb-3 font-mokhtar text-right">
                          هل شاركت في إدارة الأمور المالية خلال فعاليات أو أندية جامعية؟
                        </label>
                        <textarea
                          value={formData.pmoFinancialManagement}
                          onChange={(e) => handleInputChange('pmoFinancialManagement', e.target.value)}
                          rows={3}
                          className="w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-vertical font-mokhtar text-right"
                          style={{ borderColor: '#374151' }}
                          onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                          onBlur={(e) => e.target.style.borderColor = '#374151'}
                          dir="rtl"
                          placeholder="اكتب عن تجربتك في الإدارة المالية..."
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* PR Committee Questions */}
                {(formData.firstChoice === 'العلاقات العامة' || formData.secondChoice === 'العلاقات العامة' || formData.thirdChoice === 'العلاقات العامة') && (
                  <div className="bg-gradient-to-r from-yellow-900/20 to-orange-900/20 rounded-xl p-6 border border-yellow-500/30">
                    <h3 className="text-xl font-bold text-yellow-400 mb-4 font-mokhtar text-right">
                      أسئلة خاصة بلجنة العلاقات العامة
                    </h3>
                    <div>
                      <label className="block text-white text-lg font-semibold mb-3 font-mokhtar text-right">
                        هل لديك معارف في جهات لها علاقة بالحدث؟
                      </label>
                      <textarea
                        value={formData.prConnections}
                        onChange={(e) => handleInputChange('prConnections', e.target.value)}
                        rows={3}
                        className="w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-vertical font-mokhtar text-right"
                        style={{ borderColor: '#374151' }}
                        onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                        onBlur={(e) => e.target.style.borderColor = '#374151'}
                        dir="rtl"
                        placeholder="اكتب عن معارفك وعلاقاتك المهنية..."
                      />
                    </div>
                  </div>
                )}

                {/* Logistics Committee Questions */}
                {(formData.firstChoice === 'العمليات واللوجستيات' || formData.secondChoice === 'العمليات واللوجستيات' || formData.thirdChoice === 'العمليات واللوجستيات') && (
                  <div className="bg-gradient-to-r from-indigo-900/20 to-purple-900/20 rounded-xl p-6 border border-indigo-500/30">
                    <h3 className="text-xl font-bold text-indigo-400 mb-4 font-mokhtar text-right">
                      أسئلة خاصة بلجنة العمليات واللوجستيات
                    </h3>
                    <div className="space-y-6">
                      <div>
                        <label className="block text-white text-lg font-semibold mb-3 font-mokhtar text-right">
                          هل قد شاركت في تنظيم حدث كبير؟
                        </label>
                        <textarea
                          value={formData.logisticsEventExperience}
                          onChange={(e) => handleInputChange('logisticsEventExperience', e.target.value)}
                          rows={3}
                          className="w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-vertical font-mokhtar text-right"
                          style={{ borderColor: '#374151' }}
                          onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                          onBlur={(e) => e.target.style.borderColor = '#374151'}
                          dir="rtl"
                          placeholder="اكتب عن تجربتك في تنظيم الأحداث..."
                        />
                      </div>
                      <div>
                        <label className="block text-white text-lg font-semibold mb-3 font-mokhtar text-right">
                          هل لديك مهارة في التعامل والتواصل مع الضيوف والمتحدثين؟
                        </label>
                        <textarea
                          value={formData.logisticsCommunicationSkills}
                          onChange={(e) => handleInputChange('logisticsCommunicationSkills', e.target.value)}
                          rows={3}
                          className="w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-vertical font-mokhtar text-right"
                          style={{ borderColor: '#374151' }}
                          onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                          onBlur={(e) => e.target.style.borderColor = '#374151'}
                          dir="rtl"
                          placeholder="اكتب عن مهاراتك في التواصل..."
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Stage Committee Questions */}
                {(formData.firstChoice === 'المسابقات والمسرح' || formData.secondChoice === 'المسابقات والمسرح' || formData.thirdChoice === 'المسابقات والمسرح') && (
                  <div className="bg-gradient-to-r from-red-900/20 to-pink-900/20 rounded-xl p-6 border border-red-500/30">
                    <h3 className="text-xl font-bold text-red-400 mb-4 font-mokhtar text-right">
                      أسئلة خاصة بلجنة المسابقات والمسرح
                    </h3>
                    <div>
                      <label className="block text-white text-lg font-semibold mb-3 font-mokhtar text-right">
                        هل شاركت في إدارة الفرق خلال فعاليات أو التخطيط؟
                      </label>
                      <textarea
                        value={formData.stageTeamManagement}
                        onChange={(e) => handleInputChange('stageTeamManagement', e.target.value)}
                        rows={3}
                        className="w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none transition-all duration-300 resize-vertical font-mokhtar text-right"
                        style={{ borderColor: '#374151' }}
                        onFocus={(e) => e.target.style.borderColor = '#ec0144'}
                        onBlur={(e) => e.target.style.borderColor = '#374151'}
                        dir="rtl"
                        placeholder="اكتب عن تجربتك في إدارة الفرق والتخطيط..."
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="flex justify-center items-center mt-12 space-x-4 rtl:space-x-reverse">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setCurrentPart(2)}
                  className={`px-8 py-4 bg-gray-700 hover:bg-gray-600 text-white font-bold text-lg rounded-lg transition-all duration-300 ${
                    language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                  }`}
                >
                  {language === 'ar' ? 'العودة للجزء الثاني' : 'Back to Part Two'}
                </motion.button>

                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleSubmit}
                    className={`px-8 py-4 gaming-gradient text-white font-bold text-xl rounded-lg transition-all duration-300 hover:shadow-lg ${
                        language === 'ar' ? 'font-mokhtar mr-4' : 'font-sinter mr-4'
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