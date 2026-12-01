import { motion } from 'framer-motion';

const TICKER_ITEMS = [
  'CINEMATOGRAPHY',
  '4K RAW FOOTAGE',
  'VIDEO EDITING',
  'POST-PRODUCTION',
  'GRAPHIC DESIGN',
  'VISUAL IDENTITY',
  'COLOR GRADING',
  'SOUND DESIGN',
  '35MM OPTICS',
  'ART DIRECTION',
  'ADDIS ABABA',
];

export function CinematicTicker() {
  return (
    <div className="relative w-full py-8 sm:py-10 bg-[#0a0a0a] border-y border-white/[0.08] overflow-hidden select-none z-10 shadow-2xl">
      {/* Side Vignette Fades */}
      <div className="absolute top-0 bottom-0 left-0 w-32 bg-gradient-to-r from-[#080808] to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-0 w-32 bg-gradient-to-l from-[#080808] to-transparent z-10 pointer-events-none" />

      {/* Infinite Scrolling Track */}
      <motion.div
        className="flex items-center gap-12 whitespace-nowrap will-change-transform"
        animate={{
          x: ['0%', '-50%'],
        }}
        transition={{
          duration: 38,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, index) => (
          <div key={index} className="flex items-center gap-12">
            <span className="font-heading font-black text-sm sm:text-base lg:text-lg tracking-[0.32em] uppercase text-white/40 hover:text-[#D5FF40] transition-colors">
              {item}
            </span>
            <span className="w-2 h-2 rounded-full bg-[#D5FF40] shadow-[0_0_10px_#D5FF40]" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default CinematicTicker;
