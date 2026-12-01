import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export interface ScrollIndicatorProps {
  /** Target HTML section id to scroll into view when clicked (default: 'vision') */
  targetId?: string;
  /** Label text displayed alongside the indicator (default: 'SCROLL') */
  label?: string;
  /** Additional CSS class names */
  className?: string;
}

/**
 * Animated cinematic scroll indicator with a falling light pulse on a hairline track,
 * a subtle chevron, and click-to-scroll capability.
 */
export const ScrollIndicator: React.FC<ScrollIndicatorProps> = ({
  targetId = 'vision',
  label = 'SCROLL',
  className = '',
}) => {
  const shouldReduceMotion = useReducedMotion();

  const handleScrollClick = () => {
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollBy({ top: window.innerHeight * 0.85, behavior: 'smooth' });
    }
  };

  return (
    <motion.button
      type="button"
      onClick={handleScrollClick}
      aria-label={`Scroll to ${targetId} section`}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`group flex flex-col items-center gap-2.5 text-[#A4A4A4] hover:text-[#F5F3EF] transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D5FF40] rounded-sm cursor-pointer select-none ${className}`}
    >
      {/* Label */}
      {label && (
        <span className="text-[10px] uppercase font-mono tracking-[0.28em] font-medium transition-colors duration-300 group-hover:text-[#D5FF40]">
          {label}
        </span>
      )}

      {/* Hairline track with moving pip */}
      <div className="relative w-[1.5px] h-10 bg-white/15 overflow-hidden rounded-full">
        {shouldReduceMotion ? (
          <div className="absolute top-1/2 left-0 w-full h-3 -translate-y-1/2 bg-[#D5FF40]" />
        ) : (
          <motion.div
            className="absolute top-0 left-0 w-full h-3.5 bg-gradient-to-b from-[#D5FF40] to-white/90 rounded-full shadow-[0_0_8px_#D5FF40]"
            animate={{
              y: [-14, 42],
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 2.2,
              ease: [0.45, 0, 0.55, 1],
              times: [0, 0.25, 0.75, 1],
            }}
          />
        )}
      </div>

      {/* Subtle chevron bounce */}
      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : {
                y: [0, 3, 0],
              }
        }
        transition={{
          repeat: Infinity,
          duration: 2,
          ease: 'easeInOut',
        }}
        className="text-white/40 group-hover:text-[#D5FF40] transition-colors duration-300"
      >
        <ChevronDown size={14} strokeWidth={2} />
      </motion.div>
    </motion.button>
  );
};

export default ScrollIndicator;
