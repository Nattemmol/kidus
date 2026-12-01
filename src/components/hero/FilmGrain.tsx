import React from 'react';

export interface FilmGrainProps {
  /** Opacity of the grain effect (default: 0.04 for 4%) */
  opacity?: number;
  /** Custom classes for additional styling or layout */
  className?: string;
  /** Whether the grain overlay is fixed to viewport or absolute to container */
  fixed?: boolean;
  /** Whether to animate the grain jitter */
  animated?: boolean;
}

/**
 * FilmGrain provides a subtle, cinematic 35mm-style noise overlay.
 * Uses an inline SVG feTurbulence filter data-uri with CSS step jitter animation.
 * Respects user preferences for reduced motion.
 */
export const FilmGrain: React.FC<FilmGrainProps> = ({
  opacity = 0.04,
  className = '',
  fixed = false,
  animated = true,
}) => {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden z-10 ${
        fixed ? 'fixed inset-0 w-screen h-screen' : 'absolute inset-0 w-full h-full'
      } ${className}`}
      style={{ opacity }}
    >
      <div
        className={`w-[200%] h-[200%] -top-1/2 -left-1/2 absolute ${
          animated ? 'animate-[grain_8s_steps(10)_infinite] motion-reduce:animate-none' : ''
        }`}
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='grainNoise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23grainNoise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '160px 160px',
        }}
      />
    </div>
  );
};

export default FilmGrain;
