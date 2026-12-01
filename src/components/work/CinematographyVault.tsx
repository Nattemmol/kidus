import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Camera,
  Aperture,
  Eye,
  Maximize2,
  Sliders,
  Layers,
  Sparkles,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Sun,
  Tv,
} from 'lucide-react';
import type { Project } from '../../types';
import { Link } from 'react-router-dom';

interface CinematographyVaultProps {
  projects: Project[];
  onOpenLightbox: (src: string, title: string) => void;
  onOpenTheater?: (project: Project) => void;
}

export function CinematographyVault({
  projects,
  onOpenLightbox,
  onOpenTheater,
}: CinematographyVaultProps) {
  const cinProjects = projects.filter((p) => p.category === 'cinematography');

  // Sub-filter tabs
  const [activeSubFilter, setActiveSubFilter] = useState<'all' | string>('all');

  // Widescreen reel player state
  const [isPlayingReel, setIsPlayingReel] = useState(false);
  const [isMutedReel, setIsMutedReel] = useState(true);
  const reelVideoRef = useRef<HTMLVideoElement>(null);

  // Active highlighted cinematography project for the top scope player
  const reelProject = cinProjects[0] || projects[0];

  const filtered =
    activeSubFilter === 'all'
      ? cinProjects
      : cinProjects.filter((p) => p.slug.includes(activeSubFilter));

  const togglePlayReel = () => {
    if (!reelVideoRef.current) return;
    if (isPlayingReel) {
      reelVideoRef.current.pause();
      setIsPlayingReel(false);
    } else {
      reelVideoRef.current.play().then(() => setIsPlayingReel(true)).catch(() => {});
    }
  };

  const toggleMuteReel = () => {
    if (!reelVideoRef.current) return;
    reelVideoRef.current.muted = !isMutedReel;
    setIsMutedReel(!isMutedReel);
  };

  return (
    <div className="space-y-24 sm:space-y-36">
      
      {/* ── 1. CINEMATOGRAPHY LAB HEADER & LIVE SCOPE PLAYER ── */}
      <div className="relative rounded-[36px] bg-[#0c0c0c] border border-white/10 p-8 sm:p-14 lg:p-20 overflow-hidden shadow-2xl">
        {/* Glow ambient background */}
        <div
          className="absolute -top-40 right-0 w-[600px] h-[600px] rounded-full bg-[#D5FF40]/[0.05] blur-[180px] pointer-events-none"
          aria-hidden="true"
        />

        {/* Lab Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pb-10 border-b border-white/10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <Camera className="w-5 h-5 text-[#D5FF40]" />
              <span className="text-xs font-mono tracking-[0.26em] text-[#D5FF40] uppercase font-bold">
                DISCIPLINE 01 // CINEMATOGRAPHY & CAMERA WORK
              </span>
            </div>
            <h3 className="text-3xl sm:text-5xl lg:text-6xl font-black font-heading uppercase text-[#F5F3EF]">
              LIGHT, OPTICS & COMPOSITION
            </h3>
            <p className="text-[#A4A4A4] text-base sm:text-lg mt-4 max-w-3xl font-light leading-relaxed">
              From handheld naturalism to sculpted high-fashion key lighting. Operating with intentional dynamic range, anamorphic depth, and S-Log3 film color science.
            </p>
          </div>

          {/* Camera Gear & Sensor Standards HUD */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 text-xs font-mono self-start lg:self-auto">
            <div className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10">
              <span className="text-[#A4A4A4] block text-[11px] mb-1 uppercase tracking-wider">PRIMARY CAMERA:</span>
              <span className="text-[#F5F3EF] font-bold text-sm">Sony FX3 Cinema Line</span>
            </div>
            <div className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10">
              <span className="text-[#A4A4A4] block text-[11px] mb-1 uppercase tracking-wider">COLOR SCIENCE:</span>
              <span className="text-[#D5FF40] font-bold text-sm">S-Log3 • ACEScc 2383</span>
            </div>
          </div>
        </div>

        {/* ── 2. LIVE ANAMORPHIC CINEMA SCOPE REEL (2.39:1) ── */}
        <div className="mt-12">
          <div className="flex items-center justify-between text-xs font-mono text-[#A4A4A4] uppercase tracking-wider mb-4">
            <span className="flex items-center gap-2">
              <Tv className="w-4 h-4 text-[#D5FF40]" />
              <span>LIVE CAMERA MOTION REEL // 2.39:1 ANAMORPHIC SCOPE</span>
            </span>
            <span className="text-[#D5FF40] font-bold">4K DUAL BASE ISO 800 / 12800</span>
          </div>

          <div className="relative rounded-3xl overflow-hidden bg-black border border-white/15 aspect-[2.39/1] max-h-[580px] w-full flex items-center justify-center group shadow-[0_25px_60px_rgba(0,0,0,0.95)]">
            {/* Cinematic Letterbox Aspect Bars */}
            <div className="absolute top-0 inset-x-0 h-4 sm:h-6 bg-black/90 z-20 pointer-events-none" />
            <div className="absolute bottom-0 inset-x-0 h-4 sm:h-6 bg-black/90 z-20 pointer-events-none" />

            {/* Video Player */}
            <video
              ref={reelVideoRef}
              src={reelProject.videoUrl || reelProject.hoverPreviewUrl}
              poster={reelProject.coverImage}
              playsInline
              loop
              muted={isMutedReel}
              onClick={togglePlayReel}
              className="w-full h-full object-cover cursor-pointer"
            />

            {/* Play Button Overlay */}
            {!isPlayingReel && (
              <button
                type="button"
                onClick={togglePlayReel}
                className="absolute z-30 w-20 h-20 rounded-full bg-[#D5FF40] text-[#080808] flex items-center justify-center shadow-[0_0_50px_rgba(213,255,64,0.6)] hover:scale-110 transition-transform cursor-pointer"
                aria-label="Play Reel"
              >
                <Play className="w-8 h-8 fill-current translate-x-1" />
              </button>
            )}

            {/* Floating Camera Telemetry HUD Overlay */}
            <div className="absolute top-8 left-8 right-8 z-20 flex flex-wrap items-center justify-between gap-4 pointer-events-none">
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/20 text-xs font-mono text-[#D5FF40]">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span>REC // S-LOG3 S-GAMUT3.CINE</span>
              </div>
              <div className="flex items-center gap-3 px-4 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/20 text-xs font-mono text-[#F5F3EF]">
                <span>180° SHUTTER</span>
                <span className="text-white/30">•</span>
                <span>FE 35MM F/1.4 GM</span>
                <span className="text-white/30">•</span>
                <span>5600K WB</span>
              </div>
            </div>

            {/* Bottom Controls Bar */}
            <div className="absolute bottom-8 left-8 right-8 z-30 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={togglePlayReel}
                  className="px-4 py-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/20 text-xs font-mono text-[#F5F3EF] hover:bg-[#D5FF40] hover:text-[#080808] transition-all flex items-center gap-2"
                >
                  {isPlayingReel ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                  <span>{isPlayingReel ? 'PAUSE' : 'PLAY REEL'}</span>
                </button>
                <button
                  type="button"
                  onClick={toggleMuteReel}
                  className="p-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/20 text-xs text-[#F5F3EF] hover:bg-white/20 transition-all"
                  aria-label="Toggle Mute"
                >
                  {isMutedReel ? <VolumeX className="w-3.5 h-3.5 text-red-400" /> : <Volume2 className="w-3.5 h-3.5 text-[#D5FF40]" />}
                </button>
              </div>

              <div className="flex items-center gap-3">
                {onOpenTheater && (
                  <button
                    type="button"
                    onClick={() => onOpenTheater(reelProject)}
                    className="px-4 py-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/20 text-[#F5F3EF] font-mono text-xs hover:border-[#D5FF40] hover:text-[#D5FF40] transition-colors"
                  >
                    THEATER
                  </button>
                )}
                <Link
                  to={`/work/${reelProject.category}/${reelProject.slug}`}
                  className="px-5 py-2 rounded-xl bg-[#D5FF40] text-[#080808] font-mono text-xs font-bold uppercase hover:bg-white transition-colors flex items-center gap-2 shadow-lg"
                >
                  <span>FULL DETAILS PAGE</span>
                  <Maximize2 className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* ── 3. LIGHTING SETUP & OPTICAL RIGGING BREAKDOWN ── */}
        <div className="mt-14 pt-10 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-8 text-xs font-mono">
          <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
            <div className="flex items-center gap-3 text-[#D5FF40] mb-2 font-bold uppercase">
              <Sun className="w-4 h-4" />
              <span>KEY & AMBIENT SCULPTING</span>
            </div>
            <p className="text-[#A4A4A4] font-light leading-relaxed">
              Aputure 600d Pro modified through an 8×8 diffusion frame for soft wrap-around skin tones, complemented by natural Addis Ababa golden hour bounce.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
            <div className="flex items-center gap-3 text-[#D5FF40] mb-2 font-bold uppercase">
              <Layers className="w-4 h-4" />
              <span>LENS PACKAGE & DEPTH</span>
            </div>
            <p className="text-[#A4A4A4] font-light leading-relaxed">
              Prime focal lengths (35mm f/1.4 GM, 85mm f/1.4 Art) with shallow depth of field isolation, creamy circular bokeh, and controlled edge halation.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
            <div className="flex items-center gap-3 text-[#D5FF40] mb-2 font-bold uppercase">
              <Sparkles className="w-4 h-4" />
              <span>COLOR PIPELINE & LUT</span>
            </div>
            <p className="text-[#A4A4A4] font-light leading-relaxed">
              10-bit 4:2:2 All-Intra recording conformed to ACEScc color science, graded using custom Kodak 2383 35mm print film emulation.
            </p>
          </div>
        </div>
      </div>

      {/* ── 4. SUB-SERIES FILTER PILLS ── */}
      <div className="flex flex-wrap items-center gap-3.5 pb-6 border-b border-white/10 text-xs font-mono">
        <span className="text-[#A4A4A4] mr-3 uppercase tracking-widest flex items-center gap-2">
          <Sliders className="w-4 h-4 text-[#D5FF40]" /> OPTICAL SERIES:
        </span>
        <button
          type="button"
          onClick={() => setActiveSubFilter('all')}
          className={`px-5 py-2.5 rounded-xl transition-all ${
            activeSubFilter === 'all'
              ? 'bg-[#D5FF40] text-[#080808] font-bold shadow-md'
              : 'bg-[#111111] text-[#A4A4A4] hover:text-[#F5F3EF] border border-white/10'
          }`}
        >
          ALL ARCHIVES ({cinProjects.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveSubFilter('cultural')}
          className={`px-5 py-2.5 rounded-xl transition-all ${
            activeSubFilter === 'cultural'
              ? 'bg-[#D5FF40] text-[#080808] font-bold shadow-md'
              : 'bg-[#111111] text-[#A4A4A4] hover:text-[#F5F3EF] border border-white/10'
          }`}
        >
          CULTURAL PORTRAITS
        </button>
        <button
          type="button"
          onClick={() => setActiveSubFilter('fashion')}
          className={`px-5 py-2.5 rounded-xl transition-all ${
            activeSubFilter === 'fashion'
              ? 'bg-[#D5FF40] text-[#080808] font-bold shadow-md'
              : 'bg-[#111111] text-[#A4A4A4] hover:text-[#F5F3EF] border border-white/10'
          }`}
        >
          STUDIO FASHION
        </button>
        <button
          type="button"
          onClick={() => setActiveSubFilter('behind-the-lens')}
          className={`px-5 py-2.5 rounded-xl transition-all ${
            activeSubFilter === 'behind-the-lens'
              ? 'bg-[#D5FF40] text-[#080808] font-bold shadow-md'
              : 'bg-[#111111] text-[#A4A4A4] hover:text-[#F5F3EF] border border-white/10'
          }`}
        >
          ON-SET BTS
        </button>
        <button
          type="button"
          onClick={() => setActiveSubFilter('horizons')}
          className={`px-5 py-2.5 rounded-xl transition-all ${
            activeSubFilter === 'horizons'
              ? 'bg-[#D5FF40] text-[#080808] font-bold shadow-md'
              : 'bg-[#111111] text-[#A4A4A4] hover:text-[#F5F3EF] border border-white/10'
          }`}
        >
          ATMOSPHERIC HORIZONS
        </button>
      </div>

      {/* ── 5. CINEMATOGRAPHY CONTACT SHEET GRID ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, idx) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group rounded-[32px] bg-[#0c0c0c] border border-white/10 hover:border-[#D5FF40]/60 transition-all duration-500 overflow-hidden shadow-2xl flex flex-col justify-between"
            >
              {/* Slate Bar at Top */}
              <div className="px-8 py-5 bg-[#141414] border-b border-white/10 flex items-center justify-between text-xs font-mono text-[#A4A4A4]">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-[#D5FF40]" />
                  <span className="text-[#F5F3EF] font-bold tracking-wider uppercase">SLATE 0{idx + 1}</span>
                  <span className="text-white/20">|</span>
                  <span className="text-white/60">{project.cameraSpecs?.body || 'SONY CINEMA'}</span>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span className="text-[#D5FF40] font-semibold">{project.cameraSpecs?.lens || '35MM PRIME'}</span>
                </div>
              </div>

              {/* Main Image Frame with 16:10 Presentation */}
              <div
                className="relative aspect-[16/10] overflow-hidden bg-black cursor-pointer"
                onClick={() => onOpenLightbox(project.coverImage, project.title)}
              >
                <img
                  src={project.coverImage}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Gradient Shadows */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/35 pointer-events-none" />

                {/* Instant Lightbox Button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenLightbox(project.coverImage, project.title);
                  }}
                  className="absolute top-5 right-5 z-20 w-11 h-11 rounded-full bg-black/80 backdrop-blur-md border border-white/20 text-[#F5F3EF] hover:text-[#080808] hover:bg-[#D5FF40] hover:border-[#D5FF40] flex items-center justify-center transition-all shadow-lg"
                  aria-label="Inspect Full Frame"
                  title="Darkroom Fullscreen Zoom"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>

                {/* Camera EXIF Overlay HUD Pill */}
                <div className="absolute bottom-5 left-5 right-5 z-20 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
                  <div className="flex items-center gap-2.5 px-4 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 text-xs font-mono text-[#F5F3EF]">
                    <Aperture className="w-4 h-4 text-[#D5FF40]" />
                    <span>{project.cameraSpecs?.aperture || 'f/1.8'}</span>
                    <span className="text-white/30">•</span>
                    <span>{project.cameraSpecs?.shutter || '1/250s'}</span>
                    <span className="text-white/30">•</span>
                    <span>{project.cameraSpecs?.iso || 'ISO 400'}</span>
                  </div>

                  <span className="px-3 py-1.5 rounded-xl bg-black/80 backdrop-blur-md border border-[#D5FF40]/30 text-[11px] font-mono text-[#D5FF40] uppercase">
                    {project.cameraSpecs?.colorScience?.split('•')[0] || 'S-LOG3'}
                  </span>
                </div>
              </div>

              {/* Bottom Details & Link */}
              <div className="p-8 sm:p-10 flex flex-col justify-between flex-1">
                <div>
                  <h4 className="text-2xl sm:text-3xl font-bold font-heading uppercase text-[#F5F3EF] group-hover:text-[#D5FF40] transition-colors">
                    {project.title}
                  </h4>
                  <p className="text-[#A4A4A4] text-sm sm:text-base mt-3 font-light leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs font-mono text-[#A4A4A4]">
                    {project.gallery?.length || 1} STILLS IN ARCHIVE
                  </span>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(project.coverImage, project.title)}
                      className="text-xs font-mono text-[#D5FF40] hover:underline flex items-center gap-1.5"
                    >
                      <Eye className="w-4 h-4" />
                      <span>ZOOM</span>
                    </button>
                    {onOpenTheater && (
                      <button
                        type="button"
                        onClick={() => onOpenTheater(project)}
                        className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                      >
                        THEATER
                      </button>
                    )}
                    <Link
                      to={`/work/${project.category}/${project.slug}`}
                      className="px-5 py-2 rounded-xl bg-[#D5FF40] text-[#080808] font-bold font-mono text-xs uppercase hover:bg-white transition-colors shadow-md"
                    >
                      DETAILS PAGE →
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Camera Gear Manifest Banner */}
      <div className="p-10 sm:p-12 rounded-[32px] bg-[#0e0e0e] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-8 text-xs font-mono">
        <div className="flex items-center gap-4">
          <Layers className="w-5 h-5 text-[#D5FF40] shrink-0" />
          <span className="text-[#A4A4A4] text-sm leading-relaxed">
            PRIMARY CAMERA GEAR: <strong className="text-[#F5F3EF]">Sony FX3 Cinema Line • FE 35mm f/1.4 GM • 85mm f/1.4 Art • Aputure 600d Pro • Nanlite Pavotubes</strong>
          </span>
        </div>
        <div className="flex items-center gap-2 text-[#D5FF40] shrink-0 font-bold">
          <Sparkles className="w-4 h-4" />
          <span>4K RAW SENSOR CAPTURE</span>
        </div>
      </div>
    </div>
  );
}

export default CinematographyVault;
