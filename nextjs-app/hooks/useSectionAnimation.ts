'use client';

import { useEffect, useRef, useState } from 'react';
import { useLanguage } from './useLanguage';

export const useSectionAnimation = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { language } = useLanguage();
  const [hasBeenVisible, setHasBeenVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('section-hidden');
            entry.target.classList.add('section-visible');
            setHasBeenVisible(true);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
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
  }, []);

  // Handle language changes for sections that have already been visible
  useEffect(() => {
    if (ref.current && hasBeenVisible) {
      // For sections that have already been seen, just ensure they remain visible
      ref.current.style.opacity = '1';
      ref.current.classList.remove('section-hidden');
      ref.current.classList.add('section-visible');
    }
  }, [language, hasBeenVisible]);

  return ref;
};
