'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase, Member } from '../lib/supabase';
import { useTranslation } from '../hooks/useLanguage';

interface SearchableDropdownProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function SearchableDropdown({ value, onChange, placeholder }: SearchableDropdownProps) {
  const { t, language } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState(value);
  const [members, setMembers] = useState<Member[]>([]);
  const [filteredMembers, setFilteredMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Fetch members from Supabase
  useEffect(() => {
    const fetchMembers = async () => {
      console.log('Starting to fetch members...');
      setLoading(true);
      setError(null);
      
      try {
        console.log('Attempting to connect to GamingPlusMember table...');
        
        // Use manual join approach (more reliable)
        const result = await supabase
          .from('GamingPlusMember')
          .select(`
            Member_Id, 
            First_Name, 
            Last_Name, 
            Role,
            "Committee ID"
          `)
          .order('First_Name', { ascending: true });

        if (result.error) {
          console.error('Supabase error:', result.error);
          setError(`Database error: ${result.error.message}`);
          setMembers([]);
          return;
        }

        // Fetch committee data separately
        const committeeIds = [...new Set(result.data?.map(m => m["Committee ID"]).filter(Boolean))];
        let committees: any[] = [];
        
        if (committeeIds.length > 0) {
          const committeeResult = await supabase
            .from('Committee')
            .select('"Committe Id", Name')
            .in('"Committe Id"', committeeIds);
          
          if (committeeResult.error) {
            console.error('Committee fetch error:', committeeResult.error);
            // Continue without committee data
          } else {
            committees = committeeResult.data || [];
          }
        }

        // Combine the data with proper typing
        const membersWithCommittees: Member[] = (result.data || []).map(member => ({
          Member_Id: member.Member_Id,
          First_Name: member.First_Name,
          Last_Name: member.Last_Name,
          Role: member.Role,
          "Committee ID": member["Committee ID"],
          Committee: committees.find(c => c["Committe Id"] === member["Committee ID"]) || null
        }));

        console.log('Successfully fetched members:', membersWithCommittees.length, 'records');
        console.log('Sample data with committee:', JSON.stringify(membersWithCommittees.slice(0, 3), null, 2));
        setMembers(membersWithCommittees);
        setError(null);

      } catch (error: any) {
        console.error('Network or other error:', error);
        setError(`Connection error: ${error?.message || String(error)}`);
        setMembers([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMembers();
  }, []);

  // Filter members based on search term
  useEffect(() => {
    if (searchTerm) {
      const filtered = members.filter(member =>
        member.First_Name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (member.Role && member.Role.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (member.Last_Name && member.Last_Name.toLowerCase().includes(searchTerm.toLowerCase()))
      );
      setFilteredMembers(filtered);
    } else {
      setFilteredMembers(members);
    }
  }, [searchTerm, members]);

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

  const handleSelectMember = (m: Member) => {
    const fullName = `${m.First_Name}${m.Last_Name ? ` ${m.Last_Name}` : ''}`;
    setSearchTerm(fullName);
    setSelectedMember(m);
    onChange(fullName);
    setIsOpen(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    setSearchTerm(v);
    // Check if the typed value matches any member
    const matchingMember = members.find(m => {
      const fullName = `${m.First_Name}${m.Last_Name ? ` ${m.Last_Name}` : ''}`;
      return fullName === v;
    });
    setSelectedMember(matchingMember || null);
    onChange(v);
    setIsOpen(true);
  };

  const handleInputFocus = () => {
    setIsOpen(true);
  };

  // Store selected member in parent component
  useEffect(() => {
    if (selectedMember && onChange) {
      // Pass the selected member data to parent
      (onChange as any)(searchTerm, selectedMember);
    }
  }, [selectedMember]);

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
            className="absolute z-50 w-full mt-2 bg-gray-800 border border-gray-700 rounded-lg shadow-lg max-h-60 overflow-y-auto"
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
                {filteredMembers.map((member) => (
                  <motion.div
                    key={member.Member_Id}
                    whileHover={{ backgroundColor: 'rgba(236, 1, 68, 0.1)' }}
                    className="px-4 py-3 cursor-pointer text-white hover:bg-primary-pink/10 transition-colors duration-200"
                    onClick={() => handleSelectMember(member)}
                  >
                    <div className={`${language === 'ar' ? 'font-mokhtar' : 'font-sinter'}`}>
                      <div className="font-semibold">
                        {member.First_Name} {member.Last_Name && member.Last_Name}
                      </div>
                      {member.Role && (
                        <div className="text-sm text-gray-400">{member.Role}</div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </>
            ) : (
              <div className={`px-4 py-3 text-gray-400 ${language === 'ar' ? 'font-mokhtar' : 'font-sinter'}`}>
                {searchTerm ? (
                  <>
                    {language === 'ar' ? 'لا توجد نتائج لـ' : 'No results for'} "{searchTerm}"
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