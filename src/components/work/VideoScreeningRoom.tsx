import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  Film,
  Sparkles,
  Layers,
  Sliders,
  Smartphone,
  Monitor,
  SplitSquareVertical,
  Activity,
  Music,
} from 'lucide-react';
import type { Project } from '../../types';
import { Link } from 'react-router-dom';

interface VideoScreeningRoomProps {
  projects: Project[];
  onOpenTheater?: (project: Project) => void;
}

export function VideoScreeningRoom({ projects, onOpenTheater }: VideoScreeningRoomProps) {
  // Filter video projects
  const videoProjects = projects.filter((p) => p.category === 'video-editing');

  // Separate horizontal cuts and vertical 9:16 reels
  const horizontalVideos = videoProjects.filter((p) => !p.slug.includes('vertical'));
  const verticalVideos = videoProjects.filter(
    (p) => p.slug.includes('vertical') || p.videoSpecs?.format?.includes('9:16')
  );

  // Selected horizontal showcase project
  const [activeProject, setActiveProject] = useState<Project>(
    horizontalVideos[0] || videoProjects[0]
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isHoveringPlayer, setIsHoveringPlayer] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const verticalVideoRef = useRef<HTMLVideoElement>(null);
  const [isVerticalPlaying, setIsVerticalPlaying] = useState(false);
  const [isVerticalMuted, setIsVerticalMuted] = useState(true);

  // ── ON-PAGE BEFORE/AFTER COLOR GRADE SPLIT-SCREEN STATE ──
  const projectsWithSplit = videoProjects.filter((p) => Boolean(p.splitScreen));
  const [activeSplitProject, setActiveSplitProject] = useState<Project>(
    projectsWithSplit[0] || videoProjects[0]
  );
  const [splitSliderPos, setSplitSliderPos] = useState(50);
  const [isDraggingSplit, setIsDraggingSplit] = useState(false);
  const splitContainerRef = useRef<HTMLDivElement>(null);

  // Timecode formatter: 00:01:24:12
  const formatTimecode = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    const frames = Math.floor((seconds % 1) * 24);
    return `${mins.toString().padStart(2, '0')}:${secs
      .toString()
      .padStart(2, '0')}:${frames.toString().padStart(2, '0')}`;
  };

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

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const targetTime = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = targetTime;
      setCurrentTime(targetTime);
    }
  };

  const handleSelectVideo = (proj: Project) => {
    setActiveProject(proj);
    setIsPlaying(false);
    setCurrentTime(0);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.pause();
    }
  };

  // Vertical reel controls
  const toggleVerticalPlay = () => {
    if (!verticalVideoRef.current) return;
    if (isVerticalPlaying) {
      verticalVideoRef.current.pause();
      setIsVerticalPlaying(false);
    } else {
      verticalVideoRef.current.play().then(() => setIsVerticalPlaying(true)).catch(() => {});
    }
  };

  const toggleVerticalMute = () => {
    if (!verticalVideoRef.current) return;
    verticalVideoRef.current.muted = !isVerticalMuted;
    setIsVerticalMuted(!isVerticalMuted);
  };

  // Split-screen drag calculation
  const handleSplitMove = useCallback((clientX: number) => {
    if (!splitContainerRef.current) return;
    const rect = splitContainerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSplitSliderPos(pct);
  }, []);

  const handleMouseDownSplit = () => {
    setIsDraggingSplit(true);
  };

  const handleMouseUpSplit = () => {
    setIsDraggingSplit(false);
  };

  const handleMouseMoveContainer = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDraggingSplit) return;
    handleSplitMove(e.clientX);
  };

  const handleTouchMoveContainer = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches[0]) {
      handleSplitMove(e.touches[0].clientX);
    }
  };

  const currentSplit = activeSplitProject.splitScreen;

  return (
    <div className="space-y-36 sm:space-y-48">
      
      {/* ── 1. CINEMA SCREENING ROOM / MASTER PLAYER ── */}
      <div className="relative rounded-[36px] bg-[#0c0c0c] border border-white/10 p-8 sm:p-14 lg:p-20 overflow-hidden shadow-2xl">
        {/* Glow ambient background */}
        <div
          className="absolute -top-40 right-0 w-[600px] h-[600px] rounded-full bg-[#D5FF40]/[0.05] blur-[180px] pointer-events-none"
          aria-hidden="true"
        />

        {/* Screening Room Header & HUD */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-10 border-b border-white/10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
              <span className="text-xs font-mono tracking-[0.26em] text-[#D5FF40] uppercase font-bold">
                DISCIPLINE 02 // VIDEO EDITING & POST-PRODUCTION
              </span>
            </div>
            <h3 className="text-2xl sm:text-4xl lg:text-5xl font-black font-heading uppercase text-[#F5F3EF]">
              {activeProject.title}
            </h3>
            <p className="text-[#A4A4A4] text-base sm:text-lg mt-3 max-w-3xl font-light leading-relaxed">
              {activeProject.description}
            </p>
          </div>

          {/* Technical Specs HUD Badges */}
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
            <span className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-[#F5F3EF] flex items-center gap-2">
              <Monitor className="w-4 h-4 text-[#D5FF40]" />
              {activeProject.videoSpecs?.format || '16:9 DCI 4K'}
            </span>
            <span className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-[#F5F3EF] flex items-center gap-2">
              <Film className="w-4 h-4 text-[#D5FF40]" />
              {activeProject.videoSpecs?.fps || '24 FPS'}
            </span>
            <span className="px-4 py-2 rounded-xl bg-[#D5FF40]/10 border border-[#D5FF40]/30 text-[#D5FF40] font-bold">
              COLOR GRADED
            </span>
          </div>
        </div>

        {/* Master Cinema Video Screen (16:9 Cinema Letterbox) */}
        <div
          onMouseEnter={() => setIsHoveringPlayer(true)}
          onMouseLeave={() => setIsHoveringPlayer(false)}
          className="relative mt-12 rounded-3xl overflow-hidden bg-black border border-white/15 aspect-[16/9] max-h-[660px] w-full flex items-center justify-center group shadow-[0_25px_60px_rgba(0,0,0,0.9)]"
        >
          {/* Cinema Letterbox Aspect Bars */}
          <div className="absolute top-0 inset-x-0 h-4 bg-black/80 z-20 pointer-events-none" />
          <div className="absolute bottom-0 inset-x-0 h-4 bg-black/80 z-20 pointer-events-none" />

          {/* Actual Video Element */}
          <video
            ref={videoRef}
            src={activeProject.videoUrl}
            poster={activeProject.coverImage}
            playsInline
            muted={isMuted}
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleLoadedMetadata}
            onEnded={() => setIsPlaying(false)}
            onClick={togglePlay}
            className="w-full h-full object-cover cursor-pointer"
          />

          {/* Center Play Button Overlay */}
          <AnimatePresence>
            {!isPlaying && (
              <motion.button
                type="button"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={togglePlay}
                className="absolute z-30 w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#D5FF40] text-[#080808] flex items-center justify-center shadow-[0_0_50px_rgba(213,255,64,0.6)] hover:scale-110 transition-transform cursor-pointer"
                aria-label="Play Video"
              >
                <Play className="w-8 h-8 sm:w-10 sm:h-10 fill-current translate-x-1" />
              </motion.button>
            )}
          </AnimatePresence>

          {/* Custom Film Screening HUD Overlay */}
          <div
            className={`absolute inset-x-0 bottom-4 px-8 py-5 bg-gradient-to-t from-black/95 via-black/60 to-transparent z-30 flex flex-col gap-4 transition-opacity duration-300 ${
              isHoveringPlayer || !isPlaying ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            {/* Scrubber Progress Bar */}
            <div className="flex items-center gap-4">
              <input
                type="range"
                min="0"
                max={duration || 100}
                step="0.1"
                value={currentTime}
                onChange={handleSeek}
                className="w-full h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#D5FF40] hover:h-2 transition-all"
                aria-label="Video scrubber"
              />
            </div>

            {/* Video Controls Bar */}
            <div className="flex items-center justify-between text-xs sm:text-sm font-mono text-[#F5F3EF]">
              <div className="flex items-center gap-5">
                <button
                  type="button"
                  onClick={togglePlay}
                  className="p-2.5 rounded-xl bg-white/10 hover:bg-[#D5FF40] hover:text-[#080808] transition-colors"
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                >
                  {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                </button>

                <button
                  type="button"
                  onClick={toggleMute}
                  className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
                  aria-label={isMuted ? 'Unmute' : 'Mute'}
                >
                  {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-[#D5FF40]" />}
                </button>

                {/* Running Timecode */}
                <div className="flex items-center gap-2 tracking-wider font-mono text-xs sm:text-sm bg-black/60 px-3.5 py-1.5 rounded-xl border border-white/10">
                  <span className="text-[#D5FF40]">{formatTimecode(currentTime)}</span>
                  <span className="text-white/40">/</span>
                  <span className="text-[#A4A4A4]">{formatTimecode(duration)}</span>
                </div>
              </div>

              {/* View Full Project Link & Theater Button */}
              <div className="flex items-center gap-3">
                {onOpenTheater && (
                  <button
                    type="button"
                    onClick={() => onOpenTheater(activeProject)}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-mono text-xs uppercase transition-colors"
                  >
                    <span>THEATER</span>
                  </button>
                )}
                <Link
                  to={`/work/${activeProject.category}/${activeProject.slug}`}
                  className="flex items-center gap-2 px-5 py-2 rounded-xl bg-[#D5FF40] text-[#080808] font-bold text-xs uppercase hover:bg-white transition-colors shadow-md"
                >
                  <span>FULL DETAILS PAGE</span>
                  <Maximize2 className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Clip Selector Strip */}
        <div className="mt-12 pt-10 border-t border-white/10">
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#A4A4A4] mb-6 flex items-center justify-between">
            <span>SELECT TIMELINE CUT TO SCREEN:</span>
            <span className="text-[#D5FF40]">{horizontalVideos.length} PRODUCTION CUTS AVAILABLE</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {horizontalVideos.map((video) => {
              const isSelected = activeProject.id === video.id;
              return (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => handleSelectVideo(video)}
                  className={`text-left p-4 rounded-2xl border transition-all flex items-center gap-4 ${
                    isSelected
                      ? 'bg-[#181818] border-[#D5FF40] shadow-[0_0_25px_rgba(213,255,64,0.18)]'
                      : 'bg-[#111111] border-white/10 hover:border-white/20 hover:bg-[#141414]'
                  }`}
                >
                  <div className="relative w-18 h-14 rounded-xl overflow-hidden bg-black shrink-0">
                    <img
                      src={video.coverImage}
                      alt={video.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <Play className="w-4 h-4 text-white fill-current" />
                    </div>
                  </div>
                  <div className="min-w-0">
                    <h5 className={`text-xs font-bold truncate ${isSelected ? 'text-[#D5FF40]' : 'text-[#F5F3EF]'}`}>
                      {video.title}
                    </h5>
                    <p className="text-[11px] text-[#A4A4A4] font-mono mt-1 truncate">
                      {video.client || 'Narrative Cut'} • {video.videoSpecs?.duration || 'Master'}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Post-Production Software & Pipeline Credits */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-6 text-xs font-mono text-[#A4A4A4]">
          <div className="flex items-center gap-2.5">
            <Sliders className="w-4 h-4 text-[#D5FF40]" />
            <span>POST PIPELINE:</span>
            <span className="text-[#F5F3EF]">DaVinci Resolve Studio (Color & Finishing) • Premiere Pro • Logic Pro (Audio)</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-4 h-4 text-[#D5FF40]" />
            <span>SPEED & PACING:</span>
            <span className="text-[#F5F3EF]">Custom Sound Scapes & Kinetic Velocity Ramps</span>
          </div>
        </div>
      </div>

      {/* ── 2. INTERACTIVE DRAGGABLE BEFORE / AFTER COLOR GRADE SUITE ── */}
      {currentSplit && (
        <div className="rounded-[36px] bg-[#0c0c0c] border border-white/10 p-8 sm:p-14 lg:p-20 shadow-2xl">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-10 border-b border-white/10">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <SplitSquareVertical className="w-5 h-5 text-[#D5FF40]" />
                <span className="text-xs font-mono tracking-[0.26em] text-[#D5FF40] uppercase font-bold">
                  POST-PRODUCTION COLOR SUITE // INTERACTIVE SPLIT-SCREEN
                </span>
              </div>
              <h3 className="text-2xl sm:text-4xl lg:text-5xl font-black font-heading uppercase text-[#F5F3EF]">
                RAW FOOTAGE VS. GRADED MASTER
              </h3>
              <p className="text-[#A4A4A4] text-base sm:text-lg mt-3 max-w-3xl font-light leading-relaxed">
                Drag the divider handle horizontally to compare flat uncorrected S-Log3 sensor data against the final film-emulated master grade.
              </p>
            </div>

            {/* Split Screen Preset Selector */}
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              {projectsWithSplit.map((p) => {
                const isSelected = activeSplitProject.id === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActiveSplitProject(p)}
                    className={`px-4 py-2 rounded-xl transition-all ${
                      isSelected
                        ? 'bg-[#D5FF40] text-[#080808] font-bold shadow-md'
                        : 'bg-white/5 text-[#A4A4A4] hover:text-[#F5F3EF] border border-white/10'
                    }`}
                  >
                    {p.title.split('—')[0].split('&')[0].trim()}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Draggable Split-Screen Comparison Canvas */}
          <div className="mt-12">
            <div
              ref={splitContainerRef}
              onMouseDown={handleMouseDownSplit}
              onMouseUp={handleMouseUpSplit}
              onMouseLeave={handleMouseUpSplit}
              onMouseMove={handleMouseMoveContainer}
              onTouchMove={handleTouchMoveContainer}
              className="relative aspect-[16/9] max-h-[640px] w-full rounded-3xl overflow-hidden bg-black border border-white/15 select-none cursor-ew-resize shadow-[0_25px_60px_rgba(0,0,0,0.95)]"
            >
              {/* Graded Image (Right/Background) */}
              <img
                src={currentSplit.gradedImageOrVideo}
                alt={currentSplit.gradedLabel}
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />

              {/* Raw Image (Left/Clipped) */}
              <div
                style={{ clipPath: `inset(0 ${100 - splitSliderPos}% 0 0)` }}
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                <img
                  src={currentSplit.rawImageOrVideo}
                  alt={currentSplit.rawLabel}
                  className="w-full h-full object-cover pointer-events-none filter contrast-90 brightness-95"
                />
              </div>

              {/* Floating Status Badges */}
              <div className="absolute top-6 left-6 z-20 pointer-events-none">
                <span className="px-4 py-2 rounded-xl bg-black/85 backdrop-blur-md border border-white/20 text-xs font-mono font-bold text-white/90">
                  {currentSplit.rawLabel || 'RAW S-LOG3 FLAT FOOTAGE'}
                </span>
              </div>
              <div className="absolute top-6 right-6 z-20 pointer-events-none">
                <span className="px-4 py-2 rounded-xl bg-[#D5FF40] text-[#080808] text-xs font-mono font-bold shadow-lg">
                  {currentSplit.gradedLabel || 'FINAL FILM GRADED MASTER'}
                </span>
              </div>

              {/* Draggable Divider Handle Line */}
              <div
                style={{ left: `${splitSliderPos}%` }}
                className="absolute inset-y-0 w-1 bg-[#D5FF40] z-30 pointer-events-none shadow-[0_0_20px_#D5FF40]"
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-[#D5FF40] text-[#080808] flex items-center justify-center shadow-2xl font-mono text-[10px] font-bold">
                  {Math.round(splitSliderPos)}%
                </div>
              </div>

              {/* Bottom Instructions Prompt */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
                <span className="px-4 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/10 text-[11px] font-mono text-[#A4A4A4]">
                  ⟵ DRAG SLIDER TO REVEAL TRANSFORMATION ⟶
                </span>
              </div>
            </div>

            {/* Split-screen Details and Workflow notes */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs font-mono">
              <div className="p-6 rounded-2xl bg-[#121212] border border-white/10">
                <span className="text-[#A4A4A4] block text-[11px] uppercase mb-1">COLOR WORKFLOW:</span>
                <span className="text-[#F5F3EF] font-bold text-sm block">ACEScc S-Log3 → Kodak 2383</span>
                <p className="text-[#A4A4A4] font-light mt-2 text-xs leading-relaxed">
                  Transforms flat dynamic range sensor data into punchy blacks, highlight roll-off, and balanced skin tones.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#121212] border border-white/10">
                <span className="text-[#A4A4A4] block text-[11px] uppercase mb-1">RHYTHM & PACING:</span>
                <span className="text-[#D5FF40] font-bold text-sm block">
                  {activeSplitProject.timelineBreakdown?.bpm || 124} BPM Sync
                </span>
                <p className="text-[#A4A4A4] font-light mt-2 text-xs leading-relaxed">
                  Cuts aligned to sub-bass transient beats with dynamic velocity ramps and match-cut transitions.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#121212] border border-white/10">
                <span className="text-[#A4A4A4] block text-[11px] uppercase mb-1">AUDIO STEM LAYERS:</span>
                <span className="text-[#F5F3EF] font-bold text-sm block">4 Stems Conformed</span>
                <p className="text-[#A4A4A4] font-light mt-2 text-xs leading-relaxed">
                  Dialogue master, cinematic orchestral score, tactile foley textures, and sub-bass impact drops.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── 3. VERTICAL 9:16 SOCIAL & BRAND MOTION VAULT ── */}
      {verticalVideos.length > 0 && (
        <div className="rounded-[36px] bg-[#0c0c0c] border border-white/10 p-8 sm:p-14 lg:p-20 shadow-2xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-16">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <Smartphone className="w-5 h-5 text-[#D5FF40]" />
                <span className="text-xs font-mono tracking-[0.26em] text-[#D5FF40] uppercase font-bold">
                  SHORT-FORM MOTION // 9:16 MOBILE RETENTION
                </span>
              </div>
              <h3 className="text-2xl sm:text-4xl lg:text-5xl font-black font-heading uppercase text-[#F5F3EF]">
                SCROLL-STOPPING VERTICAL REELS
              </h3>
              <p className="text-[#A4A4A4] text-base sm:text-lg mt-3 max-w-3xl font-light leading-relaxed">
                Engineered for maximum viewer retention, micro-second sync beats, velocity speed ramps, and high-conversion social presence.
              </p>
            </div>
            <div className="px-5 py-2.5 rounded-2xl bg-white/5 border border-white/10 text-xs font-mono text-[#A4A4A4] self-start lg:self-auto">
              <span className="text-[#D5FF40] font-bold">60 FPS</span> • OPTIMIZED FOR TIKTOK & REELS
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Phone Bezel Frame with Vertical Video Playback */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-[290px] sm:w-[330px] aspect-[9/18] rounded-[52px] bg-[#161616] p-4 border-4 border-[#222222] shadow-[0_30px_70px_-15px_rgba(0,0,0,0.95)] overflow-hidden">
                {/* Phone Speaker Notch */}
                <div className="absolute top-5 left-1/2 -translate-x-1/2 w-24 h-4 bg-black rounded-full z-40 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-[#111111] ml-auto mr-3 border border-white/10" />
                </div>

                {/* Inner Screen */}
                <div className="relative w-full h-full rounded-[42px] overflow-hidden bg-black flex items-center justify-center">
                  <video
                    ref={verticalVideoRef}
                    src={verticalVideos[0].videoUrl}
                    poster={verticalVideos[0].coverImage}
                    playsInline
                    loop
                    muted={isVerticalMuted}
                    onClick={toggleVerticalPlay}
                    className="w-full h-full object-cover cursor-pointer"
                  />

                  {/* Play / Pause Overlay Button */}
                  {!isVerticalPlaying && (
                    <button
                      type="button"
                      onClick={toggleVerticalPlay}
                      className="absolute z-30 w-16 h-16 rounded-full bg-[#D5FF40] text-[#080808] flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                      aria-label="Play Reel"
                    >
                      <Play className="w-7 h-7 fill-current translate-x-0.5" />
                    </button>
                  )}

                  {/* Audio Toggle in bottom corner */}
                  <button
                    type="button"
                    onClick={toggleVerticalMute}
                    className="absolute bottom-6 right-6 z-30 p-3 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-[#F5F3EF] hover:bg-[#D5FF40] hover:text-[#080808] transition-colors"
                    aria-label="Toggle audio"
                  >
                    {isVerticalMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#D5FF40]" />}
                  </button>

                  {/* Bottom Reel Caption Info */}
                  <div className="absolute bottom-6 left-6 right-16 z-20 pointer-events-none">
                    <span className="text-[10px] font-mono font-bold uppercase text-[#D5FF40] bg-black/60 px-2.5 py-1 rounded-full">
                      @mark_creatives
                    </span>
                    <p className="text-xs text-white font-medium mt-1.5 drop-shadow-md line-clamp-2">
                      {verticalVideos[0].title}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Vertical Motion Breakdown Specs */}
            <div className="lg:col-span-7 space-y-8">
              <div className="p-8 sm:p-10 rounded-3xl bg-[#111111] border border-white/10 space-y-6">
                <h4 className="text-xl font-bold uppercase font-heading text-[#F5F3EF] flex items-center gap-3">
                  <Layers className="w-5 h-5 text-[#D5FF40]" />
                  SHORT-FORM RETENTION METHODOLOGY
                </h4>
                <p className="text-[#A4A4A4] text-base leading-[1.8] font-light">
                  Vertical video requires an entirely distinct psychology than standard widescreen cinema. Every cut is locked onto keyframe motion vectors, using match cuts, rhythm-synchronized beat drops, and bold visual pacing that stops viewers in their tracks within the first 1.2 seconds.
                </p>

                <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/10 text-xs font-mono">
                  <div>
                    <span className="text-[#A4A4A4] block mb-1">FRAME RATE:</span>
                    <span className="text-[#F5F3EF] font-bold text-sm">60 FPS Smooth Flow</span>
                  </div>
                  <div>
                    <span className="text-[#A4A4A4] block mb-1">ASPECT RATIO:</span>
                    <span className="text-[#F5F3EF] font-bold text-sm">9:16 (1080 × 1920)</span>
                  </div>
                  <div>
                    <span className="text-[#A4A4A4] block mb-1">COLOR GRADING:</span>
                    <span className="text-[#F5F3EF] font-bold text-sm">Punchy High-Chroma OLED</span>
                  </div>
                  <div>
                    <span className="text-[#A4A4A4] block mb-1">AUDIO SYNC:</span>
                    <span className="text-[#F5F3EF] font-bold text-sm">Percussive Sound FX</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to={`/work/${verticalVideos[0].category}/${verticalVideos[0].slug}`}
                  className="px-8 py-4.5 rounded-2xl bg-[#D5FF40] text-[#080808] font-bold text-xs uppercase tracking-wider hover:bg-white transition-colors shadow-lg"
                >
                  FULL REEL DETAILS PAGE →
                </Link>
                {onOpenTheater && (
                  <button
                    type="button"
                    onClick={() => onOpenTheater(verticalVideos[0])}
                    className="px-6 py-4.5 rounded-2xl bg-white/5 border border-white/10 text-white font-mono text-xs uppercase tracking-wider hover:bg-white/10 transition-colors"
                  >
                    QUICK THEATER
                  </button>
                )}
                <a
                  href="https://tiktok.com/@mark_creatives?_r=1&_t=ZS-9AgEBYBEPrR"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4.5 rounded-2xl bg-white/5 border border-white/10 text-[#F5F3EF] font-mono text-xs uppercase tracking-wider hover:bg-white/10 transition-colors"
                >
                  VIEW ON TIKTOK →
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── 4. TIMELINE PACING & AUDIO STEM METRICS ── */}
      <div className="p-10 sm:p-12 rounded-[32px] bg-[#0e0e0e] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-8 text-xs font-mono">
        <div className="flex items-center gap-4">
          <Activity className="w-5 h-5 text-[#D5FF40] shrink-0" />
          <span className="text-[#A4A4A4] text-sm leading-relaxed">
            EDITING STANDARDS: <strong className="text-[#F5F3EF]">Frame-Accurate Cutting • Audio Beat Matching • Custom Sub-Bass Transitions • Film Grain Emulation</strong>
          </span>
        </div>
        <div className="flex items-center gap-3 text-[#D5FF40] shrink-0 font-bold">
          <Music className="w-4 h-4" />
          <span>PRO DCI & SOCIAL BROADCAST MASTERS</span>
        </div>
      </div>

    </div>
  );
}

export default VideoScreeningRoom;
