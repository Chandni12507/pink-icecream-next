'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export function ScrollRevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const observed = new WeakSet<Element>();

    const revealIfInView = (el: Element) => {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) return false;
      if (rect.top < window.innerHeight + 60 && rect.bottom > -60) {
        el.classList.add('revealed');
        return true;
      }
      return false;
    };

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: '60px 0px 60px 0px' }
    );

    const registerAll = () => {
      const elements = document.querySelectorAll('.reveal:not(.revealed)');
      elements.forEach((el) => {
        if (prefersReduced) {
          el.classList.add('revealed');
          return;
        }
        if (revealIfInView(el)) {
          return;
        }
        if (!observed.has(el)) {
          observed.add(el);
          observer.observe(el);
        }
      });
    };

    registerAll();

    const mutationObserver = new MutationObserver(() => {
      registerAll();
    });
    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [pathname]);

  return null;
}
