import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { PortfolioMediaItem, WorkCategory } from '../../types';
import { usePortfolioMedia } from '../../data/customWorkStore';

const CATEGORIES: { id: WorkCategory; label: string }[] = [
  { id: 'photo', label: 'Photo' },
  { id: 'video', label: 'Video' },
  { id: 'graphic-design', label: 'Graphic Design' },
];

export function WorkSection() {
  const { photos, videos, graphics } = usePortfolioMedia();
  const [selectedCategory, setSelectedCategory] = useState<WorkCategory | 'all'>('all');

  // Lightbox state for Photo & Graphic Design items
  const [lightboxState, setLightboxState] = useState<{
    items: PortfolioMediaItem[];
    index: number;
  } | null>(null);

  const handleToggleCategory = (category: WorkCategory) => {
    setSelectedCategory((prev) => (prev === category ? 'all' : category));
  };

  const openLightbox = (items: PortfolioMediaItem[], index: number) => {
    setLightboxState({ items, index });
  };

  const closeLightbox = useCallback(() => {
    setLightboxState(null);
  }, []);

  const prevLightbox = useCallback(() => {
    setLightboxState((prev) => {
      if (!prev || prev.items.length <= 1) return prev;
      return {
        ...prev,
        index: (prev.index - 1 + prev.items.length) % prev.items.length,
      };
    });
  }, []);

  const nextLightbox = useCallback(() => {
    setLightboxState((prev) => {
      if (!prev || prev.items.length <= 1) return prev;
      return {
        ...prev,
        index: (prev.index + 1) % prev.items.length,
      };
    });
  }, []);

  useEffect(() => {
    if (!lightboxState) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevLightbox();
      if (e.key === 'ArrowRight') nextLightbox();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxState, closeLightbox, prevLightbox, nextLightbox]);

  const showPhoto = selectedCategory === 'all' || selectedCategory === 'photo';
  const showVideo = selectedCategory === 'all' || selectedCategory === 'video';
  const showGraphic = selectedCategory === 'all' || selectedCategory === 'graphic-design';

  const currentLightboxItem = lightboxState
    ? lightboxState.items[lightboxState.index]
    : null;

  return (
    <section
      id="work"
      className="relative py-28 sm:py-40 lg:py-48 bg-[#080808] text-[#F5F3EF] border-t border-white/5 px-6 sm:px-10 md:px-16 lg:px-20"
    >
      <div className="max-w-7xl mx-auto">
        {/* Title & 3 Categories */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 mb-16 sm:mb-24 border-b border-white/10">
          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black font-heading tracking-tight uppercase text-[#F5F3EF]">
            SELECTED WORK
          </h2>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleToggleCategory(cat.id)}
                  className={`px-6 py-3 rounded-full text-xs sm:text-sm font-heading font-bold uppercase tracking-wider transition-all cursor-pointer border ${
                    isActive
                      ? 'bg-[#D5FF40] text-[#080808] border-[#D5FF40] shadow-[0_0_24px_rgba(213,255,64,0.35)]'
                      : 'bg-[#111111] text-[#F5F3EF] border-white/15 hover:border-[#D5FF40]/60 hover:text-[#D5FF40]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Categorized Media Showcase */}
        <div className="space-y-24 sm:space-y-32">
          {/* 1. PHOTO */}
          {showPhoto && photos.length > 0 && (
            <div className="space-y-10">
              <h3 className="text-2xl sm:text-3xl font-black font-heading uppercase tracking-tight text-[#F5F3EF] pb-4 border-b border-white/10">
                Photo
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
                {photos.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => openLightbox(photos, idx)}
                    aria-label={item.title}
                    className="group w-full rounded-2xl bg-[#111111] border border-white/10 hover:border-[#D5FF40]/70 transition-all duration-300 p-3 sm:p-4 cursor-pointer shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D5FF40]"
                  >
                    <div className="w-full aspect-[4/5] rounded-xl bg-[#080808] overflow-hidden flex items-center justify-center">
                      <img
                        src={item.src}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 2. VIDEO */}
          {showVideo && videos.length > 0 && (
            <div className="space-y-10">
              <h3 className="text-2xl sm:text-3xl font-black font-heading uppercase tracking-tight text-[#F5F3EF] pb-4 border-b border-white/10">
                Video
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12">
                {videos.map((item) => (
                  <div
                    key={item.id}
                    className="w-full rounded-2xl bg-[#111111] border border-white/10 p-3 sm:p-4 shadow-xl"
                  >
                    <div className="w-full aspect-video min-h-[260px] sm:min-h-[340px] rounded-xl bg-black overflow-hidden flex items-center justify-center">
                      <video
                        src={item.src}
                        controls
                        playsInline
                        preload="metadata"
                        aria-label={item.title}
                        className="w-full h-full object-contain bg-black"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 3. GRAPHIC DESIGN */}
          {showGraphic && graphics.length > 0 && (
            <div className="space-y-10">
              <h3 className="text-2xl sm:text-3xl font-black font-heading uppercase tracking-tight text-[#F5F3EF] pb-4 border-b border-white/10">
                Graphic Design
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
                {graphics.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => openLightbox(graphics, idx)}
                    aria-label={item.title}
                    className="group w-full rounded-2xl bg-[#111111] border border-white/10 hover:border-[#D5FF40]/70 transition-all duration-300 p-3 sm:p-4 cursor-pointer shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D5FF40]"
                  >
                    <div className="w-full aspect-[3/4] rounded-xl bg-[#080808] overflow-hidden flex items-center justify-center">
                      <img
                        src={item.src}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Clean Full-Screen Image Lightbox (Zero Text Overlay) */}
      <AnimatePresence>
        {currentLightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl p-6 sm:p-12"
            role="dialog"
            aria-modal="true"
            aria-label={currentLightboxItem.title}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close"
              className="absolute top-6 right-6 z-20 w-11 h-11 rounded-full bg-[#191919] border border-white/15 text-white hover:bg-[#D5FF40] hover:text-[#080808] transition-colors flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {lightboxState && lightboxState.items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    prevLightbox();
                  }}
                  aria-label="Previous"
                  className="absolute left-4 sm:left-8 z-20 w-11 h-11 rounded-full bg-[#191919]/90 border border-white/15 text-white hover:bg-[#D5FF40] hover:text-[#080808] transition-colors flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    nextLightbox();
                  }}
                  aria-label="Next"
                  className="absolute right-4 sm:right-8 z-20 w-11 h-11 rounded-full bg-[#191919]/90 border border-white/15 text-white hover:bg-[#D5FF40] hover:text-[#080808] transition-colors flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-[90vw] max-h-[85vh] flex items-center justify-center"
            >
              <img
                src={currentLightboxItem.src}
                alt={currentLightboxItem.title}
                className="max-w-[90vw] max-h-[85vh] object-contain rounded-xl shadow-2xl"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default WorkSection;
