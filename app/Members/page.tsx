'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { CommitteesCarousel } from '@/components/CommitteesCarousel';
import { MembersCarousel } from '@/components/MembersCarousel';
import {
  getCommitteeColor,
  getMemberRoleLabel,
  type CommitteeGroup,
  type Member,
  type MembersApiResponse,
} from '@/lib/members';

function getMemberName(member: Member | null): string {
  if (!member) {
    return 'Gaming+ Member';
  }

  return `${member.En_First_Name} ${member.En_Last_Name ?? ''}`.trim();
}

function getMemberRole(member: Member | null): string {
  if (!member) {
    return 'Featured Member';
  }

  return getMemberRoleLabel(member);
}

function getRolePriority(member: Member): number {
  const role = getMemberRole(member);

  switch (role) {
    case 'Committee Leader':
      return 0;
    case 'President':
      return 1;
    case 'Committee Vice Leader':
      return 2;
    case 'Vice President':
      return 3;
    case 'Consultant':
      return 4;
    case 'Team Leader':
      return 5;
    case 'Vice Team Leader':
      return 6;
    default:
      return 7;
  }
}

function sortCommitteeMembers(members: Member[]): Member[] {
  return [...members].sort((left, right) => {
    const priorityDiff = getRolePriority(left) - getRolePriority(right);
    if (priorityDiff !== 0) {
      return priorityDiff;
    }

    const leftName = getMemberName(left).toLowerCase();
    const rightName = getMemberName(right).toLowerCase();
    return leftName.localeCompare(rightName);
  });
}

function pickFeaturedMember(members: Member[]): Member | null {
  if (members.length === 0) {
    return null;
  }

  const president = members.find((member) => getMemberRole(member) === 'President');
  if (president) {
    return president;
  }

  return members[0];
}

export default function MembersPage() {
  const [selectedCommittee, setSelectedCommittee] = useState<CommitteeGroup | null>(null);
  const [committees, setCommittees] = useState<CommitteeGroup[]>([]);
  const [featuredMember, setFeaturedMember] = useState<Member | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const selectedCommitteeColor = getCommitteeColor(
    selectedCommittee?.name,
    '#21D083',
    0
  );

  useEffect(() => {
    const loadMembers = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch('/api/members', { cache: 'no-store' });
        const result = (await response.json()) as Partial<MembersApiResponse> & { error?: string };

        if (!response.ok || !result.success) {
          throw new Error(result.error || 'Failed to load members');
        }

        const nextCommittees = (result.committees ?? []).map((committee) => ({
          ...committee,
          members: sortCommitteeMembers(committee.members),
        }));
        setCommittees(nextCommittees);
        setSelectedCommittee(nextCommittees[0] ?? null);
        setFeaturedMember(pickFeaturedMember(result.data ?? []));
      } catch (fetchError) {
        console.error('Failed to load members page data', fetchError);
        setError(fetchError instanceof Error ? fetchError.message : 'Failed to load members');
      } finally {
        setLoading(false);
      }
    };

    void loadMembers();
  }, []);

  return (
    <div className="min-h-screen text-white flex flex-col relative overflow-hidden">
      <Header />

      <style>{`
        .glass-card {
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          background: linear-gradient(90deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.02));
          position: relative;
          border-radius: 1.5rem;
          overflow: hidden;
        }
        .glass-card::before,
        .glass-card::after {
          border-radius: inherit;
          content: "";
          display: block;
          position: absolute;
          inset: 0;
        }
        .glass-card::before {
          border: 1px solid rgba(255, 255, 255, 1);
          mask-image: linear-gradient(135deg, rgba(255, 255, 255, 1), rgba(255, 255, 255, 0) 50%);
        }
        .glass-card::after {
          border: 1px solid rgba(33, 208, 131, 0.5);
          mask-image: linear-gradient(135deg, rgba(255, 255, 255, 0) 50%, rgba(255, 255, 255, 1));
        }
        .members-title {
          background: linear-gradient(135deg, #fcfcfc 0%, #b9fff0 42%, #03e0de 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          letter-spacing: -0.04em;
          line-height: 0.92;
          text-shadow: 0 0 28px rgba(3, 224, 222, 0.12);
        }
        .members-eyebrow {
          letter-spacing: 0.42em;
          text-shadow: 0 0 14px rgba(33, 208, 131, 0.28);
        }
        .featured-name {
          letter-spacing: -0.03em;
          line-height: 1;
          text-shadow: 0 8px 24px rgba(0, 0, 0, 0.28);
        }
        .featured-role {
          letter-spacing: 0.08em;
          text-transform: uppercase;
          text-shadow: 0 0 16px rgba(33, 208, 131, 0.18);
        }
        .members-feedback {
          letter-spacing: 0.02em;
        }
        .members-section-title {
          letter-spacing: -0.03em;
          line-height: 0.96;
          text-shadow: 0 0 20px rgba(3, 224, 222, 0.12);
        }
        .members-body-text {
          letter-spacing: 0.01em;
          line-height: 1.45;
        }
        .members-error-text {
          letter-spacing: 0.015em;
          line-height: 1.5;
        }
      `}</style>
      <div className="flex-grow pt-24 md:pt-40 pb-20 md:pb-20">
        <div className="container mx-auto px-5 sm:px-6 md:px-4 font-sinter">
          <h1
            className="members-title text-center mb-8 md:mb-20 text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-sinter font-semibold max-w-5xl mx-auto"
          >
            Meet the Brilliant Minds Behind Gaming+
          </h1>

          <section className="mb-16 md:mb-20">
            <p
              className="members-eyebrow text-center mb-5 md:mb-8 text-[0.72rem] md:text-base uppercase font-sinter font-medium"
              style={{ color: selectedCommitteeColor }}
            >
              President
            </p>
            <div className="max-w-sm mx-auto px-1 md:px-0">
              <div className="glass-card p-6 md:p-6" style={{ position: 'relative', zIndex: 1 }}>
                <div className="w-32 h-32 md:w-40 md:h-40 mx-auto mb-6 md:mb-6 relative">
                  <Image
                    src="/Pixel Circle.png"
                    alt="pixel background"
                    fill
                    sizes="(max-width: 768px) 128px, 160px"
                    className="object-contain"
                    style={{ filter: `drop-shadow(0 0 20px ${selectedCommitteeColor}60)` }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Image
                      unoptimized
                      src={featuredMember?.Pic_url || '/portrait.png'}
                      alt={getMemberName(featuredMember)}
                      width={192}
                      height={192}
                      className="w-36 h-36 md:w-48 md:h-48 rounded-full object-cover"
                    />
                  </div>
                </div>
                <h3
                  className="featured-name text-[#FCFCFC] text-center mb-3 text-[1.65rem] md:text-3xl font-sinter font-semibold"
                >
                  {getMemberName(featuredMember)}
                </h3>
                <p
                  className="featured-role text-center text-[0.8rem] md:text-base font-sinter font-medium"
                  style={{ color: selectedCommitteeColor }}
                >
                  {getMemberRole(featuredMember)}
                </p>
              </div>
            </div>
          </section>

          {loading && (
            <div className="members-feedback text-center text-white/70 text-lg mb-12 font-sinter px-4">
              Loading members...
            </div>
          )}

          {error && (
            <div className="members-error-text max-w-2xl mx-auto mb-12 rounded-2xl border border-red-500/40 bg-red-500/10 px-5 md:px-6 py-4 text-center text-red-200 font-sinter">
              {error}
            </div>
          )}

          {!loading && !error && committees.length > 0 && (
            <CommitteesCarousel committees={committees} onSelectCommittee={setSelectedCommittee} />
          )}

          {selectedCommittee && selectedCommittee.members.length > 0 && (
            <MembersCarousel
              key={`${selectedCommittee.id ?? selectedCommittee.name}`}
              committee={selectedCommittee}
            />
          )}

          {!loading && !error && committees.length === 0 && (
            <div className="members-feedback text-center text-white/70 text-lg mt-12 font-sinter px-4">
              No members found.
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
