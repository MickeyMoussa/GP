'use client';

import { useEffect, useRef, useState } from 'react';
import { useLanguage } from './useLanguage';

export const useSubsectionAnimation = (animationType: string = 'fade-in-up') => {
  const ref = useRef<HTMLDivElement>(null);
  const { language } = useLanguage();
  const [hasBeenVisible, setHasBeenVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('opacity-0');
            entry.target.classList.add(`animate-${animationType}`);
            setHasBeenVisible(true);
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: '0px 0px -80px 0px'
      }
    );

    const element = ref.current;
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, [animationType]);

  // Handle language changes for subsections that have already been visible
  useEffect(() => {
    if (ref.current && hasBeenVisible) {
      // For subsections that have already been seen, just ensure they remain visible
      ref.current.style.opacity = '1';
      ref.current.classList.remove('opacity-0');
      ref.current.classList.add(`animate-${animationType}`);
    }
  }, [language, hasBeenVisible, animationType]);

  return ref;
};
