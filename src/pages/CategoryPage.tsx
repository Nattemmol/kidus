import { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePortfolioMedia } from '../data/customWorkStore';
import type { PortfolioMediaItem, WorkCategory } from '../types';

function resolveCategory(raw?: string): WorkCategory {
  switch (raw) {
    case 'video':
    case 'video-editing':
      return 'video';
    case 'graphic-design':
    case 'graphics':
      return 'graphic-design';
    case 'photo':
    case 'cinematography':
    default:
      return 'photo';
  }
}

const CATEGORY_TITLES: Record<WorkCategory, string> = {
  photo: 'Photo',
  video: 'Video',
  'graphic-design': 'Graphic Design',
};

const CATEGORY_LINKS: { id: WorkCategory; label: string; to: string }[] = [
  { id: 'photo', label: 'Photo', to: '/work/photo' },
  { id: 'video', label: 'Video', to: '/work/video' },
  { id: 'graphic-design', label: 'Graphic Design', to: '/work/graphic-design' },
];

export function CategoryPage() {
  const { category } = useParams<{ category: string }>();
  const activeCategory = resolveCategory(category);
  const { photos, videos, graphics } = usePortfolioMedia();

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const items: PortfolioMediaItem[] =
    activeCategory === 'video'
      ? videos
      : activeCategory === 'graphic-design'
      ? graphics
      : photos;

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const prevLightbox = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null || items.length <= 1
        ? prev
        : (prev - 1 + items.length) % items.length
    );
  }, [items.length]);

  const nextLightbox = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null || items.length <= 1 ? prev : (prev + 1) % items.length
    );
  }, [items.length]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activeCategory]);

  useEffect(() => {
    if (lightboxIndex === null) return;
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
  }, [lightboxIndex, closeLightbox, prevLightbox, nextLightbox]);

  const activeLightboxItem =
    lightboxIndex !== null ? items[lightboxIndex] : null;

  return (
    <main className="min-h-screen bg-[#080808] text-[#F5F3EF] pt-32 pb-24 px-6 sm:px-10 lg:px-16">
      <div className={activeCategory === 'video' ? 'max-w-[1536px] mx-auto' : 'max-w-7xl mx-auto'}>
        <div className="mb-10">
          <Link
            to="/#disciplines"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#A4A4A4] hover:text-[#D5FF40] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back</span>
          </Link>
        </div>

        {/* Title & 3 Categories Only */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10 mb-14 border-b border-white/10">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black font-heading uppercase tracking-tight text-[#F5F3EF]">
            {CATEGORY_TITLES[activeCategory]}
          </h1>

          <div className="flex flex-wrap items-center gap-3">
            {CATEGORY_LINKS.map((cat) => {
              const isCurrent = cat.id === activeCategory;
              return (
                <Link
                  key={cat.id}
                  to={cat.to}
                  onClick={() => setLightboxIndex(null)}
                  className={`px-6 py-3 rounded-full text-xs sm:text-sm font-heading font-bold uppercase tracking-wider transition-all border ${
                    isCurrent
                      ? 'bg-[#D5FF40] text-[#080808] border-[#D5FF40]'
                      : 'bg-[#111111] text-[#F5F3EF] border-white/15 hover:border-[#D5FF40]/60 hover:text-[#D5FF40]'
                  }`}
                >
                  {cat.label}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Clean Un-Overlapped Media Grid */}
        {activeCategory === 'video' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12">
            {items.map((item) => (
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
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={item.title}
                className="group w-full rounded-2xl bg-[#111111] border border-white/10 hover:border-[#D5FF40]/70 transition-all duration-300 p-3 sm:p-4 cursor-pointer shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D5FF40]"
              >
                <div
                  className={`w-full ${
                    activeCategory === 'graphic-design'
                      ? 'aspect-[3/4]'
                      : 'aspect-[4/5]'
                  } rounded-xl bg-[#080808] overflow-hidden flex items-center justify-center`}
                >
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
        )}
      </div>

      {/* Clean Lightbox */}
      <AnimatePresence>
        {activeLightboxItem && activeCategory !== 'video' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl p-6 sm:p-12"
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxItem.title}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close"
              className="absolute top-6 right-6 z-20 w-11 h-11 rounded-full bg-[#191919] border border-white/15 text-white hover:bg-[#D5FF40] hover:text-[#080808] transition-colors flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {items.length > 1 && (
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
                src={activeLightboxItem.src}
                alt={activeLightboxItem.title}
                className="max-w-[90vw] max-h-[85vh] object-contain rounded-xl shadow-2xl"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

export default CategoryPage;
