'use client';

import React, { useEffect, useRef, useState } from 'react';

interface RevealOnScrollProps {
  children: React.ReactNode;
  className?: string;
  delay?: '1' | '2' | '3' | '4';
  as?: keyof JSX.IntrinsicElements;
  threshold?: number;
}

export default function RevealOnScroll({
  children,
  className = '',
  delay,
  as: Component = 'div',
  threshold = 0.1,
}: RevealOnScrollProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    // If user prefers reduced motion, reveal immediately
    if (typeof window !== 'undefined') {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) {
        setIsRevealed(true);
        return;
      }

      // Check for IntersectionObserver support
      if (!('IntersectionObserver' in window)) {
        setIsRevealed(true);
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setIsRevealed(true);
              // Trigger once per visit to section
              if (ref.current) {
                observer.unobserve(ref.current);
              }
            }
          });
        },
        {
          threshold,
          rootMargin: '0px 0px -40px 0px',
        }
      );

      if (ref.current) {
        observer.observe(ref.current);
      }

      return () => {
        observer.disconnect();
      };
    }
  }, [threshold]);

  const delayClass = delay ? `reveal-delay-${delay}` : '';

  // Render the specified element with reveal-init and reveal-visible when intersecting
  return React.createElement(
    Component,
    {
      ref,
      className: `reveal-init ${delayClass} ${isRevealed ? 'reveal-visible' : ''} ${className}`.trim(),
    },
    children
  );
}
