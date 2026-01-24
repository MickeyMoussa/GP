"use client";

import clsx from "clsx";
import { Info, Check, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslation, useLanguage } from "@/hooks/useLanguage";

export type Track = {
  id: string;
  icon: string;
  name: string;
  isFull?: boolean;
};

type Props = {
  hackathons: Track[];
  selected: string | null;
  onSelect: (id: string) => void;
  error?: string | null;
  title?: string;
};

export default function HackathonPicker({
  hackathons,
  selected,
  onSelect,
  error,
  title = "Choose the hackathon",
}: Props) {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isArabic = language === "ar";
  const [modalTrackId, setModalTrackId] = useState<string | null>(null);
  const [isModalAnimating, setIsModalAnimating] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const canUseDOM = typeof document !== "undefined";

  // Navigate using functional state update to always get latest value
  const handleNavigatePrev = useCallback(() => {
    setModalTrackId((currentId) => {
      if (!currentId) return null;
      const currentIndex = hackathons.findIndex((h) => h.id === currentId);
      if (currentIndex === -1) return currentId;
      const newIndex = (currentIndex - 1 + hackathons.length) % hackathons.length;
      return hackathons[newIndex].id;
    });
  }, [hackathons]);

  const handleNavigateNext = useCallback(() => {
    setModalTrackId((currentId) => {
      if (!currentId) return null;
      const currentIndex = hackathons.findIndex((h) => h.id === currentId);
      if (currentIndex === -1) return currentId;
      const newIndex = (currentIndex + 1) % hackathons.length;
      return hackathons[newIndex].id;
    });
  }, [hackathons]);

  // Open modal with animation
  const openModal = (trackId: string) => {
    setModalTrackId(trackId);
    setIsModalAnimating(true);
    setTimeout(() => setIsModalAnimating(false), 200);
  };

  // Close modal
  const closeModal = () => {
    setIsModalAnimating(true);
    setTimeout(() => {
      setModalTrackId(null);
      setIsModalAnimating(false);
    }, 150);
  };

  // Handle keyboard navigation
  useEffect(() => {
    if (!modalTrackId || typeof document === "undefined") return;
    
    const onKey = (e: KeyboardEvent) => {
      switch (e.key) {
        case "Escape":
          closeModal();
          break;
        case "ArrowLeft":
          e.preventDefault();
          if (isArabic) {
            handleNavigateNext();
          } else {
            handleNavigatePrev();
          }
          break;
        case "ArrowRight":
          e.preventDefault();
          if (isArabic) {
            handleNavigatePrev();
          } else {
            handleNavigateNext();
          }
          break;
      }
    };

    window.addEventListener("keydown", onKey);
    closeButtonRef.current?.focus();

    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, [modalTrackId, isArabic, handleNavigateNext, handleNavigatePrev]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (modalTrackId) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [modalTrackId]);

  const activeTrack = modalTrackId ? hackathons.find((h) => h.id === modalTrackId) : null;
  const currentTrackIndex = modalTrackId ? hackathons.findIndex((h) => h.id === modalTrackId) : -1;
  const isActiveTrackFull = Boolean(activeTrack?.isFull);

  // Get track copy based on track id using translations
  const getTrackCopy = (trackId: string) => {
    const trackKey = trackId === "gamification" ? "gamification" : trackId === "marketing" ? "marketing" : "ai";
    return {
      description: t(`hackathon.track.${trackKey}.desc`),
      expected: t(`hackathon.track.${trackKey}.output`),
    };
  };

  const activeCopy = modalTrackId ? getTrackCopy(modalTrackId) : null;

  // Handle selecting from modal
  const handleSelectFromModal = () => {
    if (modalTrackId && !isActiveTrackFull) {
      onSelect(modalTrackId);
      closeModal();
    }
  };

  // Modal content
  const modalContent = activeTrack && activeCopy && (
    <div 
      className={clsx(
        "fixed inset-0 z-[9999] flex items-end sm:items-center justify-center sm:p-4",
        "transition-opacity duration-200",
        isModalAnimating ? "opacity-0" : "opacity-100"
      )}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onTouchStart={(e) => e.stopPropagation()}
        onTouchEnd={(e) => {
          e.preventDefault();
          e.stopPropagation();
          closeModal();
        }}
        onClick={(e) => {
          e.stopPropagation();
          closeModal();
        }}
        aria-hidden="true"
      />
      
      {/* Modal content - slides up on mobile, centered on desktop */}
      <div
        ref={modalRef}
        onTouchStart={(e) => e.stopPropagation()}
        onTouchEnd={(e) => e.stopPropagation()}
        onClick={(e) => e.stopPropagation()}
        className={clsx(
          "relative w-full sm:max-w-2xl max-h-[90vh] sm:max-h-[80vh] overflow-y-auto",
          "rounded-t-3xl sm:rounded-3xl border border-white/10 overflow-hidden",
          "bg-gradient-to-br from-[#2b1322]/96 via-[#180b15]/98 to-[#0f070d]/98 shadow-[0_38px_90px_-50px_rgba(236,1,68,0.35)]",
          "transition-transform duration-200",
          isModalAnimating ? "translate-y-4 sm:scale-95 sm:translate-y-0" : "translate-y-0 sm:scale-100"
        )}
      >
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#ec0144]/60 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(236,1,68,0.22),transparent_55%)]" />
        </div>

        {/* Drag handle for mobile */}
        <div className="sm:hidden flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 rounded-full bg-white/20" />
        </div>

        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-2 px-4 sm:px-6 py-3 sm:py-4 border-b border-white/10 bg-[#160b15]/92 backdrop-blur">
          <div className="flex items-center gap-1 sm:gap-3 flex-1 min-w-0">
            {/* Navigation buttons */}
            <div className="flex items-center shrink-0">
              <button
                type="button"
                onTouchStart={(e) => e.stopPropagation()}
                onTouchEnd={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  if (isArabic) {
                    handleNavigateNext();
                  } else {
                    handleNavigatePrev();
                  }
                }}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  if (isArabic) {
                    handleNavigateNext();
                  } else {
                    handleNavigatePrev();
                  }
                }}
                className="rounded-full p-2 sm:p-3 min-h-[44px] min-w-[44px] sm:min-h-[48px] sm:min-w-[48px] flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 active:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-[#ec0144] select-none"
                aria-label={isArabic ? "المسار السابق" : "Previous track"}
                style={{ touchAction: "manipulation", WebkitTapHighlightColor: "transparent", WebkitUserSelect: "none" }}
              >
                <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6 pointer-events-none" />
              </button>
              <button
                type="button"
                onTouchStart={(e) => e.stopPropagation()}
                onTouchEnd={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  if (isArabic) {
                    handleNavigatePrev();
                  } else {
                    handleNavigateNext();
                  }
                }}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  if (isArabic) {
                    handleNavigatePrev();
                  } else {
                    handleNavigateNext();
                  }
                }}
                className="rounded-full p-2 sm:p-3 min-h-[44px] min-w-[44px] sm:min-h-[48px] sm:min-w-[48px] flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 active:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-[#ec0144] select-none"
                aria-label={isArabic ? "المسار التالي" : "Next track"}
                style={{ touchAction: "manipulation", WebkitTapHighlightColor: "transparent", WebkitUserSelect: "none" }}
              >
                <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6 pointer-events-none" />
              </button>
            </div>
            
          <div className="min-w-0 flex-1">
            <p className="text-[10px] sm:text-xs uppercase tracking-wide text-white/50">
              {currentTrackIndex + 1} / {hackathons.length}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <h3 id="modal-title" className="text-sm sm:text-xl font-bold text-white leading-tight line-clamp-2 sm:truncate">
                {activeTrack.name}
              </h3>
              {isActiveTrackFull && (
                <span className="rounded-full border border-rose-400/40 bg-rose-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-rose-200">
                  {t('hackathon.track.fullBadge')}
                </span>
              )}
            </div>
          </div>
        </div>
          
          <button
            ref={closeButtonRef}
            type="button"
            onTouchStart={(e) => e.stopPropagation()}
            onTouchEnd={(e) => {
              e.preventDefault();
              e.stopPropagation();
              closeModal();
            }}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              closeModal();
            }}
            className="rounded-full p-2 sm:p-3 min-h-[44px] min-w-[44px] sm:min-h-[48px] sm:min-w-[48px] flex items-center justify-center border border-[#ec0144]/40 bg-[#2b1322]/70 text-white/70 hover:text-white hover:bg-[#2b1322]/90 active:bg-[#2b1322] transition-colors focus:outline-none focus:ring-2 focus:ring-[#ec0144] select-none shrink-0"
            aria-label={isArabic ? "إغلاق" : "Close"}
            style={{ touchAction: "manipulation", WebkitTapHighlightColor: "transparent", WebkitUserSelect: "none" }}
          >
            <X className="h-5 w-5 sm:h-6 sm:w-6 pointer-events-none" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 space-y-4 sm:space-y-5">
          {isActiveTrackFull && (
            <div className="rounded-xl border border-rose-400/30 bg-rose-500/10 px-3 py-2 text-xs sm:text-sm text-rose-100">
              {t('hackathon.track.fullStatus')}
            </div>
          )}
          <p className="text-sm sm:text-base text-white/85 leading-relaxed">{activeCopy.description}</p>
          
          <div className="space-y-2 rounded-xl sm:rounded-2xl p-3 sm:p-5 border border-white/10 bg-[#160b15]/92">
            <p className="text-xs sm:text-sm font-semibold text-white flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ec0144]" />
              {t('hackathon.track.expectedOutput')}
            </p>
            <p className="text-sm sm:text-base text-white/75 leading-relaxed whitespace-pre-line">
              {activeCopy.expected}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 px-4 sm:px-6 py-4 border-t border-white/10 bg-[#160b15]/92 backdrop-blur safe-area-bottom">
          <button
            type="button"
            onTouchStart={(e) => e.stopPropagation()}
            onTouchEnd={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleSelectFromModal();
            }}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleSelectFromModal();
            }}
            disabled={isActiveTrackFull}
            className={clsx(
              "px-6 py-3 min-h-[48px] rounded-xl font-semibold text-sm transition-all duration-200 select-none w-full",
              "focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0f0f12] focus:ring-[#ec0144]",
              isActiveTrackFull
                ? "bg-white/5 text-white/40 border border-white/10 cursor-not-allowed"
                : selected === modalTrackId
                  ? "bg-white/10 text-white/60 border border-white/20"
                  : "bg-gradient-to-r from-[#ec0144] to-[#cb01b6] text-white hover:opacity-90 active:scale-[0.98]"
            )}
            style={{ touchAction: "manipulation", WebkitTapHighlightColor: "transparent", WebkitUserSelect: "none" }}
          >
            {isActiveTrackFull
              ? t('hackathon.track.fullCta')
              : selected === modalTrackId 
                ? (isArabic ? "✓ تم الاختيار" : "✓ Selected")
                : (isArabic ? "اختر هذا المسار" : "Select this track")
            }
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <section className="space-y-3">
      <p className="text-sm text-white/80">{title}</p>

      <div 
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" 
        role="radiogroup"
        aria-label={title}
      >
        {hackathons.map((h, index) => {
          const isSelected = selected === h.id;
          const isFull = Boolean(h.isFull);
          const handleSelect = () => {
            if (isFull) return;
            onSelect(h.id);
          };
          const handleKey = (e: React.KeyboardEvent<HTMLButtonElement>) => {
            switch (e.key) {
              case "Enter":
              case " ":
                e.preventDefault();
                handleSelect();
                break;
              case "ArrowDown":
              case "ArrowRight":
                e.preventDefault();
                const nextIndex = (index + 1) % hackathons.length;
                document.getElementById(`track-${hackathons[nextIndex].id}`)?.focus();
                break;
              case "ArrowUp":
              case "ArrowLeft":
                e.preventDefault();
                const prevIndex = (index - 1 + hackathons.length) % hackathons.length;
                document.getElementById(`track-${hackathons[prevIndex].id}`)?.focus();
                break;
            }
          };

          return (
            <div key={h.id} className="relative group">
              <button
                id={`track-${h.id}`}
                type="button"
                onPointerUp={handleSelect}
                onClick={handleSelect}
                onKeyDown={handleKey}
                disabled={isFull}
                className={clsx(
                  "w-full min-h-[110px] rounded-2xl border-2 p-5 text-left transition-all duration-200",
                  "focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0d0d10] focus:ring-[#ec0144]",
                  "pr-14",
                  isFull
                    ? "border-white/10 bg-white/5 opacity-60 cursor-not-allowed"
                    : isSelected
                      ? "border-[#ec0144] bg-gradient-to-br from-[#ec0144]/10 to-[#cb01b6]/10 shadow-[0_0_30px_-10px_rgba(236,1,68,0.4)]"
                      : "border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/8 active:scale-[0.98]"
                )}
                role="radio"
                aria-checked={isSelected}
                aria-disabled={isFull}
                tabIndex={!isFull && (index === 0 || isSelected) ? 0 : -1}
                style={{ touchAction: "manipulation" }}
              >
                <div className="flex items-start gap-3">
                  <div className={clsx(
                    "mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-lg font-semibold transition-colors",
                    isSelected 
                      ? "bg-gradient-to-br from-[#ec0144] to-[#cb01b6] text-white" 
                      : "bg-white/10 text-white/80"
                  )}>
                    {h.icon || h.name[0]}
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex flex-wrap items-start gap-2">
                      <p className={clsx(
                        "font-semibold leading-snug min-h-[3.5rem] transition-colors",
                        isSelected ? "text-white" : "text-white/90"
                      )}>
                        {h.name}
                      </p>
                      {isFull && (
                        <span className="mt-1 rounded-full border border-rose-400/40 bg-rose-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-rose-200">
                          {t('hackathon.track.fullBadge')}
                        </span>
                      )}
                    </div>
                    {isFull && (
                      <p className="text-xs text-rose-200/90">
                        {t('hackathon.track.fullStatus')}
                      </p>
                    )}
                  </div>
                </div>

                {/* Selection indicator */}
                {isSelected && !isFull && (
                  <div className="absolute bottom-3 left-5 flex items-center gap-1.5 text-xs text-[#ec0144] font-medium">
                    <Check className="h-3.5 w-3.5" />
                    <span>{isArabic ? "تم الاختيار" : "Selected"}</span>
                  </div>
                )}
              </button>

              {/* Info button with tooltip */}
              <button
                type="button"
                onPointerUp={() => openModal(h.id)}
                onClick={() => openModal(h.id)}
                aria-label={isArabic ? `معلومات عن ${h.name}` : `More info about ${h.name}`}
                aria-expanded={modalTrackId === h.id}
                className={clsx(
                  "absolute right-3 top-3 rounded-full border p-2 transition-all duration-200",
                  "focus:outline-none focus:ring-2 focus:ring-[#ec0144]",
                  "hover:scale-110 active:scale-95",
                  isSelected
                    ? "border-[#ec0144]/40 bg-[#ec0144]/20 text-[#ec0144] hover:bg-[#ec0144]/30"
                    : "border-white/20 bg-white/10 text-white/70 hover:border-white/40 hover:bg-white/15 hover:text-white"
                )}
                style={{ touchAction: "manipulation" }}
              >
                <Info className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>

      {error && (
        <div className="flex items-center gap-2 text-sm text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-lg px-3 py-2">
          <X className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Render modal in portal to ensure it's at viewport level */}
      {canUseDOM && modalContent && createPortal(modalContent, document.body)}
    </section>
  );
}
