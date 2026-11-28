'use client';

import { useEffect } from 'react';
import { useSearchParams } from 'next/navigation';

export function ReviewModeHandler() {
  const searchParams = useSearchParams();

  useEffect(() => {
    if (searchParams.get('review') === '1') {
      document.body.classList.add('review-mode');
    } else {
      document.body.classList.remove('review-mode');
    }
  }, [searchParams]);

  return null;
}
