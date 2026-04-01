'use client';

import { useEffect, useState } from 'react';
import {
  Briefcase,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Code,
  Handshake,
  Megaphone,
  Truck,
  type LucideIcon,
} from 'lucide-react';

import { getCommitteeColor, type CommitteeGroup } from '@/lib/members';

interface CommitteesCarouselProps {
  committees: CommitteeGroup[];
  onSelectCommittee?: (committee: CommitteeGroup) => void;
}

function resolveCommitteeTheme(name: string, index: number): { color: string; Icon: LucideIcon } {
  const normalizedName = name.toLowerCase();
  const color = getCommitteeColor(name, '#21D083', index);

  if (normalizedName.includes('project management') || normalizedName.includes('pmo')) {
    return { color, Icon: Briefcase };
  }

  if (
    normalizedName === 'pr' ||
    normalizedName.includes('partnership') ||
    normalizedName.includes('public relation') ||
    normalizedName.includes('stage')
  ) {
    return { color, Icon: Handshake };
  }

  if (normalizedName.includes('marketing') || normalizedName.includes('media')) {
    return { color, Icon: Megaphone };
  }

  if (
    normalizedName === 'tech' ||
    normalizedName.includes('tech') ||
    normalizedName.includes('technology') ||
    normalizedName.includes('competition')
  ) {
    return { color, Icon: Code };
  }

  if (normalizedName.includes('event') || normalizedName.includes('exhibition')) {
    return { color, Icon: Calendar };
  }

  if (normalizedName.includes('operation') || normalizedName.includes('logistic')) {
    return { color, Icon: Truck };
  }

  return {
    color,
    Icon: Briefcase,
  };
}

export function CommitteesCarousel({ committees, onSelectCommittee }: CommitteesCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setCurrentIndex(0);
  }, [committees]);

  useEffect(() => {
    if (!onSelectCommittee || committees.length === 0) {
      return;
    }

    onSelectCommittee(committees[currentIndex]);
  }, [committees, currentIndex, onSelectCommittee]);

  if (committees.length === 0) {
    return null;
  }

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? committees.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === committees.length - 1 ? 0 : prev + 1));
  };

  const getCardStyle = (index: number) => {
    const diff = (index - currentIndex + committees.length) % committees.length;
    const adjustedDiff = diff > committees.length / 2 ? diff - committees.length : diff;

    if (adjustedDiff === 0) {
      return {
        transform: 'translateX(0) scale(1)',
        opacity: 1,
        zIndex: 3,
      };
    }

    if (adjustedDiff === 1) {
      return {
        transform: 'translateX(80%) scale(0.85)',
        opacity: 0.4,
        zIndex: 2,
      };
    }

    if (adjustedDiff === -1) {
      return {
        transform: 'translateX(-80%) scale(0.85)',
        opacity: 0.4,
        zIndex: 2,
      };
    }

    return {
      transform: `translateX(${adjustedDiff > 0 ? '200%' : '-200%'}) scale(0.7)`,
      opacity: 0,
      zIndex: 1,
    };
  };

  return (
    <section className="mt-6 md:mt-0 mb-8 md:mb-0">
      <h2
        className="members-section-title text-[#FCFCFC] text-center mt-0 mb-2 md:mb-0 text-4xl md:text-5xl font-sinter font-semibold"
      >
        Our Committees
      </h2>

      <div className="relative px-2 md:px-20 mt-3 md:-mt-8">
        <button
          onClick={handlePrev}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 hidden md:flex w-11 h-11 md:w-16 md:h-16 bg-[#03E0DE]/20 hover:bg-[#03E0DE]/40 rounded-full items-center justify-center transition-colors"
        >
          <ChevronLeft className="text-[#03E0DE]" size={24} />
        </button>
        <button
          onClick={handleNext}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 hidden md:flex w-11 h-11 md:w-16 md:h-16 bg-[#03E0DE]/20 hover:bg-[#03E0DE]/40 rounded-full items-center justify-center transition-colors"
        >
          <ChevronRight className="text-[#03E0DE]" size={24} />
        </button>

        <div className="md:hidden pt-6 px-3">
          {(() => {
            const committee = committees[currentIndex];
            const { color, Icon } = resolveCommitteeTheme(committee.name, currentIndex);

            return (
              <div className="mx-auto w-full max-w-sm">
                <button
                  onClick={() => setCurrentIndex(currentIndex)}
                  className="w-full bg-gradient-to-br from-[#161616] to-[#1a1a1a] border-2 rounded-[1.75rem] px-7 py-9 shadow-[0_20px_60px_rgba(0,0,0,0.28)]"
                  style={{ borderColor: `${color}80` }}
                >
                  <div
                    className="w-24 h-24 rounded-2xl mx-auto mb-7 flex items-center justify-center"
                    style={{ backgroundColor: `${color}20` }}
                  >
                    <div style={{ color }}>
                      <Icon size={42} />
                    </div>
                  </div>
                  <h3
                    className="text-center text-[16px] font-sinter font-semibold tracking-[-0.02em] leading-[1.2]"
                    style={{ color }}
                  >
                    {committee.name}
                  </h3>
                  <p className="members-body-text mt-5 text-center text-[0.8rem] text-white/70 font-sinter font-medium uppercase tracking-[0.18em]">
                    {committee.members.length} members
                  </p>
                </button>
                <div className="mt-5 flex items-center justify-between gap-3 px-1">
                  <button
                    onClick={handlePrev}
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-colors"
                    style={{ color }}
                    aria-label="Previous committee"
                  >
                    <ChevronLeft size={22} />
                  </button>
                  <div className="min-w-0 flex-1 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-center shadow-[0_10px_30px_rgba(0,0,0,0.18)]">
                    <p className="members-body-text text-[0.7rem] uppercase tracking-[0.2em] text-white/55 font-sinter">
                      Committee
                    </p>
                    <p className="mt-1 text-sm font-sinter font-medium text-white/80">
                      {currentIndex + 1} / {committees.length}
                    </p>
                  </div>
                  <button
                    onClick={handleNext}
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-colors"
                    style={{ color }}
                    aria-label="Next committee"
                  >
                    <ChevronRight size={22} />
                  </button>
                </div>
              </div>
            );
          })()}
        </div>

        <div
          className="relative hidden md:block h-[700px] overflow-hidden"
          style={{
            maskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)',
          }}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            {committees.map((committee, index) => {
              const style = getCardStyle(index);
              const { color, Icon } = resolveCommitteeTheme(committee.name, index);

              return (
                <div
                  key={`${committee.id ?? committee.name}-${index}`}
                  className="absolute w-[550px] transition-all duration-500 ease-out"
                  style={style}
                >
                  <button
                    onClick={() => setCurrentIndex(index)}
                    className="w-full bg-gradient-to-br from-[#161616] to-[#1a1a1a] border-2 rounded-3xl p-12 transition-all duration-300 hover:scale-105"
                    style={{ borderColor: `${color}80` }}
                    disabled={index !== currentIndex}
                  >
                    <div
                      className="w-28 h-28 rounded-2xl mx-auto mb-8 flex items-center justify-center"
                      style={{ backgroundColor: `${color}20` }}
                    >
                      <div style={{ color }}>
                        <Icon size={48} />
                      </div>
                    </div>
                    <h3
                      className="text-center text-2xl md:text-3xl font-sinter font-semibold tracking-[-0.03em] leading-tight"
                      style={{ color }}
                    >
                      {committee.name}
                    </h3>
                    <p
                      className="members-body-text mt-4 text-center text-sm md:text-base text-white/70 font-sinter font-medium uppercase tracking-[0.18em]"
                    >
                      {committee.members.length} members
                    </p>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
