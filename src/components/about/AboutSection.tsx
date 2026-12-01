import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  MapPin, 
  User, 
  Clock, 
  Camera, 
  Film, 
  Palette, 
  ArrowRight
} from 'lucide-react';
import { creator } from '../../data/projects';

// Creative process steps defined in specifications
const processSteps = [
  {
    step: '01',
    title: 'DISCOVER',
    description: 'Understand the idea, audience, and objective.',
    detail: 'Deep dive into brand identity, narrative themes, aesthetic tone, and visual direction before production starts.',
  },
  {
    step: '02',
    title: 'CREATE',
    description: 'Develop the concept and produce the visual work.',
    detail: 'From camera composition and lighting design to typography and pacing, capturing authentic moments with cinematic intent.',
  },
  {
    step: '03',
    title: 'REFINE',
    description: 'Polish every detail until the result feels right.',
    detail: 'Color grading, sound design, typographic balance, and frame-by-frame rhythm to deliver an unforgettable piece.',
  },
];

export const AboutSection: React.FC = () => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <section 
      id="about" 
      className="relative w-full bg-[#080808] text-[#F5F3EF] py-44 sm:py-60 lg:py-72 overflow-hidden border-t border-white/5 px-6 sm:px-10 md:px-16 lg:px-20"
    >
      {/* Subtle background ambient glow */}
      <div 
        className="absolute top-1/4 right-0 w-[650px] h-[650px] rounded-full bg-[#D5FF40]/[0.035] blur-[200px] pointer-events-none" 
        aria-hidden="true" 
      />
      <div 
        className="absolute bottom-10 left-0 w-[550px] h-[550px] rounded-full bg-cyan-500/[0.03] blur-[180px] pointer-events-none" 
        aria-hidden="true" 
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-20 sm:mb-28"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#D5FF40]" />
          <span className="text-xs sm:text-sm font-mono tracking-[0.26em] text-[#D5FF40] uppercase font-semibold">
            02 / THE PERSON BEHIND THE WORK
          </span>
        </motion.div>

        {/* Main Content Grid: Generous split layout on desktop, stacked on mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-start">
          
          {/* Left Column: Introductory Video & Creator Portrait (Desktop 6 cols for +20% video width) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative w-full space-y-8"
          >
            {/* Introductory Video Card */}
            {creator.introVideo && (
              <div className="w-full rounded-3xl bg-[#111111] border border-white/10 overflow-hidden shadow-[0_25px_70px_-20px_rgba(0,0,0,0.95)]">
                {/* Clean Non-Overlapping Header Above Video */}
                <div className="px-6 py-4 bg-[#141414] border-b border-white/10 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-widest text-[#D5FF40] font-semibold">
                    <span className="w-2 h-2 rounded-full bg-[#D5FF40] animate-pulse" />
                    <span>INTRODUCTORY VIDEO</span>
                  </div>
                  <span className="text-xs font-mono text-[#A4A4A4]">
                    {creator.location}
                  </span>
                </div>

                {/* Unobstructed Video Player (+20% dimensions) */}
                <div className="p-3 sm:p-4 bg-black">
                  <video
                    src={creator.introVideo}
                    poster={creator.portrait}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full min-h-[280px] sm:min-h-[340px] max-h-[460px] rounded-2xl bg-black object-contain"
                  />
                </div>
              </div>
            )}

            {/* Creator Portrait Card (Cleanly Framed, Zero Overlays) */}
            <div className="w-full bg-gradient-to-b from-[#181818] via-[#101010] to-[#080808] rounded-3xl overflow-hidden border border-white/10 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.95)]">
              <div className="relative w-full aspect-[4/5] p-4 sm:p-6 flex items-center justify-center">
                {/* Studio Backlight / Rim Glow behind Creator */}
                <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-[#D5FF40]/12 blur-3xl pointer-events-none" />

                {creator.portrait && !imageError && (
                  <img
                    src={creator.portrait}
                    alt={creator.name || 'Kidus - Visual Storyteller'}
                    onLoad={() => setImageLoaded(true)}
                    onError={() => setImageError(true)}
                    className={`relative z-10 w-full h-full object-contain transition-opacity duration-500 ${
                      imageLoaded ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                )}
              </div>

              {/* Clean Footer Bar Below Image (Never Overlaps Portrait) */}
              <div className="px-6 py-4 border-t border-white/10 bg-[#0d0d0d] flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#D5FF40]" />
                  <span className="text-sm font-mono font-bold text-[#F5F3EF] tracking-wider">
                    {creator.name}
                  </span>
                </div>
                <span className="text-xs font-mono uppercase tracking-widest text-[#D5FF40] font-semibold">
                  {creator.location}
                </span>
              </div>
            </div>

            {/* Quick disciplines ribbon below portrait */}
            <div className="grid grid-cols-3 gap-3.5">
              <div className="flex items-center gap-2.5 p-4 bg-[#111111] rounded-2xl border border-white/10 text-xs font-mono text-[#A4A4A4] shadow-md">
                <Camera className="w-4 h-4 text-[#D5FF40] shrink-0" />
                <span className="truncate">Photo</span>
              </div>
              <div className="flex items-center gap-2.5 p-4 bg-[#111111] rounded-2xl border border-white/10 text-xs font-mono text-[#A4A4A4] shadow-md">
                <Film className="w-4 h-4 text-[#D5FF40] shrink-0" />
                <span className="truncate">Video</span>
              </div>
              <div className="flex items-center gap-2.5 p-4 bg-[#111111] rounded-2xl border border-white/10 text-xs font-mono text-[#A4A4A4] shadow-md">
                <Palette className="w-4 h-4 text-[#D5FF40] shrink-0" />
                <span className="truncate">Graphics</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Text, Statement & Details (Desktop 6 cols) */}
          <div className="lg:col-span-6 flex flex-col space-y-16 sm:space-y-20">
            
            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight text-[#F5F3EF] uppercase leading-[1.12] sm:leading-[1.16]">
                THE EYE BEHIND <br />
                <span className="text-[#D5FF40] inline-block mt-1">THE IMAGE.</span>
              </h2>
            </motion.div>

            {/* About Narrative Text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="space-y-8 text-[#A4A4A4] text-lg sm:text-xl lg:text-2xl leading-[1.85] font-light"
            >
              <p>
                I&apos;m a multidisciplinary visual creative driven by the power of storytelling. 
                My work spans cinematography, video editing, and graphic design, allowing me 
                to approach every project from multiple creative perspectives.
              </p>
              <p>
                I believe powerful visuals do more than look beautiful. They communicate ideas, 
                create emotion, build identity, and connect people with stories worth remembering.
              </p>
              <p>
                From the first idea to the final frame, I care about the details, the atmosphere, 
                and the feeling that the finished work leaves behind.
              </p>
            </motion.div>

            {/* Personal Statement Callout */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative pl-10 py-8 my-4 border-l-2 border-[#D5FF40] bg-gradient-to-r from-[#D5FF40]/5 to-transparent rounded-r-3xl shadow-inner"
            >
              <blockquote className="font-editorial italic text-2xl sm:text-3xl lg:text-4xl text-[#D5FF40] leading-relaxed font-normal tracking-wide">
                &ldquo;Always curious. Always creating. Always looking for the next story worth telling.&rdquo;
              </blockquote>
            </motion.div>

            {/* Personal Details Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8"
            >
              {/* Full Name */}
              <div className="p-8 sm:p-9 rounded-3xl bg-[#111111] border border-white/10 hover:border-[#D5FF40]/40 transition-all shadow-xl flex flex-col justify-between">
                <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-[#A4A4A4] mb-4">
                  <User className="w-4 h-4 text-[#D5FF40]" />
                  <span>Full Name</span>
                </div>
                <div className="text-xl sm:text-2xl font-bold text-[#F5F3EF] tracking-tight">
                  {creator.name || '[CREATOR NAME]'}
                </div>
              </div>

              {/* Location */}
              <div className="p-8 sm:p-9 rounded-3xl bg-[#111111] border border-white/10 hover:border-[#D5FF40]/40 transition-all shadow-xl flex flex-col justify-between">
                <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-[#A4A4A4] mb-4">
                  <MapPin className="w-4 h-4 text-[#D5FF40]" />
                  <span>Location</span>
                </div>
                <div className="text-xl sm:text-2xl font-bold text-[#F5F3EF] tracking-tight">
                  {creator.location || 'ADDIS ABABA, ETHIOPIA'}
                </div>
              </div>

              {/* Role */}
              <div className="p-8 sm:p-9 rounded-3xl bg-[#111111] border border-white/10 hover:border-[#D5FF40]/40 transition-all shadow-xl sm:col-span-2 lg:col-span-1 flex flex-col justify-between">
                <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-[#A4A4A4] mb-4">
                  <Camera className="w-4 h-4 text-[#D5FF40]" />
                  <span>Role</span>
                </div>
                <div className="text-base sm:text-lg font-semibold text-[#F5F3EF] leading-relaxed">
                  {creator.role || 'Cinematographer / Video Editor / Graphic Designer'}
                </div>
              </div>

              {/* Availability */}
              <div className="p-8 sm:p-9 rounded-3xl bg-[#111111] border border-white/10 hover:border-[#D5FF40]/40 transition-all shadow-xl sm:col-span-2 lg:col-span-1 flex flex-col justify-between">
                <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-[#A4A4A4] mb-4">
                  <Clock className="w-4 h-4 text-[#D5FF40]" />
                  <span>Availability</span>
                </div>
                <div className="flex items-center gap-3 text-base sm:text-lg font-semibold text-[#F5F3EF]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#D5FF40] shadow-[0_0_10px_#D5FF40] animate-pulse shrink-0" />
                  <span>{creator.availability || 'Available for Select Projects'}</span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>

        {/* ─── CREATIVE PROCESS SECTION ──────────────────────── */}
        <div className="mt-44 sm:mt-60 pt-32 border-t border-white/10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-8 mb-20 sm:mb-28"
          >
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.24em] text-[#D5FF40] font-semibold">
                METHODOLOGY & EXECUTION
              </span>
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading tracking-tight text-[#F5F3EF] uppercase mt-3">
                HOW STORIES COME TO LIFE.
              </h3>
            </div>
            <p className="text-base sm:text-lg text-[#A4A4A4] max-w-md font-light leading-relaxed">
              A structured creative progression designed to turn abstract visions into cinematic reality.
            </p>
          </motion.div>

          {/* Process 3-Step Grid with Generous Spacing */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
            {processSteps.map((stepItem, index) => (
              <motion.div
                key={stepItem.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group relative p-10 sm:p-14 lg:p-16 bg-[#111111] rounded-[36px] border border-white/10 hover:border-[#D5FF40]/50 transition-all duration-300 flex flex-col justify-between shadow-2xl"
              >
                {/* Subtle top indicator bar */}
                <div className="absolute top-0 left-12 right-12 h-[2px] bg-white/10 group-hover:bg-[#D5FF40] transition-colors duration-300" />

                <div>
                  {/* Step Number with Accent Color */}
                  <div className="flex items-center justify-between mb-10">
                    <span className="text-5xl sm:text-6xl font-black font-mono text-[#D5FF40] tracking-tight">
                      {stepItem.step}.
                    </span>
                    <span className="text-xs font-mono uppercase tracking-widest text-[#A4A4A4] border border-white/10 px-4 py-1.5 rounded-full bg-[#161616]">
                      PHASE {index + 1}
                    </span>
                  </div>

                  {/* Title */}
                  <h4 className="text-2xl sm:text-3xl font-bold font-heading uppercase text-[#F5F3EF] mb-5 group-hover:text-[#D5FF40] transition-colors">
                    {stepItem.title}
                  </h4>

                  {/* Main spec description */}
                  <p className="text-[#F5F3EF] text-lg sm:text-xl font-medium leading-relaxed mb-5">
                    {stepItem.description}
                  </p>

                  {/* Detailed paragraph */}
                  <p className="text-base sm:text-lg text-[#A4A4A4] leading-[1.8] font-light">
                    {stepItem.detail}
                  </p>
                </div>

                <div className="mt-14 pt-6 border-t border-white/10 flex items-center justify-between text-xs sm:text-sm text-[#A4A4A4] group-hover:text-[#D5FF40] transition-colors">
                  <span className="font-mono text-xs uppercase tracking-wider font-semibold">Explore Workflow</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-2 transition-transform" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;
