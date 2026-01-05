'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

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
  color: string;
  members: Member[];
}

interface MembersCarouselProps {
  committee: Committee;
  onCommitteeChange?: () => void;
}

export function MembersCarousel({ committee, onCommitteeChange }: MembersCarouselProps) {
  const [memberCarouselIndex, setMemberCarouselIndex] = useState(0);

  // Reset carousel when committee changes
  useEffect(() => {
    setMemberCarouselIndex(0);
  }, [committee.name]);

  const handleMemberPrev = () => {
    setMemberCarouselIndex((prev) => {
      const totalMembers = committee.members.length;
      return prev === 0 ? totalMembers - 1 : prev - 1;
    });
  };

  const handleMemberNext = () => {
    setMemberCarouselIndex((prev) => {
      const totalMembers = committee.members.length;
      return prev === totalMembers - 1 ? 0 : prev + 1;
    });
  };

  const getMemberCardStyle = (index: number) => {
    const currentMembers = committee.members;
    const diff = (index - memberCarouselIndex + currentMembers.length) % currentMembers.length;
    const adjustedDiff = diff > currentMembers.length / 2 ? diff - currentMembers.length : diff;

    // Center card (focused)
    if (adjustedDiff === 0) {
      return {
        transform: 'translateX(0%) scale(1)',
        opacity: 1,
        zIndex: 10
      };
    } 
    // Cards on the right side
    else if (adjustedDiff === 1) {
      return {
        transform: 'translateX(115%) scale(0.8)',
        opacity: 0.65,
        zIndex: 9
      };
    } else if (adjustedDiff === 2) {
      return {
        transform: 'translateX(235%) scale(0.65)',
        opacity: 0.4,
        zIndex: 8
      };
    } else if (adjustedDiff === 3) {
      return {
        transform: 'translateX(312%) scale(0.7)',
        opacity: 0.5,
        zIndex: 7
      };
    } else if (adjustedDiff === 4) {
      return {
        transform: 'translateX(420%) scale(0.6)',
        opacity: 0.4,
        zIndex: 6
      };
    }
    // Cards on the left side
    else if (adjustedDiff === -1) {
      return {
        transform: 'translateX(-115%) scale(0.8)',
        opacity: 0.65,
        zIndex: 9
      };
    } else if (adjustedDiff === -2) {
      return {
        transform: 'translateX(-235%) scale(0.65)',
        opacity: 0.4,
        zIndex: 8
      };
    } else if (adjustedDiff === -3) {
      return {
        transform: 'translateX(-312%) scale(0.7)',
        opacity: 0.5,
        zIndex: 7
      };
    } else if (adjustedDiff === -4) {
      return {
        transform: 'translateX(-420%) scale(0.6)',
        opacity: 0.4,
        zIndex: 6
      };
    }
    // Hidden cards
    else {
      return {
        transform: `translateX(${adjustedDiff > 0 ? '500%' : '-500%'}) scale(0.5)`,
        opacity: 0,
        zIndex: 0
      };
    }
  };

  return (
    <section className="-mt-16 mb-12">
      <h2 
        className="text-center mb-0 text-5xl" 
        style={{ color: committee.color, fontFamily: "'Sinter', sans-serif" }}
      >
        {committee.name}
      </h2>

      <div className="relative px-20 -mt-1">
        {/* Custom Navigation Buttons */}
        <button
          onClick={handleMemberPrev}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-16 h-16 rounded-full flex items-center justify-center transition-colors"
          style={{ backgroundColor: committee.color + '20' }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = committee.color + '40'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = committee.color + '20'}
        >
          <ChevronLeft style={{ color: committee.color }} size={32} />
        </button>
        <button
          onClick={handleMemberNext}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-16 h-16 rounded-full flex items-center justify-center transition-colors"
          style={{ backgroundColor: committee.color + '20' }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = committee.color + '40'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = committee.color + '20'}
        >
          <ChevronRight style={{ color: committee.color }} size={32} />
        </button>

        {/* Carousel */}
        <div className="relative h-[700px] overflow-hidden" style={{
          maskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)'
        }}>
          <div className="absolute inset-0 flex items-center justify-center">
            {committee.members.map((member, index) => {
              const style = getMemberCardStyle(index);
              return (
                <div
                  key={index}
                  className="absolute w-[380px] transition-all duration-500 ease-out"
                  style={style}
                >
                  <div 
                    className="bg-[#FCFCFC]/5 backdrop-blur-md rounded-3xl p-6 border-2"
                    style={{ borderColor: committee.color + '80' }}
                  >
                    <div className="w-36 h-36 mx-auto mb-4 relative">
                      <img 
                        src="/Pixel Circle.png" 
                        alt="pixel background" 
                        className="w-full h-full object-contain absolute inset-0"
                        style={{ filter: `drop-shadow(0 0 15px ${committee.color}60)` }}
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <img 
                          src="/portrait.png"
                          alt={member.name}
                          className="w-40 h-40 rounded-full object-cover"
                        />
                      </div>
                    </div>
                    <h3 className="text-[#FCFCFC] text-center mb-2 text-2xl" style={{ fontFamily: "'Sinter', sans-serif" }}>
                      {member.name}
                    </h3>
                    <p 
                      className="text-center mb-4 text-lg" 
                      style={{ color: committee.color, fontFamily: "'Sinter', sans-serif" }}
                    >
                      {member.role}
                    </p>
                    <div className="flex items-center justify-center gap-3 bg-white/20 rounded-xl py-2 px-4 w-fit mx-auto">
                      {member.socialMedia.map((social, idx) => (
                        <a
                          key={idx}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="transition-all hover:scale-110"
                        >
                          {social.platform === 'linkedin' ? (
                            <img src="/linkedin.png" alt="LinkedIn" className="w-5 h-5" />
                          ) : (
                            <img src="/twitter.png" alt="Twitter" className="w-5 h-5" />
                          )}
                        </a>
                      ))}
                    </div>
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
