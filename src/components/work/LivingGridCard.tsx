import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, Sparkles, Film, Camera, Palette, Maximize2, Type } from 'lucide-react';
import type { Project } from '../../types';

export interface LivingGridCardProps {
  project: Project;
  aspectRatio?: string;
  className?: string;
  onOpenTheater: (project: Project) => void;
}

export const LivingGridCard: React.FC<LivingGridCardProps> = ({
  project,
  aspectRatio = 'aspect-[16/10]',
  className = '',
  onOpenTheater,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [videoActive, setVideoActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const isVideoDiscipline =
    project.category === 'video-editing' ||
    (project.category === 'cinematography' && Boolean(project.hoverPreviewUrl || project.videoUrl));
  const isDesignDiscipline = project.category === 'graphic-design';

  // IntersectionObserver to save bandwidth on non-visible cards
  useEffect(() => {
    if (!isVideoDiscipline) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVideoActive(true);
          }
        });
      },
      { rootMargin: '200px' }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [isVideoDiscipline]);

  // Video hover preview playback
  const handleMouseEnter = () => {
    setIsHovered(true);
    if (isVideoDiscipline && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {
        // Browser autoplay policy fallback
      });
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (isVideoDiscipline && videoRef.current) {
      videoRef.current.pause();
    }
  };

  // Discipline icon
  const renderDisciplineIcon = () => {
    switch (project.category) {
      case 'cinematography':
        return <Camera className="w-3.5 h-3.5 text-[#D5FF40]" />;
      case 'video-editing':
        return <Film className="w-3.5 h-3.5 text-[#D5FF40]" />;
      case 'graphic-design':
        return <Palette className="w-3.5 h-3.5 text-[#D5FF40]" />;
      default:
        return <Sparkles className="w-3.5 h-3.5 text-[#D5FF40]" />;
    }
  };

  // Resolved video preview snippet URL
  const videoSnippetUrl = project.hoverPreviewUrl || project.videoUrl;

  return (
    <motion.div
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      onClick={() => onOpenTheater(project)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`group relative w-full overflow-hidden rounded-[28px] bg-[#111111] border border-white/10 hover:border-[#D5FF40]/70 transition-colors duration-500 cursor-pointer shadow-[0_20px_50px_-15px_rgba(0,0,0,0.9)] select-none ${aspectRatio} ${className}`}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenTheater(project);
        }
      }}
      aria-label={`Open theater view for ${project.title}`}
    >
      {/* ── SKELETON LOADER ── */}
      <div
        className={`absolute inset-0 bg-[#151515] transition-opacity duration-700 ${
          isLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100 animate-pulse'
        }`}
        aria-hidden="true"
      />

      {/* ── BASE LAYER: STATIC HIGH-RES COVER IMAGE ── */}
      <img
        src={project.coverImage}
        alt={project.title}
        loading="lazy"
        decoding="async"
        onLoad={() => setIsLoaded(true)}
        className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-out ${
          isDesignDiscipline && isHovered ? 'scale-105 brightness-105' : 'scale-100'
        } ${isLoaded ? 'opacity-100' : 'opacity-0'} ${
          isVideoDiscipline && isHovered && videoSnippetUrl ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* ── VIDEO HOVER LAYER: AUTO-PLAYS MUTED 5S LOOPED CLIP ── */}
      {isVideoDiscipline && videoSnippetUrl && videoActive && (
        <video
          ref={videoRef}
          src={videoSnippetUrl}
          muted
          loop
          playsInline
          preload="none"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 pointer-events-none ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* ── GRAPHIC DESIGN HOVER ACCENT & TYPOGRAPHY PREVIEW ── */}
      {isDesignDiscipline && (
        <div
          className={`absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent p-6 flex flex-col justify-between transition-opacity duration-500 pointer-events-none ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Top typography spec pill */}
          {project.designDetails?.typography && (
            <div className="self-end px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-[#D5FF40]/40 text-[10px] font-mono text-[#D5FF40] flex items-center gap-1.5 shadow-lg">
              <Type className="w-3 h-3" />
              <span>{project.designDetails.typography[0]}</span>
            </div>
          )}

          {/* Color palette pop */}
          {project.designDetails?.colorPalette && (
            <div className="flex items-center gap-2 mb-20">
              {project.designDetails.colorPalette.slice(0, 4).map((hex) => (
                <span
                  key={hex}
                  className="w-4 h-4 rounded-full border border-white/40 shadow-md"
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── CINEMATIC CONTRAST GRADIENT OVERLAYS ── */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/60 to-transparent opacity-95 group-hover:opacity-80 transition-opacity duration-500 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#080808]/70 via-transparent to-transparent opacity-70 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none"
        aria-hidden="true"
      />

      {/* ── TOP BADGE BAR ── */}
      <div className="absolute top-4 inset-x-4 sm:top-5 sm:inset-x-5 z-20 flex items-center justify-between pointer-events-none">
        {/* Discipline indicator */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#080808]/85 backdrop-blur-md border border-white/15 text-[10px] font-mono uppercase tracking-widest text-[#F5F3EF] group-hover:border-[#D5FF40]/50 transition-colors">
          {renderDisciplineIcon()}
          <span>{project.category.replace('-', ' ')}</span>
        </div>

        {/* Hover Action Badge: Theater Zoom Button */}
        <div className="flex items-center gap-2">
          {isVideoDiscipline && (
            <div
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/10 text-[9px] font-mono text-white/70 uppercase tracking-widest transition-opacity duration-300 ${
                isHovered ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <Play className="w-2.5 h-2.5 fill-current text-[#D5FF40]" />
              <span>PREVIEW</span>
            </div>
          )}

          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#080808]/90 backdrop-blur-md border border-white/15 flex items-center justify-center text-[#F5F3EF] group-hover:bg-[#D5FF40] group-hover:text-[#080808] group-hover:border-[#D5FF40] group-hover:scale-105 transition-all shadow-xl pointer-events-auto">
            <Maximize2 className="w-4 h-4 transition-transform group-hover:scale-110" />
          </div>
        </div>
      </div>

      {/* ── BOTTOM OVERLAY: [Project Title] | [Role Tag] ── */}
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 md:p-8 z-20 flex flex-col justify-end pointer-events-none">
        
        {/* Role Tag & Client */}
        <div className="flex flex-wrap items-center gap-2 mb-2 font-mono text-[11px]">
          <span className="w-2 h-2 rounded-full bg-[#D5FF40] shadow-[0_0_8px_#D5FF40]" />
          <span className="font-bold uppercase tracking-[0.2em] text-[#D5FF40]">
            {project.roleTag}
          </span>
          {project.client && (
            <>
              <span className="text-white/30">•</span>
              <span className="text-[#A4A4A4] uppercase tracking-wider">{project.client}</span>
            </>
          )}
        </div>

        {/* Project Title */}
        <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-[#F5F3EF] tracking-tight group-hover:text-white transition-colors duration-300 font-heading leading-tight line-clamp-2">
          {project.title}
        </h3>

        {/* Micro-specs preview (Camera lens or cuts count or color palette) */}
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/10 text-[11px] font-mono text-white/60 pointer-events-auto">
          <span>{project.year || '2024'}</span>
          <div className="flex items-center gap-2">
            <Link
              to={`/work/${project.category}/${project.slug}`}
              onClick={(e) => e.stopPropagation()}
              className="px-2.5 py-1 rounded-lg bg-[#D5FF40] text-[#080808] font-bold text-[10px] uppercase tracking-wider hover:bg-white transition-colors"
            >
              DETAILS PAGE →
            </Link>
          </div>
        </div>

        {/* Animated Accent Bar */}
        <div className="w-0 group-hover:w-full h-[2px] bg-[#D5FF40] mt-3 transition-all duration-500 ease-out" />
      </div>
    </motion.div>
  );
};

export default LivingGridCard;
