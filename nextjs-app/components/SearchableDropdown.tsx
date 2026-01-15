'use client';

import { useDeferredValue, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Member } from '../lib/supabase';
import { useTranslation } from '../hooks/useLanguage';

interface SearchableDropdownProps {
  value: string;
  onChange: (value: string, member?: Member | null) => void;
  placeholder?: string;
}

export default function SearchableDropdown({ value, onChange, placeholder }: SearchableDropdownProps) {
  const { language } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState(value);
  const deferredSearchTerm = useDeferredValue(searchTerm);
  const [members, setMembers] = useState<Member[]>([]);
  const [filteredMembers, setFilteredMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const notifyTimerRef = useRef<number | null>(null);

  // Fetch members from API endpoint
  useEffect(() => {
    const fetchMembers = async () => {
      console.log('Starting to fetch members from API...');
      setLoading(true);
      setError(null);
      
      try {
        const response = await fetch('/api/members');
        
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        
        if (!result.success) {
          throw new Error(result.error || 'Failed to fetch members');
        }

        console.log('Successfully fetched members:', result.count, 'records');
        setMembers(result.data);
        setError(null);

      } catch (error: unknown) {
        console.error('Error fetching members:', error);
        setError(`Failed to load members: ${error instanceof Error ? error.message : String(error)}`);
        setMembers([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMembers();
  }, []);

  // Filter members based on search term
  useEffect(() => {
    if (deferredSearchTerm) {
      const filtered = members.filter(member => {
        // Get the appropriate name and role based on language
        const firstName = language === 'ar' && member.Ar_First_Name ? member.Ar_First_Name : member.En_First_Name;
        const lastName = language === 'ar' && member.Ar_Last_Name ? member.Ar_Last_Name : member.En_Last_Name;
        const role = language === 'ar' && member.Ar_Role ? member.Ar_Role : member.En_Role;
        
        return firstName.toLowerCase().includes(deferredSearchTerm.toLowerCase()) ||
          (role && role.toLowerCase().includes(deferredSearchTerm.toLowerCase())) ||
          (lastName && lastName.toLowerCase().includes(deferredSearchTerm.toLowerCase()));
      });
      setFilteredMembers(filtered);
    } else {
      setFilteredMembers(members);
    }
  }, [deferredSearchTerm, members, language]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    return () => {
      if (notifyTimerRef.current) {
        window.clearTimeout(notifyTimerRef.current);
      }
    };
  }, []);

  const scheduleOnChange = (nextValue: string, member: Member | null) => {
    if (notifyTimerRef.current) {
      window.clearTimeout(notifyTimerRef.current);
    }
    notifyTimerRef.current = window.setTimeout(() => {
      onChange(nextValue, member);
      notifyTimerRef.current = null;
    }, 150);
  };

  const handleSelectMember = (m: Member) => {
    if (notifyTimerRef.current) {
      window.clearTimeout(notifyTimerRef.current);
      notifyTimerRef.current = null;
    }
    // Get the appropriate name based on language
    const firstName = language === 'ar' && m.Ar_First_Name ? m.Ar_First_Name : m.En_First_Name;
    const lastName = language === 'ar' && m.Ar_Last_Name ? m.Ar_Last_Name : m.En_Last_Name;
    const fullName = `${firstName}${lastName ? ` ${lastName}` : ''}`;
    
    setSearchTerm(fullName);
    onChange(fullName, m);
    setIsOpen(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    setSearchTerm(v);
    // Check if the typed value matches any member
    const matchingMember = members.find(m => {
      const firstName = language === 'ar' && m.Ar_First_Name ? m.Ar_First_Name : m.En_First_Name;
      const lastName = language === 'ar' && m.Ar_Last_Name ? m.Ar_Last_Name : m.En_Last_Name;
      const fullName = `${firstName}${lastName ? ` ${lastName}` : ''}`;
      return fullName === v;
    });
    scheduleOnChange(v, matchingMember || null);
    setIsOpen(true);
  };

  const handleInputFocus = () => {
    setIsOpen(true);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Show error message if there's an error */}
      {error && (
        <div className="mb-2 p-2 bg-red-900/20 border border-red-500/30 rounded text-red-400 text-sm">
          {error}
        </div>
      )}
      
      <div className="relative">
        <input
          type="text"
          value={searchTerm}
          onChange={handleInputChange}
          onFocus={handleInputFocus}
          placeholder={placeholder || (language === 'ar' ? 'ابحث عن الأعضاء...' : 'Search members...')}
          className={`w-full px-4 py-3 bg-gray-800/70 border border-gray-700 rounded-lg text-white text-lg focus:outline-none focus:ring-2 focus:ring-primary-pink focus:border-primary-pink transition-all duration-300 ${
            language === 'ar' ? 'font-mokhtar' : 'font-sinter'
          }`}
          dir={language === 'ar' ? 'rtl' : 'ltr'}
        />
        
        {/* Search/Dropdown Icon */}
        <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
          <svg
            className="h-5 w-5 text-gray-400"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
        </div>
      </div>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute z-[200] w-full mt-2 bg-gray-800 border border-gray-700 rounded-lg shadow-xl max-h-60 overflow-y-auto"
          >
            {loading ? (
              <div className="px-4 py-3 text-gray-400">
                <div className="flex items-center space-x-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-pink"></div>
                  <span className={language === 'ar' ? 'font-mokhtar' : 'font-sinter'}>
                    {language === 'ar' ? 'جاري التحميل...' : 'Loading...'}
                  </span>
                </div>
              </div>
            ) : error ? (
              <div className={`px-4 py-3 text-red-400 ${language === 'ar' ? 'font-mokhtar' : 'font-sinter'}`}>
                {language === 'ar' ? 'خطأ في تحميل البيانات' : 'Error loading data'}
              </div>
            ) : filteredMembers.length > 0 ? (
              <>
                <div className="px-4 py-2 text-xs text-gray-500 border-b border-gray-700">
                  {filteredMembers.length} {language === 'ar' ? 'عضو' : 'members'} found
                </div>
                {filteredMembers.map((member) => {
                  // Get the appropriate name and role based on language
                  const firstName = language === 'ar' && member.Ar_First_Name ? member.Ar_First_Name : member.En_First_Name;
                  const lastName = language === 'ar' && member.Ar_Last_Name ? member.Ar_Last_Name : member.En_Last_Name;
                  const role = language === 'ar' && member.Ar_Role ? member.Ar_Role : member.En_Role;
                  
                  return (
                    <motion.div
                      key={member.Member_Id}
                      whileHover={{ backgroundColor: 'rgba(236, 1, 68, 0.1)' }}
                      className="px-4 py-3 cursor-pointer text-white hover:bg-primary-pink/10 transition-colors duration-200"
                      onClick={() => handleSelectMember(member)}
                    >
                      <div className={`${language === 'ar' ? 'font-mokhtar' : 'font-sinter'}`}>
                        <div className="font-semibold">
                          {firstName} {lastName && lastName}
                        </div>
                        {role && (
                          <div className="text-sm text-gray-400">{role}</div>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </>
            ) : (
              <div className={`px-4 py-3 text-gray-400 ${language === 'ar' ? 'font-mokhtar' : 'font-sinter'}`}>
                {searchTerm ? (
                  <>
                    {language === 'ar' ? 'لا توجد نتائج لـ' : 'No results for'} &quot;{searchTerm}&quot;
                    <div className="text-xs mt-1">
                      Total members in database: {members.length}
                    </div>
                  </>
                ) : (
                  <>
                    {language === 'ar' ? 'ابدأ بالكتابة للبحث...' : 'Start typing to search...'}
                    <div className="text-xs mt-1">
                      {members.length} {language === 'ar' ? 'عضو متاح' : 'members available'}
                    </div>
                  </>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
