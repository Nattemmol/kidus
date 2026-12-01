import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Film, Sliders, Palette } from 'lucide-react';
import { publicAssets } from '../../data/assetLoader';

export interface CreativeIntroProps {
  /** Custom class name */
  className?: string;
  /** Section ID override (default: 'vision') */
  id?: string;
}

interface PrincipleItem {
  number: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ size?: number; className?: string; strokeWidth?: number }>;
  tags: string[];
}

export const CreativeIntro: React.FC<CreativeIntroProps> = ({
  className = '',
  id = 'vision',
}) => {
  const shouldReduceMotion = useReducedMotion();

  const principles: PrincipleItem[] = [
    {
      number: '01',
      title: 'Capture with intention.',
      subtitle:
        'Cinematography & Photography — Framing light, raw emotion, and authentic human presence across every composition.',
      icon: Film,
      tags: ['Cinematography', 'Direction', 'Lighting'],
    },
    {
      number: '02',
      title: 'Edit with emotion.',
      subtitle:
        'Video Editing & Color Grading — Sculpting rhythm, cinematic pacing, and lasting sensory resonance in post-production.',
      icon: Sliders,
      tags: ['Post-Production', 'Color Grading', 'Sound Design'],
    },
    {
      number: '03',
      title: 'Design with purpose.',
      subtitle:
        'Brand & Visual Identity — Crafting deliberate, unforgettable visual systems that speak with authority and clarity.',
      icon: Palette,
      tags: ['Visual Identity', 'Typography', 'Art Direction'],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 24,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: 'easeOut' as const,
      },
    },
  };

  return (
    <section
      id={id}
      aria-label="The Vision and Principles"
      className={`relative w-full bg-[#080808] text-[#F5F3EF] py-44 sm:py-60 lg:py-72 px-6 sm:px-10 md:px-16 lg:px-20 overflow-hidden border-t border-white/[0.06] ${className}`}
    >
      {/* ─── BACKGROUND AMBIENCE ───────────────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Soft radial glow on right side behind visual composition */}
        <div
          className="absolute top-1/3 right-10 w-[600px] h-[600px] rounded-full blur-[180px] pointer-events-none"
          style={{
            backgroundColor: '#D5FF40',
            opacity: 0.05,
          }}
        />

        {/* Ambient subtle vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(25,25,25,0.4)_0%,transparent_70%)]" />

        {/* Subtle grid accent line */}
        <div className="absolute top-0 right-1/4 w-[1px] h-full bg-white/[0.02] hidden lg:block" />
        <div className="absolute top-0 left-1/3 w-[1px] h-full bg-white/[0.02] hidden lg:block" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* ─── SPLIT LAYOUT WITH GENEROUS GAPS ─────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 lg:gap-32 items-center">
          
          {/* ─── LEFT COLUMN: EDITORIAL TYPOGRAPHY & PRINCIPLES ────────── */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Section Eyebrow Label */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-3 px-5 py-2 mb-10 rounded-full border border-white/10 bg-[#111111]/80 backdrop-blur-sm"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#D5FF40]" />
              <span className="text-xs font-mono font-medium tracking-[0.26em] text-[#D5FF40] uppercase">
                01 / THE VISION
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h2
              variants={itemVariants}
              className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-[#F5F3EF] leading-[1.12] sm:leading-[1.16] mb-10"
            >
              THREE DISCIPLINES.{' '}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#F5F3EF] via-[#F5F3EF] to-[#D5FF40] mt-2">
                ONE CREATIVE VISION.
              </span>
            </motion.h2>

            {/* Vision Narrative Description */}
            <motion.p
              variants={itemVariants}
              className="text-lg sm:text-xl lg:text-2xl text-[#A4A4A4] font-light leading-[1.85] mb-16 max-w-2xl"
            >
              I work at the intersection of motion, imagery, and design. Whether I&apos;m capturing a moment through a lens, shaping a story in the editing room, or building a visual identity from the ground up, my goal is the same: to create work that feels intentional, distinctive, and unforgettable.
            </motion.p>

            {/* Three Principles List */}
            <motion.div
              variants={itemVariants}
              className="w-full space-y-8 sm:space-y-10"
            >
              {principles.map((principle) => {
                const IconComponent = principle.icon;
                return (
                  <div
                    key={principle.number}
                    className="group relative p-8 sm:p-10 rounded-3xl bg-[#111111]/80 hover:bg-[#161616] border border-white/10 hover:border-[#D5FF40]/40 transition-all duration-300 shadow-xl"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
                      <div className="flex items-start gap-5">
                        {/* Number Indicator */}
                        <span className="font-mono text-base sm:text-lg font-bold text-[#D5FF40] pt-0.5 tracking-wider">
                          {principle.number}
                        </span>

                        {/* Title & Description */}
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F5F3EF] group-hover:text-white transition-colors duration-200">
                              {principle.title}
                            </h3>
                          </div>
                          <p className="text-base sm:text-lg text-[#A4A4A4] leading-[1.75] mt-2 font-light">
                            {principle.subtitle}
                          </p>

                          {/* Category Tags */}
                          <div className="flex flex-wrap items-center gap-3 mt-5">
                            {principle.tags.map((tag) => (
                              <span
                                key={tag}
                                className="text-[11px] uppercase font-mono tracking-wider px-3 py-1 rounded-full bg-white/[0.04] text-white/70 border border-white/[0.08]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Discipline Icon */}
                      <div className="hidden sm:flex items-center justify-center w-12 h-12 rounded-xl bg-white/[0.03] text-white/40 group-hover:text-[#D5FF40] group-hover:bg-[#D5FF40]/10 transition-colors duration-300 shrink-0">
                        <IconComponent size={20} strokeWidth={2} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </motion.div>

          {/* ─── RIGHT COLUMN: LAYERED CINEMATIC VISUAL COMPOSITION ────── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative w-full flex justify-center"
          >
            {/* Visual Composition Container - cleanly bounded */}
            <div className="relative w-full max-w-[500px] aspect-[4/5] rounded-[32px] overflow-hidden border border-white/10 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.9)] bg-[#111111] group">
              
              {/* Actual Director's Monitor Background Photo */}
              <div className="absolute inset-0 w-full h-full">
                <img
                  src={publicAssets.photos[0]}
                  alt="Director Framing Monitor"
                  className="w-full h-full object-cover object-center filter contrast-105 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-black/40 to-black/60" />
              </div>

              {/* Viewfinder HUD Overlays */}
              <div className="absolute inset-0 flex flex-col justify-between p-8 z-10 pointer-events-none">
                {/* Top Readout */}
                <div className="flex items-center justify-between font-mono text-xs text-white/80 tracking-wider">
                  <div className="flex items-center gap-2 bg-[#080808]/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    <span className="text-white font-semibold">RAW 4K</span>
                  </div>
                  <span className="px-3 py-1.5 rounded-full bg-[#080808]/80 backdrop-blur-md border border-white/10 text-white/80">
                    23.98 FPS
                  </span>
                  <span className="px-3 py-1.5 rounded-full bg-[#D5FF40]/10 border border-[#D5FF40]/30 text-[#D5FF40] font-bold">
                    REC ●
                  </span>
                </div>

                {/* Central Focus Framing Reticle */}
                <div className="my-auto flex flex-col items-center justify-center py-6">
                  <div className="relative w-40 h-40 border border-white/30 rounded-xl flex items-center justify-center">
                    {/* Viewfinder crosshairs */}
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-5 h-[2px] bg-[#D5FF40]" />
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-5 h-[2px] bg-[#D5FF40]" />
                    <div className="absolute top-1/2 -left-2 -translate-y-1/2 h-5 w-[2px] bg-[#D5FF40]" />
                    <div className="absolute top-1/2 -right-2 -translate-y-1/2 h-5 w-[2px] bg-[#D5FF40]" />
                    
                    {/* Center point */}
                    <div className="w-3 h-3 rounded-full bg-[#D5FF40] shadow-[0_0_15px_#D5FF40]" />
                    
                    {/* Corner marks */}
                    <span className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-white/60" />
                    <span className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-white/60" />
                    <span className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-white/60" />
                    <span className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-white/60" />
                  </div>

                  <div className="mt-4 font-mono text-[11px] text-white/80 tracking-[0.25em] uppercase bg-[#080808]/70 backdrop-blur-sm px-4 py-1 rounded-full border border-white/10">
                    OPTICAL AXIS // LOCKED
                  </div>
                </div>

                {/* Floating Integrated Timeline Chip */}
                <div className="mb-4 p-4 rounded-2xl bg-[#080808]/90 backdrop-blur-md border border-white/15">
                  <div className="flex items-center justify-between mb-2.5">
                    <div className="flex items-center gap-2">
                      <Sliders size={14} className="text-[#D5FF40]" />
                      <span className="text-[11px] font-mono tracking-widest uppercase text-white/90 font-semibold">
                        TIMELINE SYNC
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-[#D5FF40]">
                      85MM • f/1.4 • ISO 800
                    </span>
                  </div>
                  {/* Waveform Visualization */}
                  <div className="h-5 rounded-lg bg-black/60 overflow-hidden flex items-center gap-0.5 px-2.5">
                    {[40, 75, 55, 90, 60, 45, 80, 100, 70, 40, 65, 85, 95, 50, 60, 30, 70, 85, 40, 60, 75, 45, 90, 50].map(
                      (h, i) => (
                        <div
                          key={i}
                          className="flex-1 bg-[#D5FF40] rounded-full"
                          style={{ height: `${h}%` }}
                        />
                      )
                    )}
                  </div>
                </div>

                {/* Viewfinder HUD Bottom Data */}
                <div className="flex items-center justify-between font-mono text-xs text-white/80 border-t border-white/[0.12] pt-4">
                  <div>
                    <span className="text-white/40 text-[10px] block">SHUTTER</span>
                    <span className="text-white font-medium">1/48s</span>
                  </div>
                  <div>
                    <span className="text-white/40 text-[10px] block">APERTURE</span>
                    <span className="text-[#D5FF40] font-medium">f/1.4</span>
                  </div>
                  <div>
                    <span className="text-white/40 text-[10px] block">TIMECODE</span>
                    <span className="text-white font-medium">01:42:19:04</span>
                  </div>
                  <div className="text-right">
                    <span className="text-white/40 text-[10px] block">LOCATION</span>
                    <span className="text-white/80">ADDIS ABABA</span>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default CreativeIntro;
