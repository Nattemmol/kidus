import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Palette,
  Type,
  Check,
  Maximize2,
  Sparkles,
  Layers,
} from 'lucide-react';
import type { Project } from '../../types';
import { Link } from 'react-router-dom';

interface DesignExhibitionProps {
  projects: Project[];
  onOpenLightbox: (src: string, title: string) => void;
  onOpenTheater?: (project: Project) => void;
}

export function DesignExhibition({
  projects,
  onOpenLightbox,
  onOpenTheater,
}: DesignExhibitionProps) {
  const graphicProjects = projects.filter((p) => p.category === 'graphic-design');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  // Selected mockups for projects (keyed by project ID)
  const [selectedMockupIndices, setSelectedMockupIndices] = useState<Record<string, number>>({});

  const handleCopyHex = (hex: string) => {
    navigator.clipboard
      .writeText(hex)
      .then(() => {
        setCopiedHex(hex);
        setTimeout(() => setCopiedHex(null), 2000);
      })
      .catch(() => {});
  };

  const handleSelectMockup = (projectId: string, index: number) => {
    setSelectedMockupIndices((prev) => ({
      ...prev,
      [projectId]: index,
    }));
  };

  return (
    <div className="space-y-24 sm:space-y-36">
      
      {/* ── 1. EXHIBITION INTRO BANNER ── */}
      <div className="p-8 sm:p-14 lg:p-20 rounded-[36px] bg-[#0c0c0c] border border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-10 shadow-2xl">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <Palette className="w-5 h-5 text-[#D5FF40]" />
            <span className="text-xs font-mono tracking-[0.26em] text-[#D5FF40] uppercase font-bold">
              DISCIPLINE 03 // GRAPHIC DESIGN & VISUAL IDENTITY
            </span>
          </div>
          <h3 className="text-2xl sm:text-4xl lg:text-5xl font-black font-heading uppercase text-[#F5F3EF]">
            VISUAL IDENTITY & KEY ART
          </h3>
          <p className="text-[#A4A4A4] text-base sm:text-lg mt-3 max-w-3xl font-light leading-relaxed">
            Combining historical cultural gravitas with contemporary Swiss minimalism. Click any color swatch to copy its HEX value, switch in-situ mockups, or expand posters to inspect typography and texture.
          </p>
        </div>

        {/* Global Design Systems Indicator */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 text-xs font-mono self-start lg:self-auto">
          <div className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10">
            <span className="text-[#A4A4A4] block text-[11px] mb-1 uppercase tracking-wider">TYPOGRAPHY:</span>
            <span className="text-[#F5F3EF] font-bold text-sm">Amharic & Latin Glyphs</span>
          </div>
          <div className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10">
            <span className="text-[#A4A4A4] block text-[11px] mb-1 uppercase tracking-wider">PRODUCTION:</span>
            <span className="text-[#D5FF40] font-bold text-sm">300 DPI Vector & CMYK</span>
          </div>
        </div>
      </div>

      {/* Copy Toast Alert */}
      <AnimatePresence>
        {copiedHex && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-28 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-full bg-[#D5FF40] text-[#080808] font-mono text-xs font-bold shadow-2xl flex items-center gap-2.5"
          >
            <Check className="w-4 h-4" />
            <span>COPIED {copiedHex} TO CLIPBOARD</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── 2. POSTER EXHIBITION WALL WITH IN-SITU MOCKUP SWITCHERS ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20">
        {graphicProjects.map((project) => {
          const mockups = project.designDetails?.mockups || [];
          const activeMockupIndex = selectedMockupIndices[project.id] ?? 0;
          const activeMockup = mockups[activeMockupIndex];
          const displayImage = activeMockup ? activeMockup.image : project.coverImage;

          return (
            <div
              key={project.id}
              className="group rounded-[36px] bg-[#0c0c0c] border border-white/10 hover:border-[#D5FF40]/60 transition-all duration-500 overflow-hidden shadow-2xl flex flex-col justify-between"
            >
              {/* Gallery Frame with Theatrical Poster Matting */}
              <div className="relative p-8 sm:p-12 lg:p-14 bg-[#121212] flex flex-col items-center justify-center border-b border-white/10">
                {/* Poster Container with 3D drop shadow */}
                <div
                  onClick={() => onOpenLightbox(displayImage, project.title)}
                  className="relative max-w-md w-full aspect-[3/4] rounded-2xl overflow-hidden bg-black shadow-[0_25px_60px_rgba(0,0,0,0.85)] border border-white/15 cursor-pointer group-hover:scale-[1.01] transition-transform duration-500"
                >
                  <img
                    src={displayImage}
                    alt={activeMockup ? activeMockup.label : project.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />

                  {/* Lightbox Trigger */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenLightbox(displayImage, project.title);
                    }}
                    className="absolute top-4 right-4 w-11 h-11 rounded-full bg-black/80 backdrop-blur-md border border-white/20 text-[#F5F3EF] hover:bg-[#D5FF40] hover:text-[#080808] flex items-center justify-center transition-all shadow-md z-20"
                    aria-label="Inspect Poster"
                    title="Fullscreen Inspect"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>

                  {/* In-situ Context Badge */}
                  {activeMockup && (
                    <div className="absolute bottom-4 left-4 right-4 z-20 pointer-events-none">
                      <span className="px-3.5 py-1.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/15 text-[11px] font-mono text-[#D5FF40] font-bold block truncate">
                        CONTEXT: {activeMockup.label.toUpperCase()}
                      </span>
                    </div>
                  )}
                </div>

                {/* ── IN-SITU MOCKUP CONTEXT SWITCHER TABS ── */}
                {mockups.length > 0 && (
                  <div className="w-full mt-6 pt-5 border-t border-white/10">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#A4A4A4] block mb-3 text-center sm:text-left">
                      SWITCH APPLICATION CONTEXT:
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {mockups.map((m, mIdx) => {
                        const isCurrent = activeMockupIndex === mIdx;
                        return (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => handleSelectMockup(project.id, mIdx)}
                            className={`px-2.5 py-2 rounded-xl text-[10px] font-mono uppercase tracking-wider transition-all text-center flex flex-col items-center gap-1 ${
                              isCurrent
                                ? 'bg-[#D5FF40] text-black font-bold shadow-md'
                                : 'bg-black/50 text-[#A4A4A4] hover:text-white border border-white/10'
                            }`}
                          >
                            <span className="truncate w-full">{m.label.split(' ')[0]} {m.label.split(' ')[1] || ''}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Poster Description & Color Palette Section */}
              <div className="p-8 sm:p-10 flex flex-col justify-between flex-1 space-y-8">
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-[#A4A4A4] mb-3">
                    <span className="text-[#D5FF40] font-bold">{project.year} ARCHIVE</span>
                    <span>{project.client || 'Commissioned Work'}</span>
                  </div>

                  <h4 className="text-2xl sm:text-3xl font-bold font-heading uppercase text-[#F5F3EF] group-hover:text-[#D5FF40] transition-colors">
                    {project.title}
                  </h4>

                  <p className="text-[#A4A4A4] text-sm sm:text-base mt-3 font-light leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Color Palette Swatches Bar */}
                {project.designDetails?.colorPalette && (
                  <div className="space-y-3 pt-6 border-t border-white/10">
                    <div className="flex items-center justify-between text-xs font-mono text-[#A4A4A4]">
                      <span className="flex items-center gap-1.5">
                        <Palette className="w-3.5 h-3.5 text-[#D5FF40]" />
                        <span>PALETTE (CLICK TO COPY HEX):</span>
                      </span>
                    </div>

                    <div className="grid grid-cols-5 gap-2.5">
                      {project.designDetails.colorPalette.map((hex) => (
                        <button
                          key={hex}
                          type="button"
                          onClick={() => handleCopyHex(hex)}
                          className="group/swatch relative flex flex-col items-center gap-1.5 p-2 rounded-xl bg-white/5 border border-white/10 hover:border-[#D5FF40] transition-all cursor-pointer"
                          title={`Copy ${hex}`}
                        >
                          <span
                            className="w-full h-8 rounded-lg shadow-inner"
                            style={{ backgroundColor: hex }}
                          />
                          <span className="text-[10px] font-mono text-[#A4A4A4] group-hover/swatch:text-[#D5FF40] truncate">
                            {hex}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Typography System Specimen */}
                {project.designDetails?.typography && (
                  <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 flex items-center justify-between text-xs font-mono">
                    <div className="flex items-center gap-2.5">
                      <Type className="w-4 h-4 text-[#D5FF40]" />
                      <span className="text-[#A4A4A4]">TYPOGRAPHY SPECIMEN:</span>
                    </div>
                    <span className="text-[#F5F3EF] font-bold">
                      {project.designDetails.typography.join(' • ')}
                    </span>
                  </div>
                )}

                {/* Footer Action Bar */}
                <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs font-mono text-[#A4A4A4]">
                    300 DPI VECTOR PRINT READY
                  </span>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(displayImage, project.title)}
                      className="text-xs font-mono text-[#D5FF40] hover:underline flex items-center gap-1.5"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>ZOOM</span>
                    </button>
                    {onOpenTheater && (
                      <button
                        type="button"
                        onClick={() => onOpenTheater(project)}
                        className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/10 text-xs font-mono transition-colors"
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
            </div>
          );
        })}
      </div>

      {/* Brand Identity & Asset Delivery Banner */}
      <div className="p-10 sm:p-12 rounded-[32px] bg-[#0e0e0e] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-8 text-xs font-mono">
        <div className="flex items-center gap-4">
          <Layers className="w-5 h-5 text-[#D5FF40] shrink-0" />
          <span className="text-[#A4A4A4] text-sm leading-relaxed">
            DELIVERABLES MANIFEST: <strong className="text-[#F5F3EF]">Vector EPS / SVG • Theatrical 300 DPI Key Art • Brand Guidelines Book • Custom Amharic Glyphs</strong>
          </span>
        </div>
        <div className="flex items-center gap-2 text-[#D5FF40] shrink-0 font-bold">
          <Sparkles className="w-4 h-4" />
          <span>PRODUCTION PRINT READY</span>
        </div>
      </div>

    </div>
  );
}

export default DesignExhibition;
