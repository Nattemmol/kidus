import { useState, useEffect, useRef } from 'react';

export interface UseActiveSectionOptions {
  rootMargin?: string;
  threshold?: number | number[];
}

/**
 * Custom hook that uses IntersectionObserver to track which section is currently visible in the viewport.
 *
 * @param sectionIds - Array of DOM element IDs corresponding to the sections to monitor (e.g. ['home', 'work', 'about', 'contact'])
 * @param options - Optional configuration for the IntersectionObserver instance
 * @returns The ID of the currently active section
 */
export function useActiveSection(
  sectionIds: string[],
  options?: UseActiveSectionOptions
): string {
  const [activeSection, setActiveSection] = useState<string>(() => sectionIds[0] || '');
  const sectionIdsKey = sectionIds.join(',');
  const optionsRef = useRef<UseActiveSectionOptions | undefined>(options);
  optionsRef.current = options;

  useEffect(() => {
    if (typeof window === 'undefined' || sectionIds.length === 0) return;

    // Initialize with current URL hash if present and matching one of the sections
    const initialHash = window.location.hash.replace('#', '');
    if (initialHash && sectionIds.includes(initialHash)) {
      setActiveSection(initialHash);
    } else if (!activeSection && sectionIds.length > 0) {
      setActiveSection(sectionIds[0]);
    }

    const observerOptions: IntersectionObserverInit = {
      rootMargin: optionsRef.current?.rootMargin ?? '-20% 0px -40% 0px',
      threshold: optionsRef.current?.threshold ?? [0, 0.25, 0.5, 0.75, 1],
    };

    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const id = entry.target.id;
        if (entry.isIntersecting) {
          visibleRatios.set(id, entry.intersectionRatio);
        } else {
          visibleRatios.delete(id);
        }
      });

      // Find the observed section with the highest intersection ratio
      let bestId = '';
      let maxRatio = -1;
      visibleRatios.forEach((ratio, id) => {
        if (ratio > maxRatio) {
          maxRatio = ratio;
          bestId = id;
        }
      });

      if (bestId) {
        setActiveSection(bestId);
      }
    }, observerOptions);

    // Guard against edge cases at the very top or bottom of the document
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      if (scrollY < 80 && sectionIds.length > 0) {
        // At the top of the viewport, the first section should be active
        setActiveSection(sectionIds[0]);
      } else if (scrollY + windowHeight >= documentHeight - 50 && sectionIds.length > 0) {
        // At the bottom of the viewport, the last section should be active
        setActiveSection(sectionIds[sectionIds.length - 1]);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Observe each DOM element by section ID
    const observedElements: HTMLElement[] = [];
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
        observedElements.push(el);
      }
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observedElements.forEach((el) => observer.unobserve(el));
      observer.disconnect();
    };
  }, [sectionIdsKey]);

  return activeSection;
}

export default useActiveSection;
