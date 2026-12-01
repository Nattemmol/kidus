import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Camera,
  Film,
  Palette,
  Type,
  Copy,
  Check,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  SplitSquareVertical,
  ArrowUpRight,
} from 'lucide-react';
import type { Project } from '../../types';

export interface TheaterModalProps {
  project: Project | null;
  allProjects: Project[];
  isOpen: boolean;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
}

export const TheaterModal: React.FC<TheaterModalProps> = ({
  project,
  allProjects,
  isOpen,
  onClose,
  onSelectProject,
}) => {
  // Navigation indices
  const currentIndex = project ? allProjects.findIndex((p) => p.id === project.id) : -1;
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < allProjects.length - 1;

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      onSelectProject(allProjects[currentIndex - 1]);
    }
  }, [allProjects, currentIndex, onSelectProject]);

  const handleNext = useCallback(() => {
    if (currentIndex < allProjects.length - 1) {
      onSelectProject(allProjects[currentIndex + 1]);
    }
  }, [allProjects, currentIndex, onSelectProject]);

  // Keyboard navigation & body lock
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, handlePrev, handleNext]);

  if (!isOpen || !project) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-50 flex flex-col bg-black/95 backdrop-blur-2xl text-[#F5F3EF] overflow-y-auto selection:bg-[#D5FF40] selection:text-black"
        role="dialog"
        aria-modal="true"
        aria-label={`Theater deep dive: ${project.title}`}
      >
        {/* ── TOP STICKY THEATER HUD CONTROLS ── */}
        <div className="sticky top-0 z-40 flex items-center justify-between px-6 sm:px-10 py-5 bg-[#080808]/90 backdrop-blur-xl border-b border-white/10 shadow-2xl">
          {/* Left: Category Badge & Project Index */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono tracking-wider uppercase text-[#D5FF40]">
              <span className="w-2 h-2 rounded-full bg-[#D5FF40] animate-pulse" />
              <span>THEATER VIEW // {project.category.replace('-', ' ')}</span>
            </div>

            <span className="hidden sm:inline text-xs font-mono text-white/50">
              ACT {String(currentIndex + 1).padStart(2, '0')} OF {String(allProjects.length).padStart(2, '0')}
            </span>
          </div>

          {/* Center: Title */}
          <div className="hidden lg:block max-w-md truncate text-center">
            <span className="text-sm font-bold font-heading uppercase tracking-wide text-white">
              {project.title}
            </span>
            <span className="block text-[11px] font-mono text-[#D5FF40]">
              {project.roleTag}
            </span>
          </div>

          {/* Right: Prev / Next / Close */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              disabled={!hasPrev}
              className={`p-2.5 rounded-xl border transition-all ${
                hasPrev
                  ? 'bg-white/5 border-white/10 text-white hover:border-[#D5FF40] hover:text-[#D5FF40]'
                  : 'opacity-30 border-white/5 text-white/40 cursor-not-allowed'
              }`}
              title="Previous Project (Left Arrow)"
              aria-label="Previous project"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              disabled={!hasNext}
              className={`p-2.5 rounded-xl border transition-all ${
                hasNext
                  ? 'bg-white/5 border-white/10 text-white hover:border-[#D5FF40] hover:text-[#D5FF40]'
                  : 'opacity-30 border-white/5 text-white/40 cursor-not-allowed'
              }`}
              title="Next Project (Right Arrow)"
              aria-label="Next project"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <div className="w-[1px] h-6 bg-white/10 mx-1" />

            <Link
              to={`/work/${project.category}/${project.slug}`}
              onClick={onClose}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#D5FF40] text-[#080808] font-mono text-xs font-bold uppercase hover:bg-white transition-all shadow-md"
              title="Open dedicated project case study page"
            >
              <span className="hidden sm:inline">FULL DETAILS PAGE</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={onClose}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 border border-white/15 text-xs font-mono text-white hover:bg-[#D5FF40] hover:text-black hover:border-[#D5FF40] transition-all"
              aria-label="Close modal"
            >
              <span className="hidden sm:inline font-bold">CLOSE</span>
              <span className="hidden sm:inline text-[10px] opacity-60">[ESC]</span>
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* ── DYNAMIC THEATER BODY (Tailored to Discipline) ── */}
        <div className="flex-1 w-full max-w-7xl mx-auto px-6 sm:px-10 py-10 lg:py-16">
          {project.category === 'cinematography' ? (
            <CinematographyTheater project={project} />
          ) : project.category === 'video-editing' ? (
            <VideoEditingTheater project={project} />
          ) : (
            <GraphicDesignTheater project={project} />
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

// ═════════════════════════════════════════════════════════════════════════════
// 1. CINEMATOGRAPHY THEATER: WIDESCREEN VIDEO + TECHNICAL SPECS SIDEBAR
// ═════════════════════════════════════════════════════════════════════════════
interface CinematographyTheaterProps {
  project: Project;
}

const CinematographyTheater: React.FC<CinematographyTheaterProps> = ({ project }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [activeStill, setActiveStill] = useState<string>(project.coverImage);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <div className="space-y-12">
      {/* ── Main Dual-Column Layout: Ultra-Wide Video + Technical Specs Sidebar ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        
        {/* Left Column: Ultra-Wide Player (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* 2.39:1 / 16:9 Ultra-Wide Player Box with Letterbox styling */}
          <div className="relative w-full aspect-[16/9] sm:aspect-[2.39/1] rounded-3xl overflow-hidden bg-black border border-white/15 shadow-[0_25px_60px_rgba(0,0,0,0.95)] flex items-center justify-center group">
            {/* Top & Bottom Cinematic Letterbox Borders */}
            <div className="absolute top-0 inset-x-0 h-4 bg-black/90 z-20 pointer-events-none" />
            <div className="absolute bottom-0 inset-x-0 h-4 bg-black/90 z-20 pointer-events-none" />

            {project.videoUrl ? (
              <video
                ref={videoRef}
                src={project.videoUrl}
                poster={activeStill}
                playsInline
                muted={isMuted}
                loop
                onClick={togglePlay}
                className="w-full h-full object-cover cursor-pointer"
              />
            ) : (
              <img
                src={activeStill}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            )}

            {/* Play Overlay */}
            {project.videoUrl && !isPlaying && (
              <button
                type="button"
                onClick={togglePlay}
                className="absolute z-30 w-20 h-20 rounded-full bg-[#D5FF40] text-black flex items-center justify-center shadow-[0_0_50px_rgba(213,255,64,0.6)] hover:scale-110 transition-transform cursor-pointer"
                aria-label="Play video reel"
              >
                <Play className="w-8 h-8 fill-current translate-x-1" />
              </button>
            )}

            {/* Bottom Player Overlay Bar */}
            <div className="absolute bottom-4 inset-x-6 z-30 flex items-center justify-between text-xs font-mono text-white pointer-events-auto">
              {project.videoUrl && (
                <div className="flex items-center gap-3 bg-black/80 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/10">
                  <button type="button" onClick={togglePlay} className="hover:text-[#D5FF40]">
                    {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                  </button>
                  <button type="button" onClick={toggleMute} className="hover:text-[#D5FF40]">
                    {isMuted ? <VolumeX className="w-3.5 h-3.5 text-red-400" /> : <Volume2 className="w-3.5 h-3.5 text-[#D5FF40]" />}
                  </button>
                  <span className="text-[#D5FF40]">24 FPS // ANAMORPHIC</span>
                </div>
              )}

              <div className="bg-black/80 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/10 text-[11px] text-[#A4A4A4]">
                {project.cameraSpecs?.focalLength || '35mm'} • {project.cameraSpecs?.aperture || 'f/1.6'}
              </div>
            </div>
          </div>

          {/* Project Title & Context */}
          <div>
            <div className="flex items-center gap-2 mb-2 text-xs font-mono text-[#D5FF40] uppercase tracking-widest font-bold">
              <span>{project.roleTag}</span>
              <span className="text-white/30">•</span>
              <span>{project.client}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black font-heading uppercase text-white tracking-tight">
              {project.title}
            </h2>
            <p className="text-[#A4A4A4] text-base leading-relaxed mt-4 font-light">
              {project.description}
            </p>
          </div>
        </div>

        {/* Right Column: "Technical Specs" Sidebar Overlay (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-7 sm:p-8 rounded-3xl bg-[#0f0f0f] border border-white/10 shadow-xl space-y-6">
            <div className="flex items-center gap-2.5 pb-4 border-b border-white/10 text-xs font-mono tracking-widest uppercase text-[#D5FF40] font-bold">
              <Camera className="w-4 h-4 text-[#D5FF40]" />
              <span>TECHNICAL CAMERA HUD</span>
            </div>

            {/* Camera Body & Sensor */}
            <div className="space-y-1">
              <span className="text-[11px] font-mono text-[#A4A4A4] uppercase tracking-wider block">
                CAMERA RIG & SENSOR
              </span>
              <span className="text-base font-bold text-white block">
                {project.cameraSpecs?.body || 'Sony FX3 Cinema Rig'}
              </span>
              <span className="text-xs text-white/60 font-mono block">
                {project.cameraSpecs?.sensor || 'Full-Frame 35mm Back-Illuminated Sensor'}
              </span>
            </div>

            {/* Lenses & Optical Specs */}
            <div className="space-y-1 pt-3 border-t border-white/5">
              <span className="text-[11px] font-mono text-[#A4A4A4] uppercase tracking-wider block">
                LENSES & EXPOSURE
              </span>
              <span className="text-sm font-semibold text-[#D5FF40] block">
                {project.cameraSpecs?.lens || '35mm Prime'}
              </span>
              <div className="flex items-center gap-3 text-xs font-mono text-white/70 mt-1">
                <span>{project.cameraSpecs?.aperture || 'f/1.6'}</span>
                <span>•</span>
                <span>{project.cameraSpecs?.shutter || '180° / 1/250s'}</span>
                <span>•</span>
                <span>{project.cameraSpecs?.iso || 'ISO 400'}</span>
              </div>
            </div>

            {/* Lighting Setup Breakdown */}
            <div className="space-y-1 pt-3 border-t border-white/5">
              <span className="text-[11px] font-mono text-[#A4A4A4] uppercase tracking-wider block">
                LIGHTING DESIGN & MODIFIERS
              </span>
              <p className="text-xs text-white/80 leading-relaxed font-mono">
                {project.cameraSpecs?.lightingSetup ||
                  'Key: High-output daylight through 8x8 diffusion • Fill: Negative black velvet fill • Rim: Astera tube accent'}
              </p>
            </div>

            {/* Color Science & LUT */}
            <div className="space-y-1 pt-3 border-t border-white/5">
              <span className="text-[11px] font-mono text-[#A4A4A4] uppercase tracking-wider block">
                COLOR SCIENCE & PIPELINE
              </span>
              <span className="text-xs font-mono text-[#D5FF40] block">
                {project.cameraSpecs?.colorScience || 'S-Log3 • ACEScc • Kodak 2383 Emulation'}
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* ── Stills Reel from the Shoot (Click to inspect) ── */}
      {project.gallery && project.gallery.length > 0 && (
        <div className="pt-8 border-t border-white/10 space-y-4">
          <div className="flex items-center justify-between text-xs font-mono uppercase text-[#A4A4A4] tracking-wider">
            <span>SHOOT RUSHES & KEYFRAME STILLS ({project.gallery.length})</span>
            <span className="text-[#D5FF40]">SELECT ANY STILL TO VIEW IN SCREEN</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3.5">
            {project.gallery.map((still, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setActiveStill(still.src);
                  if (videoRef.current) videoRef.current.pause();
                  setIsPlaying(false);
                }}
                className={`relative aspect-[16/10] rounded-xl overflow-hidden border transition-all ${
                  activeStill === still.src
                    ? 'border-[#D5FF40] shadow-[0_0_15px_rgba(213,255,64,0.3)] scale-[1.03]'
                    : 'border-white/10 hover:border-white/30 opacity-70 hover:opacity-100'
                }`}
              >
                <img src={still.src} alt={still.alt} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ═════════════════════════════════════════════════════════════════════════════
// 2. VIDEO EDITING THEATER: INTERACTIVE SPLIT-SCREEN (RAW VS GRADED) + TIMELINE
// ═════════════════════════════════════════════════════════════════════════════
interface VideoEditingTheaterProps {
  project: Project;
}

const VideoEditingTheater: React.FC<VideoEditingTheaterProps> = ({ project }) => {
  const [viewMode, setViewMode] = useState<'split' | 'raw' | 'graded'>('split');
  const [sliderPos, setSliderPos] = useState<number>(50); // percentage 0-100
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const rawImage = project.splitScreen?.rawImageOrVideo || project.gallery?.[1]?.src || project.coverImage;
  const gradedImage = project.splitScreen?.gradedImageOrVideo || project.coverImage;

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <div className="space-y-12">
      {/* ── Mode Switcher Bar ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-3 rounded-2xl bg-[#0f0f0f] border border-white/10">
        <div className="flex items-center gap-2">
          <SplitSquareVertical className="w-4 h-4 text-[#D5FF40]" />
          <span className="text-xs font-mono font-bold tracking-wider uppercase text-white">
            INTERACTIVE BEFORE / AFTER GRADING COMPARISON
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono">
          <button
            type="button"
            onClick={() => setViewMode('raw')}
            className={`px-3.5 py-1.5 rounded-xl transition-all ${
              viewMode === 'raw'
                ? 'bg-[#D5FF40] text-black font-bold shadow-md'
                : 'bg-white/5 text-[#A4A4A4] hover:text-white'
            }`}
          >
            RAW S-LOG FOOTAGE
          </button>
          <button
            type="button"
            onClick={() => setViewMode('graded')}
            className={`px-3.5 py-1.5 rounded-xl transition-all ${
              viewMode === 'graded'
                ? 'bg-[#D5FF40] text-black font-bold shadow-md'
                : 'bg-white/5 text-[#A4A4A4] hover:text-white'
            }`}
          >
            FINAL COLOR GRADED
          </button>
          <button
            type="button"
            onClick={() => setViewMode('split')}
            className={`px-3.5 py-1.5 rounded-xl transition-all ${
              viewMode === 'split'
                ? 'bg-[#D5FF40] text-black font-bold shadow-md'
                : 'bg-white/5 text-[#A4A4A4] hover:text-white'
            }`}
          >
            DRAGGABLE SPLIT-SCREEN
          </button>
        </div>
      </div>

      {/* ── Interactive Split-Screen Display ── */}
      <div className="relative w-full aspect-[16/9] sm:aspect-[2.39/1] max-h-[580px] rounded-3xl overflow-hidden bg-black border border-white/15 shadow-[0_25px_60px_rgba(0,0,0,0.95)] select-none">
        {/* Layer 1: Graded Cut (Base) */}
        <div className="absolute inset-0 w-full h-full">
          <img
            src={gradedImage}
            alt="Final Graded Cut"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Layer 2: Raw Footage (Clipped by sliderPos when in 'split', or full when in 'raw') */}
        <div
          className="absolute inset-0 w-full h-full overflow-hidden transition-all duration-75"
          style={{
            clipPath:
              viewMode === 'raw'
                ? 'inset(0 0% 0 0)'
                : viewMode === 'graded'
                ? 'inset(0 100% 0 0)'
                : `inset(0 ${100 - sliderPos}% 0 0)`,
          }}
        >
          <img
            src={rawImage}
            alt="Raw S-Log Footage"
            className="w-full h-full object-cover filter brightness-95 saturate-60"
          />
          {/* Flat Log HUD Overlay */}
          <div className="absolute top-6 left-6 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/20 text-[10px] font-mono tracking-widest text-white/80 uppercase">
            [RAW S-LOG3 SENSOR CAPTURE]
          </div>
        </div>

        {/* Graded HUD Overlay on Right Side */}
        <div className="absolute top-6 right-6 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-[#D5FF40]/40 text-[10px] font-mono tracking-widest text-[#D5FF40] uppercase">
          [FINAL COLOR GRADED MASTER]
        </div>

        {/* Interactive Slider Divider Handle (Only visible in 'split' mode) */}
        {viewMode === 'split' && (
          <div
            className="absolute top-0 bottom-0 w-1 bg-[#D5FF40] shadow-[0_0_20px_#D5FF40] cursor-ew-resize z-30"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#D5FF40] text-black flex items-center justify-center font-bold text-xs shadow-2xl">
              ⇄
            </div>
          </div>
        )}

        {/* Invisible Range Input Overlay for Dragging */}
        {viewMode === 'split' && (
          <input
            type="range"
            min="0"
            max="100"
            value={sliderPos}
            onChange={(e) => setSliderPos(Number(e.target.value))}
            className="absolute inset-0 opacity-0 cursor-ew-resize z-40 w-full h-full"
            aria-label="Drag to compare before and after"
          />
        )}
      </div>

      {/* ── Real Video Player Cut ── */}
      {project.videoUrl && (
        <div className="p-8 sm:p-10 rounded-3xl bg-[#0f0f0f] border border-white/10 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-mono text-[#D5FF40] uppercase tracking-widest font-bold">
              <Film className="w-4 h-4 text-[#D5FF40]" />
              <span>LIVE MASTER REEL PLAYBACK</span>
            </div>
            <div className="flex items-center gap-3 text-xs font-mono">
              <button
                type="button"
                onClick={togglePlay}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-[#D5FF40] text-white"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current text-[#D5FF40]" /> : <Play className="w-3.5 h-3.5 fill-current text-[#D5FF40]" />}
                <span>{isPlaying ? 'PAUSE' : 'PLAY'}</span>
              </button>
              <button
                type="button"
                onClick={toggleMute}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-[#D5FF40] text-white"
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5 text-red-400" /> : <Volume2 className="w-3.5 h-3.5 text-[#D5FF40]" />}
                <span>{isMuted ? 'UNMUTE AUDIO' : 'AUDIO ACTIVE'}</span>
              </button>
            </div>
          </div>

          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-black border border-white/10">
            <video
              ref={videoRef}
              src={project.videoUrl}
              poster={project.coverImage}
              playsInline
              muted={isMuted}
              loop
              controls
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}

      {/* ── Timeline Breakdown & Post Pipeline Stats ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
        <div className="p-6 rounded-2xl bg-[#0f0f0f] border border-white/10 space-y-2">
          <span className="text-[#A4A4A4] uppercase tracking-wider block">PACING & RHYTHM</span>
          <span className="text-xl font-bold text-white block">
            {project.timelineBreakdown?.bpm || 124} BPM // {project.timelineBreakdown?.cutsCount || 48} CUTS
          </span>
          <span className="text-white/60 block">Kinetic speed-ramps and match cuts</span>
        </div>

        <div className="p-6 rounded-2xl bg-[#0f0f0f] border border-white/10 space-y-2">
          <span className="text-[#A4A4A4] uppercase tracking-wider block">COLOR GRADE LUT</span>
          <span className="text-sm font-bold text-[#D5FF40] block">
            {project.timelineBreakdown?.colorLut || 'Kodak 2383 DCI Print Emulation'}
          </span>
          <span className="text-white/60 block">ACEScc 32-bit floating point grading</span>
        </div>

        <div className="p-6 rounded-2xl bg-[#0f0f0f] border border-white/10 space-y-2">
          <span className="text-[#A4A4A4] uppercase tracking-wider block">FINISHING SOFTWARE</span>
          <span className="text-sm font-bold text-white block">
            {project.videoSpecs?.software?.join(' • ') || 'DaVinci Resolve Studio • Premiere Pro'}
          </span>
          <span className="text-white/60 block">ProRes 4444 XQ Master Delivery</span>
        </div>
      </div>
    </div>
  );
};

// ═════════════════════════════════════════════════════════════════════════════
// 3. GRAPHIC DESIGN THEATER: HIGH-RES LIGHTBOX WITH ZOOM & PAN + MOCKUPS
// ═════════════════════════════════════════════════════════════════════════════
interface GraphicDesignTheaterProps {
  project: Project;
}

const GraphicDesignTheater: React.FC<GraphicDesignTheaterProps> = ({ project }) => {
  const mockups = project.designDetails?.mockups || [
    {
      id: 'm1',
      label: 'Standalone Original Key Art',
      type: 'standalone',
      image: project.coverImage,
      description: 'Master high-resolution artwork vector composition.',
    },
  ];

  const [activeMockup, setActiveMockup] = useState(mockups[0]);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.5, 3));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.5, 1));
  const handleResetZoom = () => setZoomLevel(1);

  const handleCopyHex = (hex: string) => {
    navigator.clipboard.writeText(hex).then(() => {
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex(null), 2000);
    }).catch(() => {});
  };

  return (
    <div className="space-y-12">
      {/* Toast Alert */}
      <AnimatePresence>
        {copiedHex && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-full bg-[#D5FF40] text-black font-mono text-xs font-bold shadow-2xl flex items-center gap-2"
          >
            <Check className="w-4 h-4" />
            <span>COPIED {copiedHex} TO CLIPBOARD</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Mockup Context Switcher Tabs ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div className="text-xs font-mono uppercase tracking-widest text-[#D5FF40] font-bold flex items-center gap-2">
          <Palette className="w-4 h-4" />
          <span>CONTEXT MOCKUP SWITCHER:</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {mockups.map((m) => {
            const isActive = activeMockup.id === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setActiveMockup(m);
                  setZoomLevel(1);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all ${
                  isActive
                    ? 'bg-[#D5FF40] text-black font-bold shadow-md'
                    : 'bg-white/5 text-[#A4A4A4] hover:text-white border border-white/10'
                }`}
              >
                {m.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── High-Res Interactive Canvas with Zoom & Pan ── */}
      <div className="relative w-full h-[65vh] min-h-[480px] rounded-3xl overflow-hidden bg-[#0c0c0c] border border-white/15 shadow-[0_25px_60px_rgba(0,0,0,0.95)] flex items-center justify-center p-6">
        {/* Floating Zoom Controls HUD */}
        <div className="absolute top-6 right-6 z-30 flex items-center gap-2 bg-black/85 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-white/15 shadow-xl">
          <button
            type="button"
            onClick={handleZoomIn}
            className="p-1.5 rounded-lg hover:bg-white/10 text-white"
            title="Zoom In"
            aria-label="Zoom in"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleZoomOut}
            className="p-1.5 rounded-lg hover:bg-white/10 text-white"
            title="Zoom Out"
            aria-label="Zoom out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleResetZoom}
            className="p-1.5 rounded-lg hover:bg-white/10 text-white"
            title="Reset Zoom"
            aria-label="Reset zoom"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <span className="text-[11px] font-mono text-[#D5FF40] px-2">
            {Math.round(zoomLevel * 100)}%
          </span>
        </div>

        {/* Image Container with Dynamic Scale */}
        <div
          className="relative max-h-full max-w-full transition-transform duration-300 ease-out flex items-center justify-center"
          style={{ transform: `scale(${zoomLevel})` }}
        >
          <img
            src={activeMockup.image}
            alt={activeMockup.label}
            className="max-h-[55vh] max-w-full rounded-2xl object-contain shadow-2xl border border-white/10"
          />
        </div>

        {/* Bottom Mockup Context Info */}
        <div className="absolute bottom-6 inset-x-8 z-20 flex items-center justify-between pointer-events-none">
          <div className="px-4 py-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-xs font-mono text-white/80">
            {activeMockup.description}
          </div>
        </div>
      </div>

      {/* ── Design Details: Color Swatches & Typography Slate ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Color Palette Swatches (6 cols) */}
        {project.designDetails?.colorPalette && (
          <div className="lg:col-span-6 p-7 rounded-3xl bg-[#0f0f0f] border border-white/10 space-y-4">
            <div className="flex items-center justify-between text-xs font-mono text-[#A4A4A4]">
              <span className="text-[#D5FF40] font-bold uppercase tracking-wider flex items-center gap-2">
                <Palette className="w-4 h-4" /> COLOR PALETTE (CLICK TO COPY HEX)
              </span>
            </div>

            <div className="flex flex-wrap gap-3">
              {project.designDetails.colorPalette.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  onClick={() => handleCopyHex(hex)}
                  className="group flex items-center gap-2.5 px-3 py-2 rounded-xl bg-black/70 border border-white/10 hover:border-[#D5FF40] transition-colors"
                >
                  <span className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: hex }} />
                  <span className="text-xs font-mono text-white group-hover:text-[#D5FF40]">{hex}</span>
                  <Copy className="w-3 h-3 text-white/30 group-hover:text-[#D5FF40]" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Typography Slate (6 cols) */}
        {project.designDetails?.typography && (
          <div className="lg:col-span-6 p-7 rounded-3xl bg-[#0f0f0f] border border-white/10 space-y-4">
            <div className="text-xs font-mono text-[#D5FF40] font-bold uppercase tracking-wider flex items-center gap-2">
              <Type className="w-4 h-4" /> TYPOGRAPHY STACK
            </div>
            <div className="flex flex-wrap gap-2.5">
              {project.designDetails.typography.map((font) => (
                <span
                  key={font}
                  className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-white font-medium"
                >
                  {font}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TheaterModal;
