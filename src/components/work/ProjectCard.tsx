import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Play, Maximize2, Sparkles, Film, Camera, Palette, Aperture } from 'lucide-react';
import type { Project } from '../../types';
import { getCategoryLabel } from '../../data/projects';

export interface ProjectCardProps {
  project: Project;
  aspectRatio?: string;
  className?: string;
  priority?: boolean;
  onOpenLightbox?: (imageSrc: string, title: string) => void;
}

export function ProjectCard({
  project,
  aspectRatio = 'aspect-[4/3]',
  className = '',
  priority = false,
  onOpenLightbox,
}: ProjectCardProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const categoryLabel = getCategoryLabel(project.category);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (project.videoUrl && videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay policy fallback
      });
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (project.videoUrl && videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  // Resolve discipline badge icon
  const getDisciplineIcon = () => {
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

  // Resolve technical camera/specs label for each project
  const getTechnicalSpec = () => {
    if (project.category === 'cinematography') {
      return project.cameraSpecs
        ? `${project.cameraSpecs.lens} • ${project.cameraSpecs.aperture}`
        : '35MM RAW // ARRI & SONY';
    }
    if (project.category === 'video-editing') {
      return project.slug.includes('vertical') ? '9:16 VERTICAL 4K // 60FPS' : '2.39:1 CINEMATIC CUT';
    }
    return 'POSTER & VISUAL IDENTITY';
  };

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`group relative block w-full overflow-hidden rounded-3xl bg-[#111111] border border-white/10 hover:border-[#D5FF40]/60 transition-all duration-500 hover:shadow-[0_20px_50px_-10px_rgba(213,255,64,0.22)] select-none ${aspectRatio} ${className}`}
    >
      <Link
        to={`/work/${project.category}/${project.slug}`}
        className="absolute inset-0 z-10"
        aria-label={`View project: ${project.title}`}
      />

      {/* Background skeleton loader */}
      <div
        className={`absolute inset-0 bg-[#161616] transition-opacity duration-700 ${
          isLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100 animate-pulse'
        }`}
        aria-hidden="true"
      />

      {/* Cover Image */}
      <img
        src={project.coverImage}
        alt={`${project.title} - ${categoryLabel}`}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setIsLoaded(true)}
        className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-105 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Live Video Hover Loop Preview for Video Projects */}
      {project.videoUrl && (
        <video
          ref={videoRef}
          src={project.videoUrl}
          muted
          loop
          playsInline
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 pointer-events-none ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Gradient Overlays for High-End Cinematic Contrast */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/70 to-transparent opacity-95 group-hover:opacity-85 transition-opacity duration-500 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#080808]/75 via-transparent to-transparent opacity-80 group-hover:opacity-50 transition-opacity duration-500 pointer-events-none"
        aria-hidden="true"
      />

      {/* Top Header Tags */}
      <div className="absolute top-5 inset-x-5 sm:top-6 sm:inset-x-6 z-20 flex items-center justify-between pointer-events-none">
        
        {/* Technical Camera Spec Pill */}
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#080808]/90 backdrop-blur-md border border-white/15 text-[11px] font-mono tracking-wider text-[#A4A4A4] group-hover:border-[#D5FF40]/50 group-hover:text-[#F5F3EF] transition-colors">
          {getDisciplineIcon()}
          <span>{getTechnicalSpec()}</span>
        </div>

        {/* Quick Actions (Lightbox & Arrow) */}
        <div className="flex items-center gap-2.5 pointer-events-auto">
          {onOpenLightbox && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenLightbox(project.coverImage, project.title);
              }}
              className="w-10 h-10 rounded-full bg-[#080808]/90 backdrop-blur-md border border-white/15 flex items-center justify-center text-[#A4A4A4] hover:text-[#D5FF40] hover:border-[#D5FF40]/50 hover:bg-[#141414] transition-all shadow-md"
              title="Expand High-Res Frame"
              aria-label="Expand image"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          )}

          <div className="w-10 h-10 rounded-full bg-[#080808]/90 backdrop-blur-md border border-white/15 flex items-center justify-center text-[#F5F3EF] group-hover:bg-[#D5FF40] group-hover:text-[#080808] group-hover:border-[#D5FF40] group-hover:scale-105 transition-all shadow-lg">
            {project.videoUrl ? (
              <Play className="w-4 h-4 fill-current translate-x-0.5" />
            ) : (
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            )}
          </div>
        </div>

      </div>

      {/* Content at Bottom: Category, Title, Specs & Hover Teaser */}
      <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 md:p-9 z-20 flex flex-col justify-end pointer-events-none">
        
        {/* Category Label with glowing accent pip */}
        <div className="flex items-center gap-2.5 mb-2.5">
          <span className="w-2 h-2 rounded-full bg-[#D5FF40] shadow-[0_0_8px_#D5FF40]" />
          <span className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-[#D5FF40]">
            {categoryLabel}
          </span>
          {project.videoUrl && (
            <span className="text-[10px] font-mono uppercase tracking-widest text-white/90 bg-white/10 px-2.5 py-0.5 rounded-full border border-white/10">
              LIVE PREVIEW
            </span>
          )}
        </div>

        {/* Project Title */}
        <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-[#F5F3EF] tracking-tight group-hover:text-white transition-colors duration-300 font-heading leading-[1.18] mb-2 line-clamp-2">
          {project.title}
        </h3>

        {/* Year / Client info & Metadata */}
        <div className="flex items-center gap-2.5 mt-2 text-xs sm:text-sm text-[#A4A4A4] font-normal">
          {project.year && <span className="font-mono text-xs text-[#D5FF40] font-semibold">{project.year}</span>}
          {project.year && project.client && <span className="text-white/20">•</span>}
          {project.client && <span>{project.client}</span>}
        </div>

        {/* Discipline-Specific Extra Details Pill Bar */}
        {project.category === 'cinematography' && project.cameraSpecs && (
          <div className="flex items-center gap-2.5 mt-4 pt-3 border-t border-white/10 text-[11px] font-mono text-white/70">
            <Aperture className="w-3.5 h-3.5 text-[#D5FF40]" />
            <span>{project.cameraSpecs.body}</span>
            <span>•</span>
            <span className="text-[#D5FF40] font-semibold">{project.cameraSpecs.aperture}</span>
            <span>•</span>
            <span>{project.cameraSpecs.iso}</span>
          </div>
        )}

        {project.category === 'graphic-design' && project.designDetails?.colorPalette && (
          <div className="flex items-center gap-2 mt-4 pt-3 border-t border-white/10">
            <span className="text-[11px] font-mono text-white/50 mr-1">PALETTE:</span>
            {project.designDetails.colorPalette.slice(0, 4).map((hex) => (
              <span
                key={hex}
                className="w-3.5 h-3.5 rounded-full border border-white/30 shadow-sm"
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>
        )}

        {/* Bottom animated border glow */}
        <div className="w-0 group-hover:w-full h-[2px] bg-[#D5FF40] mt-4 transition-all duration-500 ease-out" />

      </div>
    </div>
  );
}

export default ProjectCard;
