import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useInRouterContext, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { useActiveSection } from '../../hooks/useActiveSection';
import { navItems, creator } from '../../data/projects';
import { MobileMenu, HamburgerButton } from './MobileMenu';

export interface NavbarProps {
  className?: string;
}

/**
 * Helper hook to safely get current router pathname or fallback to window.location
 */
function useSafePathname(): string {
  return useLocation().pathname;
}

/**
 * Fixed cinematic navigation bar with dynamic backdrop blur, active section tracking,
 * animated hover underlines, and integrated responsive mobile overlay.
 */
export const Navbar: React.FC<NavbarProps> = ({ className = '' }) => {
  const isScrolled = useScrollPosition(50);
  const activeSection = useActiveSection(['home', 'disciplines', 'pricing', 'about', 'contact', 'hero']);
  const inRouter = useInRouterContext();
  const currentPathname = useSafePathname();

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Handle hash scrolls on initial page load or route transition
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const hash = window.location.hash.replace('#', '');
    if (hash) {
      const element = document.getElementById(hash);
      if (element) {
        // Small delay to ensure DOM and assets are positioned
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [currentPathname]);

  // Determine if a navigation item is currently active
  const isItemActive = (href: string) => {
    if (href === '/' || href === '/#home') {
      return activeSection === 'home' || activeSection === 'hero';
    }
    const id = href.replace('/#', '').replace('#', '');
    return activeSection === id;
  };

  // Smooth scroll handler for home page sections
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const isHomePage = currentPathname === '/';

    if (isHomePage) {
      if (href === '/' || href === '/#home') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        window.history.pushState(null, '', import.meta.env.BASE_URL);
        return;
      }

      if (href.includes('#')) {
        e.preventDefault();
        const targetId = href.split('#')[1];
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          window.history.pushState(null, '', `#${targetId}`);
        }
        return;
      }
    }
  };

  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const isHomePage = currentPathname === '/';
    if (isHomePage) {
      e.preventDefault();
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
        window.history.pushState(null, '', '#contact');
      }
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
          isScrolled
            ? 'bg-[#080808]/95 backdrop-blur-md border-white/10 py-4 sm:py-5 shadow-2xl shadow-black/60'
            : 'bg-transparent py-6 sm:py-8 border-transparent'
        } ${className}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* ─── LEFT: LOGO FROM ME FOLDER ─── */}
            <div className="flex items-center">
              {inRouter && currentPathname !== '/' ? (
                <Link
                  to="/"
                  className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D5FF40] rounded-xl p-1"
                  aria-label="KIDUS Portfolio Home"
                >
                  {creator.logo ? (
                    <span className="flex items-center justify-center h-10 sm:h-11 px-2 rounded-xl bg-[#050a0d] border border-white/15 group-hover:border-[#D5FF40]/60 transition-all duration-300 overflow-hidden shadow-lg">
                      <img
                        src={creator.logo}
                        alt="Mark Creatives — Kidus Logo"
                        className="h-8 sm:h-9 w-auto object-contain"
                      />
                    </span>
                  ) : (
                    <span className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-[#111111] border border-[#D5FF40]/30 text-[#D5FF40] font-heading font-black text-base">
                      {creator.monogram}
                    </span>
                  )}
                  <span className="font-heading font-bold text-lg sm:text-xl tracking-[0.22em] text-[#F5F3EF] group-hover:text-white transition-colors">
                    {creator.name}
                  </span>
                </Link>
              ) : (
                <Link
                  to="/"
                  onClick={(e) => handleNavClick(e, '/')}
                  className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D5FF40] rounded-xl p-1"
                  aria-label="KIDUS Portfolio Home"
                >
                  {creator.logo ? (
                    <span className="flex items-center justify-center h-10 sm:h-11 px-2 rounded-xl bg-[#050a0d] border border-white/15 group-hover:border-[#D5FF40]/60 transition-all duration-300 overflow-hidden shadow-lg">
                      <img
                        src={creator.logo}
                        alt="Mark Creatives — Kidus Logo"
                        className="h-8 sm:h-9 w-auto object-contain"
                      />
                    </span>
                  ) : (
                    <span className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-[#111111] border border-[#D5FF40]/30 text-[#D5FF40] font-heading font-black text-base">
                      {creator.monogram}
                    </span>
                  )}
                  <span className="font-heading font-bold text-lg sm:text-xl tracking-[0.22em] text-[#F5F3EF] group-hover:text-white transition-colors">
                    {creator.name}
                  </span>
                </Link>
              )}
            </div>

            {/* ─── RIGHT: DESKTOP NAVIGATION LINKS & CTA ─── */}
            <div className="hidden md:flex items-center gap-8">
              <nav aria-label="Main Navigation" className="flex items-center gap-7">
                {navItems.map((item, index) => {
                  const active = isItemActive(item.href);
                  const isHovered = hoveredIndex === index;

                  const linkClasses = `relative py-1.5 px-1 text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D5FF40] rounded ${
                    active
                      ? 'text-[#D5FF40]'
                      : 'text-[#D1D1D1] hover:text-[#F5F3EF]'
                  }`;

                  const linkInner = (
                    <span className="relative inline-block py-1">
                      {item.label}

                      {/* Active section underline indicator */}
                      {active && hoveredIndex === null && (
                        <motion.span
                          layoutId="navbar-active-underline"
                          className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#D5FF40] shadow-[0_0_8px_rgba(213,255,64,0.5)]"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}

                      {/* Hover animated underline */}
                      {isHovered && (
                        <motion.span
                          layoutId="navbar-hover-underline"
                          className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#D5FF40] shadow-[0_0_10px_rgba(213,255,64,0.6)]"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        />
                      )}
                    </span>
                  );

                  return (
                    <div
                      key={item.label}
                      onMouseEnter={() => setHoveredIndex(index)}
                      onMouseLeave={() => setHoveredIndex(null)}
                      className="relative"
                    >
                      {inRouter && (!item.href.startsWith('/#') || currentPathname !== '/') ? (
                        <Link
                          to={item.href}
                          onClick={(e) => handleNavClick(e, item.href)}
                          className={linkClasses}
                        >
                          {linkInner}
                        </Link>
                      ) : (
                        <a
                          href={item.href}
                          onClick={(e) => handleNavClick(e, item.href)}
                          className={linkClasses}
                        >
                          {linkInner}
                        </a>
                      )}
                    </div>
                  );
                })}
              </nav>

              {/* Prominent 'LET'S WORK TOGETHER' Button */}
              {inRouter && currentPathname !== '/' ? (
                <Link
                  to="/#contact"
                  onClick={handleContactClick}
                  className="group relative inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D5FF40] text-[#080808] font-heading font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 hover:bg-white hover:shadow-[0_0_25px_rgba(213,255,64,0.5)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D5FF40]"
                >
                  <span>LET'S WORK TOGETHER</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              ) : (
                <Link
                  to="/#contact"
                  onClick={handleContactClick}
                  className="group relative inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D5FF40] text-[#080808] font-heading font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 hover:bg-white hover:shadow-[0_0_25px_rgba(213,255,64,0.5)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D5FF40]"
                >
                  <span>LET'S WORK TOGETHER</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              )}
            </div>

            {/* ─── MOBILE CONTROLS ─── */}
            <div className="flex md:hidden items-center gap-3">
              {/* Compact CTA for Mobile */}
              <Link
                to="/#contact"
                onClick={handleContactClick}
                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#D5FF40] text-[#080808] font-heading font-bold text-[10px] uppercase tracking-wider hover:bg-white transition-colors"
              >
                <span>CONNECT</span>
                <ArrowUpRight className="w-3 h-3" />
              </Link>

              {/* Hamburger Button */}
              <HamburgerButton
                isOpen={mobileMenuOpen}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              />
            </div>
          </div>
        </div>
      </motion.header>

      {/* ─── FULL-SCREEN MOBILE OVERLAY MENU ─── */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        activeSection={activeSection}
      />
    </>
  );
};

export default Navbar;
