import { useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export interface LightboxImage {
  src: string;
  alt?: string;
  caption?: string;
}

interface LightboxModalProps {
  images: LightboxImage[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function LightboxModal({
  images,
  currentIndex,
  isOpen,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const prevActiveElementRef = useRef<HTMLElement | null>(null);

  const hasMultiple = images.length > 1;
  const currentImage = images[currentIndex];

  const handlePrev = useCallback(() => {
    if (!hasMultiple) return;
    onNavigate((currentIndex - 1 + images.length) % images.length);
  }, [currentIndex, hasMultiple, images.length, onNavigate]);

  const handleNext = useCallback(() => {
    if (!hasMultiple) return;
    onNavigate((currentIndex + 1) % images.length);
  }, [currentIndex, hasMultiple, images.length, onNavigate]);

  // Lock body scroll and manage focus trap
  useEffect(() => {
    if (!isOpen) return;

    prevActiveElementRef.current = document.activeElement as HTMLElement;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus close button on open
    const focusTimeout = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.clearTimeout(focusTimeout);
      prevActiveElementRef.current?.focus();
    };
  }, [isOpen]);

  // Keyboard navigation & focus trap
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
        return;
      }

      // Focus trap
      if (e.key === 'Tab') {
        const modal = modalRef.current;
        if (!modal) return;

        const focusableElements = modal.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const focusable = Array.from(focusableElements).filter(
          (el) => !el.hasAttribute('disabled')
        );

        if (focusable.length === 0) return;

        const firstElement = focusable[0];
        const lastElement = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handlePrev, handleNext, onClose]);

  return (
    <AnimatePresence>
      {isOpen && currentImage && (
        <motion.div
          ref={modalRef}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex items-center justify-center select-none"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-[#080808]/95 backdrop-blur-xl"
            onClick={onClose}
          />

          {/* Top bar */}
          <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-6 py-5 md:px-10">
            {/* Counter */}
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#A4A4A4]">
              {hasMultiple ? (
                <span>
                  <strong className="text-[#D5FF40] font-semibold">
                    {String(currentIndex + 1).padStart(2, '0')}
                  </strong>
                  {' / '}
                  {String(images.length).padStart(2, '0')}
                </span>
              ) : (
                <span>01 / 01</span>
              )}
            </div>

            {/* Close button */}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="group flex items-center justify-center w-11 h-11 rounded-full bg-[#191919] border border-white/10 text-[#F5F3EF] hover:border-[#D5FF40] hover:text-[#D5FF40] transition-colors duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D5FF40]"
            >
              <X className="w-5 h-5 transition-transform duration-200 group-hover:rotate-90" />
            </button>
          </div>

          {/* Previous navigation button */}
          {hasMultiple && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              aria-label="Previous image"
              className="absolute left-4 md:left-8 z-20 flex items-center justify-center w-12 h-12 rounded-full bg-[#191919]/80 border border-white/10 text-[#F5F3EF] hover:border-[#D5FF40] hover:text-[#D5FF40] hover:bg-[#191919] transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D5FF40]"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          {/* Next navigation button */}
          {hasMultiple && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              aria-label="Next image"
              className="absolute right-4 md:right-8 z-20 flex items-center justify-center w-12 h-12 rounded-full bg-[#191919]/80 border border-white/10 text-[#F5F3EF] hover:border-[#D5FF40] hover:text-[#D5FF40] hover:bg-[#191919] transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D5FF40]"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}

          {/* Main Image Container */}
          <div
            className="relative z-10 max-w-[90vw] max-h-[82vh] flex flex-col items-center justify-center p-2"
            onClick={(e) => e.stopPropagation()}
          >
            <motion.div
              key={currentImage.src + currentIndex}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative overflow-hidden rounded-lg border border-white/10 shadow-2xl bg-[#111111]"
            >
              <img
                src={currentImage.src}
                alt={currentImage.alt || `Gallery image ${currentIndex + 1}`}
                className="max-w-[88vw] max-h-[78vh] object-contain rounded-lg"
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
