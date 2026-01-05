"use client";

import clsx from "clsx";
import { Info, Check, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useState, useRef, useCallback } from "react";
import { useTranslation, useLanguage } from "@/hooks/useLanguage";

export type Track = {
  id: string;
  icon: string;
  name: string;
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

  // Get current track index for navigation
  const currentTrackIndex = modalTrackId 
    ? hackathons.findIndex((h) => h.id === modalTrackId) 
    : -1;

  // Navigate to previous/next track in modal
  const navigateTrack = useCallback((direction: "prev" | "next") => {
    if (currentTrackIndex === -1) return;
    const newIndex = direction === "prev" 
      ? (currentTrackIndex - 1 + hackathons.length) % hackathons.length
      : (currentTrackIndex + 1) % hackathons.length;
    setModalTrackId(hackathons[newIndex].id);
  }, [currentTrackIndex, hackathons]);

  // Open modal with animation
  const openModal = (trackId: string) => {
    setModalTrackId(trackId);
    setIsModalAnimating(true);
    setTimeout(() => setIsModalAnimating(false), 200);
  };

  // Close modal
  const closeModal = useCallback(() => {
    setIsModalAnimating(true);
    setTimeout(() => {
      setModalTrackId(null);
      setIsModalAnimating(false);
    }, 150);
  }, []);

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
          navigateTrack(isArabic ? "next" : "prev");
          break;
        case "ArrowRight":
          e.preventDefault();
          navigateTrack(isArabic ? "prev" : "next");
          break;
      }
    };

    window.addEventListener("keydown", onKey);
    
    // Focus trap and initial focus
    closeButtonRef.current?.focus();

    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, [modalTrackId, closeModal, navigateTrack, isArabic]);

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
    if (modalTrackId) {
      onSelect(modalTrackId);
      closeModal();
    }
  };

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
          const handleSelect = () => onSelect(h.id);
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
                className={clsx(
                  "w-full min-h-[110px] rounded-2xl border-2 p-5 text-left transition-all duration-200",
                  "focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0d0d10] focus:ring-[#ec0144]",
                  "pr-14",
                  isSelected
                    ? "border-[#ec0144] bg-gradient-to-br from-[#ec0144]/10 to-[#cb01b6]/10 shadow-[0_0_30px_-10px_rgba(236,1,68,0.4)]"
                    : "border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/8 active:scale-[0.98]"
                )}
                aria-pressed={isSelected}
                role="radio"
                aria-checked={isSelected}
                tabIndex={index === 0 || isSelected ? 0 : -1}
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
                    <p className={clsx(
                      "font-semibold leading-snug min-h-[3.5rem] transition-colors",
                      isSelected ? "text-white" : "text-white/90"
                    )}>
                      {h.name}
                    </p>
                  </div>
                </div>

                {/* Selection indicator */}
                {isSelected && (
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

      {/* Modal */}
      {activeTrack && activeCopy && (
        <div 
          className={clsx(
            "fixed inset-0 z-50 flex items-center justify-center px-4 py-8",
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
            onClick={closeModal}
            aria-hidden="true"
          />
          
          {/* Modal content */}
          <div
            ref={modalRef}
            className={clsx(
              "relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl border border-white/10 bg-[#0f0f12] shadow-2xl shadow-black/60",
              "transition-transform duration-200",
              isModalAnimating ? "scale-95" : "scale-100"
            )}
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-3 px-6 py-4 border-b border-white/10 bg-[#0f0f12]/95 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                {/* Navigation buttons */}
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => navigateTrack(isArabic ? "next" : "prev")}
                    className="rounded-full p-1.5 text-white/60 hover:text-white hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-[#ec0144]"
                    aria-label={isArabic ? "المسار السابق" : "Previous track"}
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTrack(isArabic ? "prev" : "next")}
                    className="rounded-full p-1.5 text-white/60 hover:text-white hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-[#ec0144]"
                    aria-label={isArabic ? "المسار التالي" : "Next track"}
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
                
                <div>
                  <p className="text-xs uppercase tracking-wide text-white/50">
                    {currentTrackIndex + 1} / {hackathons.length}
                  </p>
                  <h3 id="modal-title" className="text-lg sm:text-xl font-bold text-white leading-tight">
                    {activeTrack.name}
                  </h3>
                </div>
              </div>
              
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeModal}
                className="rounded-full p-2 text-white/60 hover:text-white hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-[#ec0144]"
                aria-label={isArabic ? "إغلاق" : "Close"}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-5">
              <p className="text-white/85 leading-relaxed">{activeCopy.description}</p>
              
              <div className="space-y-2 bg-gradient-to-br from-white/5 to-white/[0.02] rounded-2xl p-5 border border-white/10">
                <p className="text-sm font-semibold text-white flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ec0144]" />
                  {t('hackathon.track.expectedOutput')}
                </p>
                <p className="text-white/75 leading-relaxed">{activeCopy.expected}</p>
              </div>
            </div>

            {/* Footer */}
            <div className="sticky bottom-0 px-6 py-4 border-t border-white/10 bg-[#0f0f12]/95 backdrop-blur-sm">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs text-white/40">
                  {isArabic ? "استخدم ← → للتنقل" : "Use ← → to navigate"}
                </p>
                <button
                  type="button"
                  onClick={handleSelectFromModal}
                  className={clsx(
                    "px-6 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200",
                    "focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0f0f12] focus:ring-[#ec0144]",
                    selected === modalTrackId
                      ? "bg-white/10 text-white/60 border border-white/20"
                      : "bg-gradient-to-r from-[#ec0144] to-[#cb01b6] text-white hover:opacity-90 active:scale-95"
                  )}
                >
                  {selected === modalTrackId 
                    ? (isArabic ? "✓ تم الاختيار" : "✓ Selected")
                    : (isArabic ? "اختر هذا المسار" : "Select this track")
                  }
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
