import { useState, useEffect } from 'react';

/**
 * Custom hook that tracks scroll position and returns whether the user
 * has scrolled past a specified vertical threshold.
 *
 * @param threshold - Vertical scroll distance in pixels to trigger the scrolled state (default: 50)
 * @returns boolean indicating whether the window's vertical scroll position exceeds the threshold
 */
export function useScrollPosition(threshold: number = 50): boolean {
  const [isScrolled, setIsScrolled] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.scrollY > threshold;
    }
    return false;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > threshold);
          ticking = false;
        });
        ticking = true;
      }
    };

    // Synchronize current position immediately on mount or threshold change
    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [threshold]);

  return isScrolled;
}

export default useScrollPosition;
