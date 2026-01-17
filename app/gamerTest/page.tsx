'use client';

import { FormEvent, Suspense, memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from '@/components/CssMotion';
import MinimalNavBar from '../../components/MinimalNavBar';
import BackgroundParticlesClient from '../../components/BackgroundParticlesClient';
import { useTranslation } from '../../hooks/useLanguage';
import { useRouter, useSearchParams } from 'next/navigation';
import { supabase } from '@/app/lib/supabase-browser';

type LanguageKey = 'ar' | 'en';
type SegmentCode = 'MOB' | 'SHO' | 'SPO' | 'LOY' | 'HIS' | 'EXP' | 'TRE' | 'SOC' | 'STO' | 'CHI';

type AnswerMap = Record<string, string>;
interface TestCase {
  playerName: string;
  email: string;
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
  weights?: Partial<Record<SegmentCode, number>>;
}

interface Question {
  id: string;
  text: Record<LanguageKey, string>;
  options: QuestionOption[];
}

const educationLevels = [
  { value: 'kfupm_student', label: { ar: 'طالب في جامعة الملك فهد', en: 'KFUPM student' } },
  { value: 'school_student', label: { ar: 'طالب مدرسة', en: 'School student' } },
  { value: 'non_kfupm_student', label: { ar: 'طالب غير تابع لجامعة الملك فهد', en: 'Non-KFUPM student' } },
  { value: 'non_student', label: { ar: 'غير طالب', en: 'Non-student' } },
  { value: 'faculty_family', label: { ar: 'هيئة التدريس وعائلاتهم', en: 'Faculty and their family' } },
  { value: 'other', label: { ar: 'أخرى', en: 'Other' } },
];

const segmentLabels: Record<LanguageKey, Record<SegmentCode, string>> = {
  en: {
    MOB: 'Mobile Gamer',
    SHO: 'Weapons Expert',
    SPO: 'Digital Athlete',
    LOY: 'Loyal Wolf',
    HIS: 'Retro Gamer',
    EXP: 'The explorer',
    TRE: 'Mainstreamer',
    SOC: 'Social Gamer',
    STO: 'Story taster',
    CHI: 'Chill gamer',
  },
  ar: {
    MOB: 'اللاعب النقال',
    SHO: 'خبير التسلح',
    SPO: 'الرياضي الرقمي',
    LOY: 'اللاعب الوفي',
    HIS: 'مؤرخ الألعاب',
    EXP: 'المستكشف',
    TRE: 'لاعب الهبة',
    SOC: 'اللاعب الاجتماعي',
    STO: 'متذوق القصة',
    CHI: 'اللاعب الرائق',
  },
};

const maxRawScore: Record<SegmentCode, number> = {
  MOB: 60,
  SHO: 155,
  SPO: 145,
  LOY: 140,
  HIS: 110,
  EXP: 165,
  TRE: 95,
  SOC: 130,
  STO: 145,
  CHI: 145,
};

const allSegments: SegmentCode[] = ['MOB', 'SHO', 'SPO', 'LOY', 'HIS', 'EXP', 'TRE', 'SOC', 'STO', 'CHI'];

const testCases: Record<string, TestCase> = {
  MOB: {
    playerName: 'Test MOB',
    email: 'test.mob@gamingplus.gg',
    educationLevel: 'high',
    attendedFirstEdition: 'yes',
    answers: {
      q1: 'mobile',
      q2: '3_7',
      q3: 'shooter',
      q4: 'immersion',
      q5: 'story_exp',
      q6: 'two',
      q7: 'sometimes',
      q8: 'one',
      q9: 'never',
      q10: 'not_at_all',
      q11: 'no',
      q12: 'MOB',
      q13: 'Mobile Legends',
    },
    termsAccepted: true,
  },
  SHO: {
    playerName: 'Test SHO',
    email: 'test.sho@gamingplus.gg',
    educationLevel: 'high',
    attendedFirstEdition: 'yes',
    answers: {
      q1: 'pc',
      q2: 'gt25',
      q3: 'shooter',
      q4: 'challenge',
      q5: 'compete',
      q6: 'two',
      q7: 'sometimes',
      q8: 'one',
      q9: 'never',
      q10: 'not_at_all',
      q11: 'no',
      q12: 'SHO',
      q13: 'Valorant',
    },
    termsAccepted: true,
  },
  SPO: {
    playerName: 'Test SPO',
    email: 'test.spo@gamingplus.gg',
    educationLevel: 'high',
    attendedFirstEdition: 'yes',
    answers: {
      q1: 'console',
      q2: '15_25',
      q3: 'sports',
      q4: 'challenge',
      q5: 'compete',
      q6: 'two',
      q7: 'sometimes',
      q8: 'one',
      q9: 'never',
      q10: 'not_at_all',
      q11: 'no',
      q12: 'SPO',
      q13: 'FIFA',
    },
    termsAccepted: true,
  },
  LOY: {
    playerName: 'Test LOY',
    email: 'test.loy@gamingplus.gg',
    educationLevel: 'high',
    attendedFirstEdition: 'yes',
    answers: {
      q1: 'console',
      q2: '8_14',
      q3: 'story',
      q4: 'immersion',
      q5: 'one_game',
      q6: 'one',
      q7: 'yes_always',
      q8: 'none',
      q9: 'never',
      q10: 'not_at_all',
      q11: 'no',
      q12: 'LOY',
      q13: 'Fortnite',
    },
    termsAccepted: true,
  },
  HIS: {
    playerName: 'Test HIS',
    email: 'test.his@gamingplus.gg',
    educationLevel: 'high',
    attendedFirstEdition: 'yes',
    answers: {
      q1: 'nintendo',
      q2: 'lt3',
      q3: 'retro',
      q4: 'new_idea',
      q5: 'story_exp',
      q6: 'two',
      q7: 'sometimes',
      q8: 'one',
      q9: 'often',
      q10: 'not_at_all',
      q11: 'no',
      q12: 'HIS',
      q13: 'Super Mario',
    },
    termsAccepted: true,
  },
  EXP: {
    playerName: 'Test EXP',
    email: 'test.exp@gamingplus.gg',
    educationLevel: 'high',
    attendedFirstEdition: 'yes',
    answers: {
      q1: 'pc',
      q2: 'gt25',
      q3: 'mix',
      q4: 'new_idea',
      q5: 'discover',
      q6: '5_plus',
      q7: 'no',
      q8: '3_plus',
      q9: 'never',
      q10: 'not_at_all',
      q11: 'no',
      q12: 'EXP',
      q13: 'No Man Sky',
    },
    termsAccepted: true,
  },
  TRE: {
    playerName: 'Test TRE',
    email: 'test.tre@gamingplus.gg',
    educationLevel: 'high',
    attendedFirstEdition: 'yes',
    answers: {
      q1: 'console',
      q2: 'lt3',
      q3: 'sim',
      q4: 'new_idea',
      q5: 'story_exp',
      q6: 'two',
      q7: 'sometimes',
      q8: 'one',
      q9: 'never',
      q10: 'very',
      q11: 'no',
      q12: 'TRE',
      q13: 'EA FC',
    },
    termsAccepted: true,
  },
  SOC: {
    playerName: 'Test SOC',
    email: 'test.soc@gamingplus.gg',
    educationLevel: 'high',
    attendedFirstEdition: 'yes',
    answers: {
      q1: 'console',
      q2: 'lt3',
      q3: 'party',
      q4: 'friends',
      q5: 'others',
      q6: 'two',
      q7: 'sometimes',
      q8: 'one',
      q9: 'never',
      q10: 'not_at_all',
      q11: 'yes_always',
      q12: 'SOC',
      q13: 'Among Us',
    },
    termsAccepted: true,
  },
  STO: {
    playerName: 'Test STO',
    email: 'test.sto@gamingplus.gg',
    educationLevel: 'high',
    attendedFirstEdition: 'yes',
    answers: {
      q1: 'nintendo',
      q2: '8_14',
      q3: 'story',
      q4: 'immersion',
      q5: 'story_exp',
      q6: 'two',
      q7: 'sometimes',
      q8: 'one',
      q9: 'never',
      q10: 'not_at_all',
      q11: 'no',
      q12: 'STO',
      q13: 'Zelda',
    },
    termsAccepted: true,
  },
  CHI: {
    playerName: 'Test CHI',
    email: 'test.chi@gamingplus.gg',
    educationLevel: 'high',
    attendedFirstEdition: 'yes',
    answers: {
      q1: 'nintendo',
      q2: '15_25',
      q3: 'sim',
      q4: 'relaxed',
      q5: 'relax',
      q6: '3_4',
      q7: 'sometimes',
      q8: 'one',
      q9: 'never',
      q10: 'not_at_all',
      q11: 'no',
      q12: 'CHI',
      q13: 'Stardew',
    },
    termsAccepted: true,
  },
  TIE: {
    playerName: 'Test TIE',
    email: 'test.tie@gamingplus.gg',
    educationLevel: 'high',
    attendedFirstEdition: 'yes',
    answers: {
      q1: 'console',
      q2: 'gt25',
      q3: 'sim',
      q4: 'challenge',
      q5: 'compete',
      q6: 'two',
      q7: 'sometimes',
      q8: 'one',
      q9: 'never',
      q10: 'not_at_all',
      q11: 'no',
      q12: 'SPO',
      q13: 'Tie Break',
    },
    termsAccepted: true,
  },
};

const weightsByQuestion: Record<string, Record<string, Partial<Record<SegmentCode, number>>>> = {
  q1: {
    mobile: { MOB: 45, EXP: 5, TRE: 10, CHI: 5 },
    console: { SHO: 15, SPO: 20, LOY: 15, TRE: 5, SOC: 5, STO: 10 },
    pc: { SHO: 20, SPO: 5, LOY: 10, EXP: 10, CHI: 10 },
    nintendo: { HIS: 10, SOC: 5, STO: 10, CHI: 25 },
  },
  q2: {
    lt3: { MOB: 5, SOC: 5 },
    '3_7': { MOB: 10, STO: 5, CHI: 5, SOC: 5 },
    '8_14': { SHO: 5, SPO: 5, LOY: 10, EXP: 5, STO: 10, CHI: 10 },
    '15_25': { SHO: 10, SPO: 10, LOY: 5, EXP: 10, CHI: 15 },
    gt25: { SHO: 20, SPO: 15, LOY: 10, EXP: 15, STO: 5, CHI: 15 },
  },
  q3: {
    shooter: { SHO: 20 },
    sports: { SPO: 20 },
    story: { STO: 20 },
    sim: { CHI: 15, EXP: 5 },
    retro: { HIS: 20 },
    party: { SOC: 20 },
    mix: { EXP: 20 },
  },
  q4: {
    challenge: { SHO: 20, SPO: 15 },
    immersion: { STO: 20 },
    relaxed: { CHI: 20 },
    new_idea: { EXP: 20 },
    friends: { SOC: 20 },
  },
  q5: {
    compete: { SHO: 20, SPO: 20 },
    story_exp: { STO: 20 },
    discover: { EXP: 20 },
    relax: { CHI: 20 },
    others: { SOC: 20 },
    one_game: { LOY: 20 },
  },
  q6: {
    one: { LOY: 25 },
    two: { LOY: 10 },
    '3_4': { EXP: 10 },
    '5_plus': { EXP: 25 },
  },
  q7: {
    yes_always: { LOY: 25 },
    yes_most: { LOY: 10 },
    sometimes: {},
    no: { EXP: 15 },
  },
  q8: {
    none: { LOY: 10 },
    one: {},
    two: { EXP: 10 },
    '3_plus': { EXP: 25 },
  },
  q9: {
    often: { HIS: 25 },
    sometimes: { HIS: 10 },
    rarely: {},
    never: {},
  },
  q10: {
    very: { TRE: 25 },
    somewhat: { TRE: 10 },
    rarely: {},
    not_at_all: {},
  },
  q11: {
    yes_always: { SOC: 25 },
    sometimes: { SOC: 10 },
    rarely: {},
    no: {},
  },
};

const questions: Question[] = [
  {
    id: 'q1',
    text: { ar: 'أي منصة تقضي عليها معظم وقتك في اللعب؟', en: 'Which platform do you spend most of your gaming time on?' },
    options: [
      { label: { ar: 'الجوال', en: 'Mobile' }, value: 'mobile', weights: weightsByQuestion.q1.mobile },
      { label: { ar: 'الكونسول (PlayStation / Xbox)', en: 'Console (PlayStation / Xbox)' }, value: 'console', weights: weightsByQuestion.q1.console },
      { label: { ar: 'الكمبيوتر (PC)', en: 'PC' }, value: 'pc', weights: weightsByQuestion.q1.pc },
      { label: { ar: 'نينتندو', en: 'Nintendo' }, value: 'nintendo', weights: weightsByQuestion.q1.nintendo },
    ],
  },
  {
    id: 'q2',
    text: { ar: 'كم ساعة تلعب عادةً في الأسبوع؟', en: 'How many hours do you usually play per week?' },
    options: [
      { label: { ar: 'أقل من 3 ساعات', en: 'Less than 3 hours' }, value: 'lt3', weights: weightsByQuestion.q2.lt3 },
      { label: { ar: '3–7 ساعات', en: '3–7 hours' }, value: '3_7', weights: weightsByQuestion.q2['3_7'] },
      { label: { ar: '8–14 ساعة', en: '8–14 hours' }, value: '8_14', weights: weightsByQuestion.q2['8_14'] },
      { label: { ar: '15–25 ساعة', en: '15–25 hours' }, value: '15_25', weights: weightsByQuestion.q2['15_25'] },
      { label: { ar: 'أكثر من 25 ساعة', en: 'More than 25 hours' }, value: 'gt25', weights: weightsByQuestion.q2.gt25 },
    ],
  },
  {
    id: 'q3',
    text: { ar: 'خلال الشهر الماضي، أي نوع من الألعاب أخذ أكبر وقتك؟', en: 'In the last month, which type of game took most of your time?' },
    options: [
      { label: { ar: 'ألعاب التصويب', en: 'Shooter games' }, value: 'shooter', weights: weightsByQuestion.q3.shooter },
      { label: { ar: 'ألعاب الرياضة', en: 'Sports games' }, value: 'sports', weights: weightsByQuestion.q3.sports },
      { label: { ar: 'ألعاب القصة / الفردية', en: 'Story / single-player games' }, value: 'story', weights: weightsByQuestion.q3.story },
      { label: { ar: 'ألعاب المحاكاة / البناء', en: 'Simulation / building games' }, value: 'sim', weights: weightsByQuestion.q3.sim },
      { label: { ar: 'ألعاب كلاسيكية / ريترو', en: 'Classic / retro games' }, value: 'retro', weights: weightsByQuestion.q3.retro },
      { label: { ar: 'ألعاب جماعية / حفلات', en: 'Multiplayer / party games' }, value: 'party', weights: weightsByQuestion.q3.party },
      { label: { ar: 'مزيج من أنواع مختلفة', en: 'A mix of different types' }, value: 'mix', weights: weightsByQuestion.q3.mix },
    ],
  },
  {
    id: 'q4',
    text: { ar: 'ما الذي يجذبك عادةً لتجربة لعبة جديدة؟', en: 'What usually attracts you to a new game?' },
    options: [
      { label: { ar: 'التحدي وإتقان اللعب', en: 'Challenge and mastering gameplay' }, value: 'challenge', weights: weightsByQuestion.q4.challenge },
      { label: { ar: 'القصة والعالم والاندماج', en: 'Story, world, and immersion' }, value: 'immersion', weights: weightsByQuestion.q4.immersion },
      { label: { ar: 'لعب هادئ بدون ضغط', en: 'Relaxed, pressure-free gameplay' }, value: 'relaxed', weights: weightsByQuestion.q4.relaxed },
      { label: { ar: 'فكرة جديدة أو مختلفة', en: 'A new or different idea' }, value: 'new_idea', weights: weightsByQuestion.q4.new_idea },
      { label: { ar: 'اللعب مع الأصدقاء', en: 'Playing with friends' }, value: 'friends', weights: weightsByQuestion.q4.friends },
    ],
  },
  {
    id: 'q5',
    text: { ar: 'ما السبب الرئيسي الذي يجعلك تلعب؟', en: 'What is the main reason you play games?' },
    options: [
      { label: { ar: 'المنافسة والفوز', en: 'Competition and winning' }, value: 'compete', weights: weightsByQuestion.q5.compete },
      { label: { ar: 'تجربة قصة', en: 'Experiencing a story' }, value: 'story_exp', weights: weightsByQuestion.q5.story_exp },
      { label: { ar: 'اكتشاف ألعاب أو أفكار جديدة', en: 'Discovering new games or ideas' }, value: 'discover', weights: weightsByQuestion.q5.discover },
      { label: { ar: 'الاسترخاء', en: 'Relaxation' }, value: 'relax', weights: weightsByQuestion.q5.relax },
      { label: { ar: 'قضاء وقت مع الآخرين', en: 'Spending time with others' }, value: 'others', weights: weightsByQuestion.q5.others },
      { label: { ar: 'التركيز على لعبة واحدة أحبها', en: 'Focusing on one game I really enjoy' }, value: 'one_game', weights: weightsByQuestion.q5.one_game },
    ],
  },
  {
    id: 'q6',
    text: { ar: 'كم لعبة تلعبها بشكل منتظم خلال الشهر؟', en: 'How many games do you play regularly in a month?' },
    options: [
      { label: { ar: 'لعبة واحدة', en: 'One' }, value: 'one', weights: weightsByQuestion.q6.one },
      { label: { ar: 'لعبتان', en: 'Two' }, value: 'two', weights: weightsByQuestion.q6.two },
      { label: { ar: 'ثلاث إلى أربع', en: 'Three to four' }, value: '3_4', weights: weightsByQuestion.q6['3_4'] },
      { label: { ar: 'خمس أو أكثر', en: 'Five or more' }, value: '5_plus', weights: weightsByQuestion.q6['5_plus'] },
    ],
  },
  {
    id: 'q7',
    text: { ar: 'هل لديك عادة لعبة أساسية ترجع لها؟', en: 'Do you usually have one main game you return to?' },
    options: [
      { label: { ar: 'نعم، دائمًا', en: 'Yes, always' }, value: 'yes_always', weights: weightsByQuestion.q7.yes_always },
      { label: { ar: 'نعم، غالبًا', en: 'Yes, most of the time' }, value: 'yes_most', weights: weightsByQuestion.q7.yes_most },
      { label: { ar: 'أحيانًا', en: 'Sometimes' }, value: 'sometimes', weights: weightsByQuestion.q7.sometimes },
      { label: { ar: 'لا', en: 'No' }, value: 'no', weights: weightsByQuestion.q7.no },
    ],
  },
  {
    id: 'q8',
    text: { ar: 'كم لعبة جديدة تجرّبها عادةً كل شهر؟', en: 'How many new games do you usually try each month?' },
    options: [
      { label: { ar: 'ولا لعبة', en: 'None' }, value: 'none', weights: weightsByQuestion.q8.none },
      { label: { ar: 'لعبة واحدة', en: 'One' }, value: 'one', weights: weightsByQuestion.q8.one },
      { label: { ar: 'لعبتان', en: 'Two' }, value: 'two', weights: weightsByQuestion.q8.two },
      { label: { ar: 'ثلاث أو أكثر', en: 'Three or more' }, value: '3_plus', weights: weightsByQuestion.q8['3_plus'] },
    ],
  },
  {
    id: 'q9',
    text: { ar: 'هل تعيد لعب الألعاب القديمة/الكلاسيكية التي تحبها؟', en: 'Do you replay older or classic games you enjoy?' },
    options: [
      { label: { ar: 'غالبًا', en: 'Often' }, value: 'often', weights: weightsByQuestion.q9.often },
      { label: { ar: 'أحيانًا', en: 'Sometimes' }, value: 'sometimes', weights: weightsByQuestion.q9.sometimes },
      { label: { ar: 'نادرًا', en: 'Rarely' }, value: 'rarely', weights: weightsByQuestion.q9.rarely },
      { label: { ar: 'أبدًا', en: 'Never' }, value: 'never', weights: weightsByQuestion.q9.never },
    ],
  },
  {
    id: 'q10',
    text: { ar: 'إلى أي درجة تؤثر الترندات أو صناع المحتوى على ما تلعبه؟', en: 'How much do trends or content creators influence what you play?' },
    options: [
      { label: { ar: 'كثير جدًا', en: 'Very much' }, value: 'very', weights: weightsByQuestion.q10.very },
      { label: { ar: 'إلى حد ما', en: 'Somewhat' }, value: 'somewhat', weights: weightsByQuestion.q10.somewhat },
      { label: { ar: 'نادرًا', en: 'Rarely' }, value: 'rarely', weights: weightsByQuestion.q10.rarely },
      { label: { ar: 'لا تؤثر أبدًا', en: 'Not at all' }, value: 'not_at_all', weights: weightsByQuestion.q10.not_at_all },
    ],
  },
  {
    id: 'q11',
    text: { ar: 'هل تفضل اللعب مع الأصدقاء؟', en: 'Do you prefer playing games with friends?' },
    options: [
      { label: { ar: 'نعم، دائمًا', en: 'Yes, always' }, value: 'yes_always', weights: weightsByQuestion.q11.yes_always },
      { label: { ar: 'أحيانًا', en: 'Sometimes' }, value: 'sometimes', weights: weightsByQuestion.q11.sometimes },
      { label: { ar: 'نادرًا', en: 'Rarely' }, value: 'rarely', weights: weightsByQuestion.q11.rarely },
      { label: { ar: 'لا', en: 'No' }, value: 'no', weights: weightsByQuestion.q11.no },
    ],
  },
  {
    id: 'q12',
    text: { ar: 'أي خيار يصفك أكثر كلاعب؟ (اختر الأقرب)', en: 'Which option best describes you as a gamer? (Choose the closest one)' },
    options: [
      { label: { ar: 'ألعب غالبًا على الجوال', en: 'I mainly play on my phone' }, value: 'MOB' },
      { label: { ar: 'أركز على ألعاب التصويب التنافسية', en: 'I focus on competitive shooters' }, value: 'SHO' },
      { label: { ar: 'ألعاب الرياضة هي اهتمامي الأساسي', en: 'Sports games are my main interest' }, value: 'SPO' },
      { label: { ar: 'عادةً ألتزم بلعبة أساسية واحدة', en: 'I usually stick to one main game' }, value: 'LOY' },
      { label: { ar: 'أحب الألعاب الكلاسيكية أو القديمة', en: 'I enjoy classic or older games' }, value: 'HIS' },
      { label: { ar: 'أحب تجربة ألعاب كثيرة ومختلفة', en: 'I like trying many different games' }, value: 'EXP' },
      { label: { ar: 'عادةً ألعب الأشياء المشهورة/الترند', en: 'I usually play what’s popular' }, value: 'TRE' },
      { label: { ar: 'ألعب غالبًا مع الأصدقاء', en: 'I mostly play with friends' }, value: 'SOC' },
      { label: { ar: 'ألعب أساسًا للقصة والاندماج', en: 'I play mainly for story and immersion' }, value: 'STO' },
      { label: { ar: 'ألعب للاسترخاء وليس للمنافسة', en: 'I play to relax, not to compete' }, value: 'CHI' },
    ],
  },
];

function GamerTestContent() {
  const { language } = useTranslation();
  const router = useRouter();
  const searchParams = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [educationLevel, setEducationLevel] = useState('');
  const [attendedFirstEdition, setAttendedFirstEdition] = useState('');
  const [playerNameDefault, setPlayerNameDefault] = useState('');
  const [emailDefault, setEmailDefault] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<SubmissionStatus | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [accountProfile, setAccountProfile] = useState<{ fullName: string; email: string } | null>(null);
  const languageKey = language as LanguageKey;

  const labels = useMemo(() => {
    return {
      heading: {
        ar: 'اكتشف نوعك كقيمر',
        en: 'Discover Your Gamer Type',
      },
      subheading: {
        ar: 'أجب على أسئلة سريعة لمعرفة أسلوب لعبك.',
        en: 'Answer a few quick questions to see your gaming style.',
      },
      playerName: { ar: 'الاسم', en: 'Name' },
      email: { ar: 'البريد الإلكتروني', en: 'Email address' },
      educationLevel: { ar: 'المرحلة الدراسية', en: 'Education stage' },
      attendedFirstEdition: { ar: 'حضرت النسخة الأولى من Gaming+ ؟', en: 'Did you attend the first Gaming+ edition?' },
      yes: { ar: 'نعم', en: 'Yes' },
      no: { ar: 'لا', en: 'No' },
      required: { ar: 'هذا الحقل مطلوب', en: 'This field is required' },
      emailValidation: {
        ar: 'الإيميل غير صحيح',
        en: 'Please enter a valid email address.',
      },
      terms: {
        ar: 'أوافق على الشروط والأحكام وسياسة الخصوصية.',
        en: 'I agree to the terms & privacy policy.',
      },
      termsValidation: {
        ar: 'يجب الموافقة على الشروط والأحكام.',
        en: 'You must accept the terms and conditions.',
      },
      register: { ar: 'إرسال الإجابات', en: 'Submit answers' },
      topGame: {
        ar: 'ما اللعبة التي لديها أعلى وقت لعب عندك؟ (اسم اللعبة فقط)',
        en: 'Which game has the highest playtime in your library? (Game title only)',
      },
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
      infoTitle: {
        ar: 'أكمل معلوماتك',
        en: 'Fill your information',
      },
      infoAction: {
        ar: 'تسجيل الدخول / إنشاء حساب',
        en: 'Sign in / Create account',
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
  const isSignedIn = !!accountProfile?.email;
  const getFieldValue = useCallback((name: string) => {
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
  const openAccountModal = useCallback(() => {
    if (typeof window === 'undefined') return;
    window.dispatchEvent(new Event('gamingplus-account-open'));
  }, []);

  useEffect(() => {
    const caseKey = searchParams.get('case')?.toUpperCase();
    if (!caseKey) return;
    const preset = testCases[caseKey];
    if (!preset) return;
    setAnswers({ ...preset.answers });
    setEducationLevel(preset.educationLevel || '');
    setAttendedFirstEdition(preset.attendedFirstEdition || '');
    setPlayerNameDefault(preset.playerName || '');
    setEmailDefault(preset.email || '');
    setErrors({});
    setStatus(null);
  }, [searchParams]);

  const loadAccountProfile = useCallback(() => {
    if (typeof window === 'undefined') return;
    const stored = window.localStorage.getItem('gamingplus-account');
    if (!stored) {
      setAccountProfile(null);
      return;
    }
    try {
      const parsed = JSON.parse(stored) as { fullName?: string; email?: string };
      if (!parsed?.email) {
        setAccountProfile(null);
        return;
      }
      setAccountProfile({
        fullName: parsed.fullName || parsed.email,
        email: parsed.email,
      });
      setPlayerNameDefault(parsed.fullName || parsed.email);
      setEmailDefault(parsed.email);
    } catch (error) {
      console.error('Failed to restore account profile', error);
      setAccountProfile(null);
    }
  }, []);

  useEffect(() => {
    loadAccountProfile();
  }, [loadAccountProfile]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleAccountUpdate = () => loadAccountProfile();
    window.addEventListener('gamingplus-account-updated', handleAccountUpdate);
    return () => {
      window.removeEventListener('gamingplus-account-updated', handleAccountUpdate);
    };
  }, [loadAccountProfile]);

  useEffect(() => {
    if (!accountProfile?.email) return;
    let isCancelled = false;

    const fetchVisitorInfo = async () => {
    const { data, error } = await supabase
      .from('visitors')
      .select('first_gamingPlus,study')
      .eq('email', accountProfile.email)
      .limit(1);

    if (error || isCancelled) return;
    const record = data?.[0];
    if (!record) return;

    setAttendedFirstEdition((prev) =>
      record.first_gamingPlus === true ? 'yes' : record.first_gamingPlus === false ? 'no' : prev
    );
    setEducationLevel((prev) => (record.study && !prev ? record.study : prev));
    };

    fetchVisitorInfo();

    return () => {
      isCancelled = true;
    };
  }, [accountProfile?.email]);

  const clearError = useCallback((key: string) => {
    setErrors((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }, []);

  const handleAnswerChange = useCallback((questionId: string, value: string) => {
    setAnswers((prev) => {
      if (prev[questionId] === value) return prev;
      return { ...prev, [questionId]: value };
    });
    clearError(questionId);
    setStatus(null);
  }, [clearError]);

  const handleEducationChange = useCallback((value: string) => {
    setEducationLevel(value);
    clearError('educationLevel');
    setStatus(null);
  }, [clearError]);

  const handleAttendedChange = useCallback((value: string) => {
    setAttendedFirstEdition(value);
    clearError('attendedFirstEdition');
    setStatus(null);
  }, [clearError]);

  const validate = () => {
    const newErrors: Record<string, string> = {};

    const requiredInfoFields = isSignedIn
      ? []
      : ['playerName', 'email', 'educationLevel', 'attendedFirstEdition'];

    requiredInfoFields.forEach((field) => {
      if (!getFieldValue(field)) {
        newErrors[field] = labels.required[languageKey];
      }
    });

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const emailValue = getFieldValue('email');
    if (emailValue && !emailPattern.test(emailValue)) {
      newErrors.email = labels.emailValidation[languageKey];
    }

    questions.forEach((question) => {
      if (!answers[question.id]) {
        newErrors[question.id] = labels.required[languageKey];
      }
    });

    if (!getFieldValue('q13').trim()) {
      newErrors.q13 = labels.required[languageKey];
    }

    const termsAccepted = (formRef.current?.elements.namedItem('termsAccepted') as HTMLInputElement | null)
      ?.checked ?? false;
    if (!termsAccepted) {
      newErrors.termsAccepted = labels.termsValidation[languageKey];
    }

    setErrors(newErrors);
    const isValid = Object.keys(newErrors).length === 0;
    if (!isValid) {
      const firstKey = Object.keys(newErrors)[0];
      if (typeof document !== 'undefined') {
        const target = document.getElementById(firstKey);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
          if ('focus' in target) {
            try {
              (target as HTMLElement).focus();
            } catch {
              // ignore focus errors for non-focusable elements
            }
          }
        }
      }
    }
    return isValid;
  };

  const applyBonuses = (
    rawScores: Record<SegmentCode, number>,
    bonuses?: Array<{ segment: SegmentCode; add: number }>
  ) => {
    if (!bonuses?.length) return rawScores;
    const next = { ...rawScores };
    bonuses.forEach((bonus) => {
      next[bonus.segment] += bonus.add;
    });
    return next;
  };

  const calculateSegmentResult = () => {
    let rawScores = allSegments.reduce((acc, segment) => {
      acc[segment] = 0;
      return acc;
    }, {} as Record<SegmentCode, number>);

    const scoredQuestions = questions.filter((question) => question.id !== 'q12');

    scoredQuestions.forEach((question) => {
      const selectedValue = answers[question.id];
      const weights = weightsByQuestion[question.id]?.[selectedValue];
      if (!weights) return;
      Object.entries(weights).forEach(([segment, value]) => {
        rawScores[segment as SegmentCode] += value ?? 0;
      });
    });

    rawScores = applyBonuses(rawScores);

    const normalizedScores = allSegments.reduce((acc, segment) => {
      acc[segment] = maxRawScore[segment] ? rawScores[segment] / maxRawScore[segment] : 0;
      return acc;
    }, {} as Record<SegmentCode, number>);

    const sortedSegments = [...allSegments].sort((a, b) => normalizedScores[b] - normalizedScores[a]);
    const top1 = sortedSegments[0];
    const top2 = sortedSegments[1];
    let appliedQ12 = false;

    if (top1 && top2 && normalizedScores[top1] - normalizedScores[top2] <= 0.05) {
      const q12Selection = answers.q12 as SegmentCode | undefined;
      if (q12Selection && allSegments.includes(q12Selection)) {
        rawScores = applyBonuses(rawScores, [{ segment: q12Selection, add: 10 }]);
        appliedQ12 = true;
      }
    }

    const normalizedAfterTie = allSegments.reduce((acc, segment) => {
      acc[segment] = maxRawScore[segment] ? rawScores[segment] / maxRawScore[segment] : 0;
      return acc;
    }, {} as Record<SegmentCode, number>);

    const winnerCode = [...allSegments].sort((a, b) => normalizedAfterTie[b] - normalizedAfterTie[a])[0];
    const winnerLabel = segmentLabels[languageKey][winnerCode];
    const topGameTitle = getFieldValue('q13').trim();

    return {
      winnerCode,
      winnerLabel,
      rawScores,
      normalizedScores: normalizedAfterTie,
      appliedQ12,
      topGameTitle,
    };
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setStatus(null);

    const segmentResult = calculateSegmentResult();
    const submissionName =
      accountProfile?.fullName?.trim() || getFieldValue('playerName').trim() || accountProfile?.email || '';
    const submissionEmail =
      (accountProfile?.email || getFieldValue('email').trim()).toLowerCase();
    const stageLabel = educationLevel
      ? educationLevels.find((item) => item.value === educationLevel)?.label[languageKey] ||
        educationLevel
      : languageKey === 'ar'
        ? 'غير محدد'
        : 'Not provided';
    const attendedValue =
      attendedFirstEdition === ''
        ? null
        : attendedFirstEdition === 'yes';

    const topGameValue = getFieldValue('q13').trim();
    const payload = {
      full_name: submissionName,
      email: submissionEmail,
      stage: stageLabel,
      attended_gplus1: attendedValue,
      answers: { ...answers, q13: topGameValue },
      gamer_segment_code: segmentResult.winnerCode,
      gamer_segment_label: segmentResult.winnerLabel,
      top_game: topGameValue,
      raw_scores: segmentResult.rawScores,
      normalized_scores: segmentResult.normalizedScores,
      applied_q12: segmentResult.appliedQ12,
      language: languageKey,
      user_agent: typeof navigator !== 'undefined' ? navigator.userAgent : null,
    };

    try {
      const { error } = await supabase.from('gamer_test_submissions').insert([payload]);
      if (error) {
        console.error('Supabase insert failed', {
          code: error.code,
          message: error.message,
          details: error.details,
          hint: error.hint,
          payload,
        });
        throw new Error(error.message || 'Failed request');
      }

      console.log('answers', answers);
      console.log('raw', segmentResult.rawScores);
      console.log('norm', segmentResult.normalizedScores);
      console.log('winner', segmentResult.winnerCode, segmentResult.winnerLabel, 'appliedQ12?', segmentResult.appliedQ12);

      if (isSignedIn && submissionEmail) {
        await fetch('/api/gamer-type', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: submissionEmail }),
        });
      }

      formRef.current?.reset();
      setAnswers({});
      setEducationLevel('');
      setAttendedFirstEdition('');
      router.push(
        `/gamerTest/result?segment=${segmentResult.winnerCode}&label=${encodeURIComponent(
          segmentResult.winnerLabel
        )}&topGame=${encodeURIComponent(segmentResult.topGameTitle)}`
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
            ref={formRef}
            onSubmit={handleSubmit}
            dir={formDirection}
            className="bg-black/50 rounded-3xl backdrop-blur-md border border-white/10 shadow-2xl shadow-primary-pink/10 p-6 sm:p-10 space-y-8"
          >
            {!isSignedIn ? (
              <section className="rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-6">
                <div className={`mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between ${textAlign}`}>
                  <p className={`text-base sm:text-lg font-semibold text-white ${fontFamily}`}>
                    {labels.infoTitle[languageKey]}
                  </p>
                  <button
                    type="button"
                    onClick={openAccountModal}
                    className={`self-start rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white/80 transition-all hover:border-white/40 hover:text-white ${
                      language === 'ar' ? 'font-mokhtar' : 'font-sinter'
                    }`}
                  >
                    {labels.infoAction[languageKey]}
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <FormField
                    key={`playerName-${emailDefault || 'anon'}-${playerNameDefault || 'anon'}`}
                    id="playerName"
                    label={labels.playerName[languageKey]}
                    defaultValue={playerNameDefault}
                    inputMode="text"
                    error={errors.playerName}
                    language={languageKey}
                  />
                  <FormField
                    key={`email-${emailDefault || 'anon'}`}
                    id="email"
                    label={labels.email[languageKey]}
                    defaultValue={emailDefault}
                    type="email"
                    inputMode="email"
                    error={errors.email}
                    language={languageKey}
                  />
                  <SelectField
                    id="educationLevel"
                    label={labels.educationLevel[languageKey]}
                    value={educationLevel}
                    onChange={handleEducationChange}
                    options={educationLevels.map((item) => ({ label: item.label[languageKey], value: item.value }))}
                    error={errors.educationLevel}
                    language={languageKey}
                  />
                  <SelectField
                    id="attendedFirstEdition"
                    label={labels.attendedFirstEdition[languageKey]}
                    value={attendedFirstEdition}
                    onChange={handleAttendedChange}
                    options={[
                      { label: labels.yes[languageKey], value: 'yes' },
                      { label: labels.no[languageKey], value: 'no' },
                    ]}
                    error={errors.attendedFirstEdition}
                    language={languageKey}
                  />
                </div>
              </section>
            ) : null}

            <section className="space-y-6">
              {questions.map((question) => (
                  <QuestionCard
                    key={question.id}
                    question={question}
                    value={answers[question.id]}
                    onChange={handleAnswerChange}
                    language={languageKey}
                    error={errors[question.id]}
                  />
                ))}
              <FormField
                id="q13"
                label={labels.topGame[languageKey]}
                inputMode="text"
                error={errors.q13}
                language={languageKey}
              />
            </section>

            <div className={`flex items-start gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <input
                id="terms"
                type="checkbox"
                name="termsAccepted"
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

export default function GamerTestPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-white">Loading...</div>}>
      <GamerTestContent />
    </Suspense>
  );
}

interface FormFieldProps {
  id: string;
  label: string;
  defaultValue?: string;
  error?: string;
  type?: 'text' | 'email';
  inputMode?: 'text' | 'numeric' | 'email' | 'tel';
  disabled?: boolean;
  language: LanguageKey;
}

const FormField = ({
  id,
  label,
  defaultValue,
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
          name={id}
          type={type}
          inputMode={inputMode}
          disabled={disabled}
          defaultValue={defaultValue}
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
          name={id}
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

const QuestionCard = memo(({ question, value, onChange, language, error }: QuestionCardProps) => {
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
});

QuestionCard.displayName = 'QuestionCard';
