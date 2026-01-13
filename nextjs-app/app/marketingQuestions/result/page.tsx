'use client';

import { Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import MinimalNavBar from '../../../components/MinimalNavBar';
import BackgroundParticlesClient from '../../../components/BackgroundParticlesClient';
import Link from 'next/link';

function ResultContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const score = searchParams.get('score');
  const percent = searchParams.get('percent');
  const total = searchParams.get('total');

  const parsedScore = score ? Number(score) : null;
  const parsedPercent = percent ? Number(percent) : null;
  const parsedTotal = total ? Number(total) : null;

  const displayPoints =
    Number.isFinite(parsedScore) && Number.isFinite(parsedTotal)
      ? `${parsedScore} / ${parsedTotal}`
      : Number.isFinite(parsedScore)
        ? `${parsedScore}`
        : '—';
  const displayPercent = Number.isFinite(parsedPercent) ? `${parsedPercent}%` : null;

  return (
    <div className="min-h-screen bg-main-gradient bg-subtle-glow relative overflow-hidden text-white">
      <MinimalNavBar />
      <BackgroundParticlesClient />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center space-y-8"
        >
          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-sinter">
              Thanks for your time
            </h1>
            <p className="text-lg text-gray-200 font-sinter">Your total score is</p>
          </div>

          <div className="flex justify-center">
            <div className="relative">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border-4 border-[#ec0144] bg-[#ec0144]/10 flex items-center justify-center text-3xl sm:text-4xl font-bold text-white">
                {displayPoints}
              </div>
              <div className="absolute inset-0 rounded-full border border-[#ec0144]/40 animate-pulse" />
            </div>
          </div>

          {displayPercent && (
            <p className="text-base sm:text-lg text-gray-300 font-sinter">
              ({displayPercent})
            </p>
          )}

          <div className="flex justify-center gap-4">
            <button
              onClick={() => router.push('/marketingQuestions')}
              className="px-6 py-3 rounded-full font-semibold bg-white/10 hover:bg-white/15 border border-white/15 transition"
            >
              Retake Quiz
            </button>
            <Link
              href="/"
              className="px-6 py-3 rounded-full font-semibold bg-gradient-to-r from-[#ec0144] via-[#cb01b6] to-[#ec0144] shadow-lg shadow-primary-pink/30"
            >
              Home
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function MarketingResultPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-white">Loading...</div>}>
      <ResultContent />
    </Suspense>
  );
}
