'use client';

import { useEffect, useRef, useState } from 'react';

interface CountUpStatProps {
  target: number;
  label: string;
  showReviewTag?: boolean;
}

export function CountUpStat({ target, label, showReviewTag = true }: CountUpStatProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const runCounter = () => {
      if (startedRef.current) return;
      startedRef.current = true;

      if (prefersReduced) {
        setDisplayValue(target);
        return;
      }

      const duration = 1600;
      const startTime = performance.now();

      const step = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const current = Math.floor(
          progress === 1 ? target : target * (1 - Math.pow(2, -10 * progress))
        );
        setDisplayValue(current);
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          setDisplayValue(target);
        }
      };

      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runCounter();
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div className="stat-item">
      <span ref={ref} className="stat-num" data-count={target}>
        {displayValue.toLocaleString('en-IN')}
      </span>
      <div className="stat-label">
        {label}{' '}
        {showReviewTag && <span className="review-tag">[sample – client to confirm]</span>}
      </div>
    </div>
  );
}
