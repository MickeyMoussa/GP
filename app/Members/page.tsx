'use client';

import { useState } from 'react';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { CommitteesCarousel } from '@/components/CommitteesCarousel';
import { MembersCarousel } from '@/components/MembersCarousel';
import ClosedPageNotice from '@/components/ClosedPageNotice';

interface Member {
  name: string;
  role: string;
  socialMedia: {
    platform: 'linkedin' | 'twitter';
    url: string;
  }[];
}

interface Committee {
  name: string;
  icon: React.ReactNode;
  color: string;
  members: Member[];
}

const isClose = true;

export default function MembersPage() {
  const [selectedCommittee, setSelectedCommittee] = useState<Committee | null>(
    null
  );

  return (
    <div
      className={`min-h-screen text-white flex flex-col ${
        isClose
          ? 'relative bg-subtle-glow overflow-hidden'
          : 'bg-dark-bg'
      }`}
    >
      {isClose && <div className="fixed inset-0 z-0 bg-main-gradient" />}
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
      `}</style>
      {isClose ? (
        <main className="relative z-10 w-full pt-24 pb-16">
          <ClosedPageNotice
            title="Members Page Temporarily Closed"
            message="We will reopen the members page soon. Stay tuned for upcoming updates."
          />
        </main>
      ) : (
      <div className="flex-grow pt-40 pb-20">
        <div className="container mx-auto px-4">
          <h1
            className="text-[#FCFCFC] text-center mb-20 text-7xl"
            style={{ fontFamily: "'No Continue', sans-serif" }}
          >
            Meet the Brilliant Minds Behind Gaming+
          </h1>

          <section className="mb-20">
            <div className="max-w-sm mx-auto">
              <div className="glass-card p-6" style={{ position: 'relative', zIndex: 1 }}>
                <div className="w-40 h-40 mx-auto mb-6 relative">
                  <Image
                    src="/Pixel Circle.png"
                    alt="pixel background"
                    fill
                    sizes="160px"
                    className="object-contain"
                    style={{ filter: 'drop-shadow(0 0 20px #21D08360)' }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Image
                      src="/portrait.png"
                      alt="Salman Aladwan"
                      width={192}
                      height={192}
                      className="w-48 h-48 rounded-full object-cover"
                    />
                  </div>
                </div>
                <h3
                  className="text-[#FCFCFC] text-center mb-2 text-2xl"
                  style={{ fontFamily: "'Sinter', sans-serif" }}
                >
                  Salman Aladwan
                </h3>
                <p
                  className="text-[#21D083] text-center text-lg"
                  style={{ fontFamily: "'Sinter', sans-serif" }}
                >
                  Event Leader
                </p>
              </div>
            </div>
          </section>

          <CommitteesCarousel onSelectCommittee={setSelectedCommittee} />

          {selectedCommittee && selectedCommittee.members.length > 0 && (
            <MembersCarousel
              key={selectedCommittee.name}
              committee={selectedCommittee}
            />
          )}
        </div>
      </div>
      )}

      <Footer />
    </div>
  );
}
