'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import {
  getCommitteeColor,
  getMemberRoleLabel,
  shouldHideMemberTeam,
  type CommitteeGroup,
  type Member,
} from '@/lib/members';

interface MembersCarouselProps {
  committee: CommitteeGroup;
}

function getMemberName(member: Member): string {
  return `${member.En_First_Name ?? ''} ${member.En_Last_Name ?? ''}`.trim() || 'Unknown Member';
}

function getMemberRole(member: Member): string {
  return getMemberRoleLabel(member);
}

function getMemberTeam(member: Member): string {
  return member.Team?.Name ?? member.Team?.Ar_Name ?? 'No team assigned';
}

export function MembersCarousel({ committee }: MembersCarouselProps) {
  const [memberCarouselIndex, setMemberCarouselIndex] = useState(0);

  useEffect(() => {
    setMemberCarouselIndex(0);
  }, [committee]);

  const members = committee.members;
  const committeeColor = getCommitteeColor(committee.name, '#21D083', 0);

  if (members.length === 0) {
    return null;
  }

  const handleMemberPrev = () => {
    setMemberCarouselIndex((prev) => {
      const totalMembers = members.length;
      return prev === 0 ? totalMembers - 1 : prev - 1;
    });
  };

  const handleMemberNext = () => {
    setMemberCarouselIndex((prev) => {
      const totalMembers = members.length;
      return prev === totalMembers - 1 ? 0 : prev + 1;
    });
  };

  const getMemberCardStyle = (index: number) => {
    const diff = (index - memberCarouselIndex + members.length) % members.length;
    const adjustedDiff = diff > members.length / 2 ? diff - members.length : diff;

    if (adjustedDiff === 0) {
      return {
        transform: 'translateX(0%) scale(1)',
        opacity: 1,
        zIndex: 10,
      };
    }

    if (adjustedDiff === 1) {
      return {
        transform: 'translateX(115%) scale(0.8)',
        opacity: 0.65,
        zIndex: 9,
      };
    }

    if (adjustedDiff === 2) {
      return {
        transform: 'translateX(235%) scale(0.65)',
        opacity: 0.4,
        zIndex: 8,
      };
    }

    if (adjustedDiff === 3) {
      return {
        transform: 'translateX(312%) scale(0.7)',
        opacity: 0.5,
        zIndex: 7,
      };
    }

    if (adjustedDiff === 4) {
      return {
        transform: 'translateX(420%) scale(0.6)',
        opacity: 0.4,
        zIndex: 6,
      };
    }

    if (adjustedDiff === -1) {
      return {
        transform: 'translateX(-115%) scale(0.8)',
        opacity: 0.65,
        zIndex: 9,
      };
    }

    if (adjustedDiff === -2) {
      return {
        transform: 'translateX(-235%) scale(0.65)',
        opacity: 0.4,
        zIndex: 8,
      };
    }

    if (adjustedDiff === -3) {
      return {
        transform: 'translateX(-312%) scale(0.7)',
        opacity: 0.5,
        zIndex: 7,
      };
    }

    if (adjustedDiff === -4) {
      return {
        transform: 'translateX(-420%) scale(0.6)',
        opacity: 0.4,
        zIndex: 6,
      };
    }

    return {
      transform: `translateX(${adjustedDiff > 0 ? '500%' : '-500%'}) scale(0.5)`,
      opacity: 0,
      zIndex: 0,
    };
  };

  return (
    <section className="mt-8 md:-mt-16 mb-14 md:mb-12">
      <h2
        className="members-section-title text-center mb-5 md:mb-0 text-4xl md:text-6xl lg:text-7xl font-sinter font-semibold px-5"
        style={{ color: committeeColor }}
      >
        {committee.name}
      </h2>

      <div className="relative px-2 md:px-20 mt-4 md:-mt-1">
        <button
          onClick={handleMemberPrev}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 hidden md:flex w-11 h-11 md:w-16 md:h-16 rounded-full items-center justify-center transition-colors"
          style={{ backgroundColor: `${committeeColor}20` }}
          onMouseEnter={(event) => {
            event.currentTarget.style.backgroundColor = `${committeeColor}40`;
          }}
          onMouseLeave={(event) => {
            event.currentTarget.style.backgroundColor = `${committeeColor}20`;
          }}
        >
          <ChevronLeft style={{ color: committeeColor }} size={24} />
        </button>
        <button
          onClick={handleMemberNext}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 hidden md:flex w-11 h-11 md:w-16 md:h-16 rounded-full items-center justify-center transition-colors"
          style={{ backgroundColor: `${committeeColor}20` }}
          onMouseEnter={(event) => {
            event.currentTarget.style.backgroundColor = `${committeeColor}40`;
          }}
          onMouseLeave={(event) => {
            event.currentTarget.style.backgroundColor = `${committeeColor}20`;
          }}
        >
          <ChevronRight style={{ color: committeeColor }} size={24} />
        </button>

        <div className="md:hidden px-3">
          {(() => {
            const member = members[memberCarouselIndex];
            const memberName = getMemberName(member);
            const memberRole = getMemberRole(member);
            const memberTeam = getMemberTeam(member);
            const hideMemberTeam = shouldHideMemberTeam(member);
            const imageSrc = member.Pic_url || '/portrait.png';

            return (
              <div className="mx-auto w-full max-w-sm">
                <div
                  className="bg-[#FCFCFC]/5 backdrop-blur-md rounded-[1.75rem] px-6 py-8 border-2 shadow-[0_20px_60px_rgba(0,0,0,0.28)]"
                  style={{ borderColor: `${committeeColor}80` }}
                >
                  <div className="w-28 h-28 mx-auto mb-5 relative">
                    <Image
                      src="/Pixel Circle.png"
                      alt="pixel background"
                      fill
                      sizes="112px"
                      className="object-contain"
                      style={{ filter: `drop-shadow(0 0 15px ${committeeColor}60)` }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Image
                        unoptimized
                        src={imageSrc}
                        alt={memberName}
                        width={120}
                        height={120}
                        className="w-[7.5rem] h-[7.5rem] rounded-full object-cover"
                      />
                    </div>
                  </div>
                  <h3 className="text-[#FCFCFC] text-center mb-4 text-[1.75rem] font-sinter font-semibold tracking-[-0.03em] leading-tight">
                    {memberName}
                  </h3>
                  <p
                    className="text-center mb-5 text-xs font-sinter font-medium uppercase tracking-[0.16em]"
                    style={{ color: committeeColor }}
                  >
                    {memberRole}
                  </p>
                  {!hideMemberTeam && (
                    <div className="flex items-center justify-center bg-white/10 rounded-xl py-3 px-4 w-full mx-auto">
                      <span className="members-body-text text-center text-xs text-white/70 font-sinter font-medium uppercase tracking-[0.14em]">
                        {memberTeam}
                      </span>
                    </div>
                  )}
                </div>
                <div className="mt-5 flex items-center justify-between gap-3 px-1">
                  <button
                    onClick={handleMemberPrev}
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-colors"
                    style={{ color: committeeColor }}
                    aria-label="Previous member"
                  >
                    <ChevronLeft size={22} />
                  </button>
                  <div className="min-w-0 flex-1 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-center shadow-[0_10px_30px_rgba(0,0,0,0.18)]">
                    <p className="members-body-text text-[0.7rem] uppercase tracking-[0.2em] text-white/55 font-sinter">
                      Member
                    </p>
                    <p className="mt-1 text-sm font-sinter font-medium text-white/80">
                      {memberCarouselIndex + 1} / {members.length}
                    </p>
                  </div>
                  <button
                    onClick={handleMemberNext}
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-colors"
                    style={{ color: committeeColor }}
                    aria-label="Next member"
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
            {members.map((member, index) => {
              const style = getMemberCardStyle(index);
              const memberName = getMemberName(member);
              const memberRole = getMemberRole(member);
              const memberTeam = getMemberTeam(member);
              const hideMemberTeam = shouldHideMemberTeam(member);
              const imageSrc = member.Pic_url || '/portrait.png';

              return (
                <div
                  key={member.Member_Id}
                  className="absolute w-[380px] transition-all duration-500 ease-out"
                  style={style}
                >
                  <div
                    className="bg-[#FCFCFC]/5 backdrop-blur-md rounded-3xl p-6 border-2"
                    style={{ borderColor: `${committeeColor}80` }}
                  >
                    <div className="w-36 h-36 mx-auto mb-4 relative">
                      <Image
                        src="/Pixel Circle.png"
                        alt="pixel background"
                        fill
                        sizes="144px"
                        className="object-contain"
                        style={{ filter: `drop-shadow(0 0 15px ${committeeColor}60)` }}
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Image
                          unoptimized
                          src={imageSrc}
                          alt={memberName}
                          width={160}
                          height={160}
                          className="w-40 h-40 rounded-full object-cover"
                        />
                      </div>
                    </div>
                    <h3
                      className="text-[#FCFCFC] text-center mb-3 text-2xl md:text-[1.75rem] font-sinter font-semibold tracking-[-0.03em] leading-tight"
                    >
                      {memberName}
                    </h3>
                    <p
                      className="text-center mb-4 text-sm md:text-base font-sinter font-medium uppercase tracking-[0.16em]"
                      style={{ color: committeeColor }}
                    >
                      {memberRole}
                    </p>
                    {!hideMemberTeam && (
                      <div className="flex items-center justify-center bg-white/10 rounded-xl py-2 px-4 w-fit mx-auto">
                        <span
                          className="members-body-text text-xs md:text-sm text-white/70 font-sinter font-medium uppercase tracking-[0.14em]"
                        >
                          {memberTeam}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
