import { useState, useEffect } from 'react';
import { 
  Briefcase, 
  Handshake, 
  Megaphone, 
  Code, 
  Calendar, 
  Truck,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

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

const committees: Committee[] = [
  {
    name: 'Project Management Office (PMO)',
    icon: <Briefcase size={48} />,
    color: '#21D083',
    members: [
      {
        name: 'Ahmed Hassan',
        role: 'Leader',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Fatima Al-Rashid',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Khalid Mohammed',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Amina Saeed',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Rashid Al-Mansoori',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Leila Hassan',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Samir Al-Khatib',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Dina Yousef',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Hassan Al-Balushi',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Sara Al-Noor',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      }
    ]
  },
  {
    name: 'Partnerships, Public Relations, & Stage',
    icon: <Handshake size={48} />,
    color: '#CB01B6',
    members: [
      {
        name: 'Noor Mahmoud',
        role: 'Leader',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Karim Nassar',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Huda Al-Kaabi',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Tariq Al-Mansouri',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Mona Saleh',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Faisal Al-Sharif',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Laila Ahmed',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Youssef Al-Rashid',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Nadia Hassan',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Ali Al-Dosari',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      }
    ]
  },
  {
    name: 'Marketing & Media',
    icon: <Megaphone size={48} />,
    color: '#03E0DE',
    members: [
      {
        name: 'Layla Mansour',
        role: 'Leader',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Omar Saleh',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Zainab Al-Mazrouei',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Jamal Al-Kaabi',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Reem Al-Noor',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Sami Al-Mansouri',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Fatima Al-Kaabi',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Khalid Al-Balushi',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Nadia Al-Hosani',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Hani Al-Shamsi',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      }
    ]
  },
  {
    name: 'Technology & Competitions',
    icon: <Code size={48} />,
    color: '#EC0144',
    members: [
      {
        name: 'Ibrahim Khalil',
        role: 'Leader',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Zainab Yousef',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Hassan Al-Shamsi',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Amira Al-Mazrouei',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Kareem Al-Balushi',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Layla Al-Kaabi',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Samir Al-Mansouri',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Noor Al-Noor',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Tariq Al-Khatib',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Dana Al-Hosani',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      }
    ]
  },
  {
    name: 'Events & Exhibitions',
    icon: <Calendar size={48} />,
    color: '#21D083',
    members: [
      {
        name: 'Reem Ali',
        role: 'Leader',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Tariq Al-Dosari',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Mona Al-Kaabi',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Faisal Al-Shamsi',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Huda Al-Noor',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Karim Al-Balushi',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Laila Hassan',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Youssef Al-Mazrouei',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Nadia Al-Kaabi',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Ali Al-Mansouri',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      }
    ]
  },
  {
    name: 'Operations & Logistics',
    icon: <Truck size={48} />,
    color: '#03E0DE',
    members: [
      {
        name: 'Hana Badr',
        role: 'Leader',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Jamal Farraj',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Amina Al-Mazrouei',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Rashid Hassan',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Fatima Al-Shamsi',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Khalid Al-Kaabi',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Leila Al-Noor',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Samir Al-Balushi',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Dina Al-Hosani',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      },
      {
        name: 'Hassan Al-Noor',
        role: 'Member',
        socialMedia: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' }
        ]
      }
    ]
  }
];

interface CommitteesCarouselProps {
  onSelectCommittee?: (committee: Committee) => void;
}

export function CommitteesCarousel({ onSelectCommittee }: CommitteesCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? committees.length - 1 : prev - 1));
  };

  const handleNext = () => {
    const newIndex = (currentIndex === committees.length - 1 ? 0 : currentIndex + 1);
    setCurrentIndex(newIndex);
    if (onSelectCommittee) {
      onSelectCommittee(committees[newIndex]);
    }
  };

  // Call the callback when component mounts or currentIndex changes
  useEffect(() => {
    if (onSelectCommittee) {
      onSelectCommittee(committees[currentIndex]);
    }
  }, [currentIndex, onSelectCommittee]);

  const getCardStyle = (index: number) => {
    const diff = (index - currentIndex + committees.length) % committees.length;
    const adjustedDiff = diff > committees.length / 2 ? diff - committees.length : diff;

    if (adjustedDiff === 0) {
      return {
        transform: 'translateX(0) scale(1)',
        opacity: 1,
        zIndex: 3
      };
    } else if (adjustedDiff === 1) {
      return {
        transform: 'translateX(80%) scale(0.85)',
        opacity: 0.4,
        zIndex: 2
      };
    } else if (adjustedDiff === -1) {
      return {
        transform: 'translateX(-80%) scale(0.85)',
        opacity: 0.4,
        zIndex: 2
      };
    } else {
      return {
        transform: `translateX(${adjustedDiff > 0 ? '200%' : '-200%'}) scale(0.7)`,
        opacity: 0,
        zIndex: 1
      };
    }
  };

  return (
    <section>
      <h2 className="text-[#FCFCFC] text-center mt-0 mb-0 text-5xl" style={{ fontFamily: "'No Continue', sans-serif" }}>
        Our Committees
      </h2>

      <div className="relative px-20 -mt-8">
        {/* Navigation Buttons */}
        <button
          onClick={handlePrev}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-16 h-16 bg-[#03E0DE]/20 hover:bg-[#03E0DE]/40 rounded-full flex items-center justify-center transition-colors"
        >
          <ChevronLeft className="text-[#03E0DE]" size={32} />
        </button>
        <button
          onClick={handleNext}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-16 h-16 bg-[#03E0DE]/20 hover:bg-[#03E0DE]/40 rounded-full flex items-center justify-center transition-colors"
        >
          <ChevronRight className="text-[#03E0DE]" size={32} />
        </button>

        {/* Carousel */}
        <div className="relative h-[700px] overflow-hidden" style={{
          maskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)'
        }}>
          <div className="absolute inset-0 flex items-center justify-center">
            {committees.map((committee, index) => {
              const style = getCardStyle(index);
              return (
                <div
                  key={index}
                  className="absolute w-[550px] transition-all duration-500 ease-out"
                  style={style}
                >
                  <button
                    onClick={() => console.log('Clicked:', committee.name)}
                    className="w-full bg-gradient-to-br from-[#161616] to-[#1a1a1a] border-2 rounded-3xl p-12 transition-all duration-300 hover:scale-105"
                    style={{ borderColor: committee.color + '80' }}
                    disabled={index !== currentIndex}
                  >
                    <div 
                      className="w-28 h-28 rounded-2xl mx-auto mb-8 flex items-center justify-center"
                      style={{ backgroundColor: committee.color + '20' }}
                    >
                      <div style={{ color: committee.color }}>
                        {committee.icon}
                      </div>
                    </div>
                    <h3 
                      className="text-center text-3xl"
                      style={{ color: committee.color, fontFamily: "'Sinter', sans-serif" }}
                    >
                      {committee.name}
                    </h3>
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
