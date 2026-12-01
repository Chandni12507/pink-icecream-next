'use client';

import { useEffect, useRef } from 'react';

export interface LightboxImage {
  src: string;
  alt: string;
}

interface LightboxProps {
  images: LightboxImage[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function Lightbox({
  images,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const isOpen = activeIndex !== null && images.length > 0;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + images.length) % images.length);
      }
      if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % images.length);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, activeIndex, images.length, onClose, onChangeIndex]);

  const currentImage =
    activeIndex !== null && images[activeIndex] ? images[activeIndex] : null;

  return (
    <div
      id="lightbox"
      className={`lightbox${isOpen ? ' open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Image Preview"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button
        ref={closeBtnRef}
        id="lightbox-close"
        type="button"
        suppressHydrationWarning
        className="lightbox-close"
        aria-label="Close Lightbox"
        onClick={onClose}
      >
        &times;
      </button>
      {currentImage && (
        <img
          id="lightbox-img"
          src={currentImage.src}
          alt={currentImage.alt || 'Enlarged gallery view'}
        />
      )}
      <div className="lightbox-nav">
        <button
          id="lightbox-prev"
          type="button"
          suppressHydrationWarning
          aria-label="Previous image"
          onClick={() => {
            if (activeIndex !== null) {
              onChangeIndex((activeIndex - 1 + images.length) % images.length);
            }
          }}
        >
          &larr; Previous
        </button>
        <button
          id="lightbox-next"
          type="button"
          suppressHydrationWarning
          aria-label="Next image"
          onClick={() => {
            if (activeIndex !== null) {
              onChangeIndex((activeIndex + 1) % images.length);
            }
          }}
        >
          Next &rarr;
        </button>
      </div>
    </div>
  );
}
