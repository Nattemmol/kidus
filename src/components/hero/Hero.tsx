import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Sparkles, Disc3 } from 'lucide-react';
import { FilmGrain } from './FilmGrain';
import { ScrollIndicator } from './ScrollIndicator';
import HeroScene from '../3d/HeroScene';

export interface HeroProps {
  /** Optional custom class name */
  className?: string;
  /** Section ID override (default: 'hero') */
  id?: string;
}

export const Hero: React.FC<HeroProps> = ({
  className = '',
  id = 'hero',
}) => {

  const handleScrollTo = (targetId: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const cleanId = targetId.replace('#', '');
    const element = document.getElementById(cleanId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      window.history.pushState(null, '', `#${cleanId}`);
    }
  };

  return (
    <section
      id={id}
      aria-label="Hero Introduction"
      className={`relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-[#080808] text-[#F5F3EF] px-6 sm:px-10 md:px-16 lg:px-20 pt-44 sm:pt-56 lg:pt-64 pb-28 sm:pb-36 select-none ${className}`}
    >
      {/* ─── AMBIENT BACKGROUND GLOW & GRADIENTS ───────────────────────── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Subtle radial glow top-right for camera illumination */}
        <div
          className="absolute top-1/4 right-1/4 w-[450px] md:w-[750px] h-[450px] md:h-[750px] rounded-full blur-[160px]"
          style={{
            backgroundColor: '#D5FF40',
            opacity: 0.08,
          }}
        />

        {/* Deep background gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#161616] via-[#080808] to-[#080808]" />

        {/* Film grain overlay */}
        <FilmGrain opacity={0.035} />

        {/* Vignette edge mask */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(8,8,8,0.9)_100%)]" />

        {/* Technical Corner HUD Accents */}
        <div className="absolute top-28 left-8 sm:left-16 font-mono text-[11px] text-white/30 tracking-widest hidden md:flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#ef4444] animate-ping" />
          <span className="font-semibold text-white/60">LIVE FEED // 4K RAW</span>
        </div>
        <div className="absolute top-28 right-8 sm:right-16 font-mono text-[11px] text-white/30 tracking-widest hidden md:flex items-center gap-2.5">
          <span>09°01′N 38°45′E</span>
          <span className="text-[#D5FF40] font-bold">ADDIS ABABA</span>
        </div>
      </div>

      {/* ─── MAIN HERO DUAL-COLUMN LAYOUT ─────────────────────────────── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto my-auto py-10 sm:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
        
        {/* LEFT COLUMN: Editorial Typography & Actions (7 cols) */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          
          {/* Eyebrow Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-3 px-6 py-3 mb-10 sm:mb-12 rounded-full border border-white/20 bg-[#121212]/90 backdrop-blur-md shadow-xl"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D5FF40] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#D5FF40]" />
            </span>
            <span className="text-xs sm:text-sm font-mono font-semibold tracking-[0.26em] text-[#D5FF40] uppercase">
              VISUAL STORYTELLER / DIRECTOR OF PHOTOGRAPHY
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl sm:text-7xl md:text-8xl lg:text-[5.75rem] font-black uppercase tracking-tight sm:tracking-tighter leading-[1.08] sm:leading-[1.1] text-[#F5F3EF] mb-10 sm:mb-12 font-heading"
          >
            I DON&apos;T JUST <br />
            CREATE VISUALS. <br />
            <span className="text-[#D5FF40] relative inline-block drop-shadow-[0_0_40px_rgba(213,255,64,0.4)] mt-2">
              I CREATE FEELINGS.
            </span>
          </motion.h1>

          {/* Supporting Narrative - Extended and High Visibility */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="text-xl sm:text-2xl lg:text-[1.7rem] text-[#E0E0E0] font-light leading-[1.85] max-w-2xl mb-14 sm:mb-16"
          >
            From behind the cinema camera to rhythmic narrative editing and distinctive visual identity systems, I transform bold ideas into experiences that command emotion, capture attention, and leave a permanent visual legacy.
          </motion.p>

          {/* CTA Action Buttons - Extended Sizing */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6 w-full sm:w-auto"
          >
            {/* Primary CTA */}
            <a
              href="#disciplines"
              onClick={handleScrollTo('disciplines')}
              className="group relative inline-flex items-center justify-center gap-3.5 px-10 sm:px-12 py-5 sm:py-6 rounded-2xl bg-[#D5FF40] text-[#080808] font-bold text-sm sm:text-base tracking-[0.16em] uppercase transition-all duration-300 hover:bg-[#e4ff6e] hover:shadow-[0_0_50px_rgba(213,255,64,0.6)] hover:-translate-y-1 active:translate-y-0 cursor-pointer shadow-2xl"
            >
              <span>EXPLORE SELECTED WORK</span>
              <ArrowDown
                size={18}
                strokeWidth={2.5}
                className="transition-transform duration-300 group-hover:translate-y-1.5"
              />
            </a>

            {/* Secondary CTA */}
            <a
              href="#contact"
              onClick={handleScrollTo('contact')}
              className="group relative inline-flex items-center justify-center gap-3.5 px-10 sm:px-12 py-5 sm:py-6 rounded-2xl border border-white/20 bg-white/[0.04] text-[#F5F3EF] font-semibold text-sm sm:text-base tracking-[0.16em] uppercase backdrop-blur-md transition-all duration-300 hover:border-[#D5FF40] hover:text-[#D5FF40] hover:bg-[#D5FF40]/[0.08] hover:-translate-y-1 active:translate-y-0 cursor-pointer shadow-xl"
            >
              <span>LET&apos;S CREATE SOMETHING</span>
              <ArrowUpRight
                size={18}
                strokeWidth={2}
                className="transition-transform duration-300 group-hover:translate-x-1.5 group-hover:-translate-y-1.5"
              />
            </a>
          </motion.div>

          {/* Technical Production Specs Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-16 sm:mt-20 pt-10 border-t border-white/15 w-full flex flex-wrap items-center gap-y-4 gap-x-8 text-xs sm:text-sm font-mono text-[#D1D1D1]"
          >
            <span className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D5FF40] shadow-[0_0_8px_#D5FF40]" />
              <span className="text-white font-bold">4K DCI CINEMA</span>
            </span>
            <span className="text-white/30">•</span>
            <span className="text-white font-medium">ANAMORPHIC GLASS</span>
            <span className="text-white/30">•</span>
            <span className="text-white font-medium">COLOR SCIENCE (S-LOG3 / RAW)</span>
            <span className="text-white/30">•</span>
            <span className="text-[#D5FF40] font-bold">AVAILABLE WORLDWIDE</span>
          </motion.div>

        </div>

        {/* RIGHT COLUMN: Interactive 3D Cinema Rig Stage (5 cols) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="lg:col-span-5 w-full flex flex-col items-center justify-center"
        >
          {/* Director's Viewfinder Monitor Housing */}
          <div className="relative w-full aspect-square max-w-[500px] rounded-[32px] bg-gradient-to-b from-[#2a2a2a] via-[#1e1e1e] to-[#141414] border border-white/20 p-5 sm:p-6 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.95)] group">
            
            {/* Viewfinder Corner Framing Brackets */}
            <div className="absolute top-8 left-8 w-6 h-6 border-t-2 border-l-2 border-[#D5FF40]" />
            <div className="absolute top-8 right-8 w-6 h-6 border-t-2 border-r-2 border-[#D5FF40]" />
            <div className="absolute bottom-8 left-8 w-6 h-6 border-b-2 border-l-2 border-[#D5FF40]" />
            <div className="absolute bottom-8 right-8 w-6 h-6 border-b-2 border-r-2 border-[#D5FF40]" />

            {/* Top Viewfinder Slate Header */}
            <div className="absolute top-6 inset-x-10 z-20 flex items-center justify-between text-xs font-mono text-white/80 pointer-events-none">
              <div className="flex items-center gap-2 bg-[#080808]/85 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10">
                <span className="w-2 h-2 rounded-full bg-[#ef4444] animate-pulse" />
                <span className="font-bold text-white tracking-wider">REC [●] 24FPS</span>
              </div>
              <div className="bg-[#080808]/85 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 text-[#D5FF40] font-bold">
                ARRI 35 // 32MM T1.3
              </div>
            </div>

            {/* 3D Canvas Rig Container */}
            <div className="relative w-full h-full rounded-2xl overflow-hidden bg-[radial-gradient(circle_at_50%_40%,#ffffff_0%,#e5e7eb_55%,#cfd4dc_100%)] shadow-inner">
              {/* Soft studio back illumination flare */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.65)_0%,transparent_70%)] pointer-events-none" />
              <Suspense
                fallback={
                  <div className="w-full h-full flex flex-col items-center justify-center text-[#A4A4A4] gap-3">
                    <Disc3 className="w-8 h-8 text-[#D5FF40] animate-spin" />
                    <span className="text-xs font-mono tracking-widest uppercase">Initializing 3D Rig...</span>
                  </div>
                }
              >
                <HeroScene interactive={true} />
              </Suspense>
            </div>

            {/* Bottom Interactive HUD Readout */}
            <div className="absolute bottom-6 inset-x-10 z-20 flex items-center justify-between pointer-events-none">
              <div className="flex items-center gap-2 text-[11px] font-mono tracking-widest text-[#A4A4A4] bg-[#080808]/90 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
                <Sparkles className="w-3.5 h-3.5 text-[#D5FF40]" />
                <span className="text-white/90 font-medium">DRAG TO ROTATE 360°</span>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 bg-[#080808]/90 backdrop-blur-md px-3 py-2 rounded-full border border-white/10">
                <span className="w-1.5 h-2 bg-[#D5FF40] rounded-sm" />
                <span className="w-1.5 h-3 bg-[#D5FF40] rounded-sm" />
                <span className="w-1.5 h-4 bg-[#D5FF40] rounded-sm" />
                <span className="w-1.5 h-2.5 bg-white/20 rounded-sm" />
                <span className="text-[10px] font-mono text-white/70 ml-1">CH1</span>
              </div>
            </div>

          </div>

          {/* Subtitle tag below 3D card */}
          <div className="flex items-center gap-2.5 mt-6 text-xs sm:text-sm font-mono text-[#D1D1D1] text-center">
            <span className="w-2 h-2 rounded-full bg-[#D5FF40] shadow-[0_0_8px_#D5FF40]" />
            <span className="font-medium text-white/90">Interactive Production Rig • ARRI Alexa 35 & Cinema Primes</span>
          </div>
        </motion.div>

      </div>

      {/* ─── BOTTOM FOOTER BAR WITH SCROLL INDICATOR ──────────────────── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center gap-6 pt-16 sm:pt-24 pb-6">
        <div className="text-xs sm:text-sm font-mono uppercase tracking-[0.26em] text-[#D1D1D1] flex items-center gap-3">
          <span className="font-semibold text-white">ADDIS ABABA, ETHIOPIA</span>
          <span className="text-[#D5FF40]">•</span>
          <span className="text-[#D5FF40] font-bold">AVAILABLE FOR SELECT PROJECTS</span>
        </div>

        <ScrollIndicator targetId="vision" label="SCROLL TO DISCOVER" />
      </div>
    </section>
  );
};

export default Hero;
