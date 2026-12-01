import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useInRouterContext, useLocation } from 'react-router-dom';
import { X, ArrowUpRight, Send, MessageCircle } from 'lucide-react';
import type { NavItem, SocialLink } from '../../types';
import { navItems as defaultNavItems, socialLinks as defaultSocialLinks, creator } from '../../data/projects';

export interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navItems?: NavItem[];
  socialLinks?: SocialLink[];
  activeSection?: string;
}

export interface HamburgerButtonProps {
  isOpen: boolean;
  onClick: () => void;
  className?: string;
  ariaLabel?: string;
}

/**
 * Animated three-line hamburger button that smoothly transitions into an 'X'.
 */
export const HamburgerButton: React.FC<HamburgerButtonProps> = ({
  isOpen,
  onClick,
  className = '',
  ariaLabel = 'Toggle navigation menu',
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative z-50 p-2.5 text-[#F5F3EF] hover:text-[#D5FF40] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D5FF40] rounded-lg transition-colors cursor-pointer ${className}`}
      aria-label={isOpen ? 'Close menu' : ariaLabel}
      aria-expanded={isOpen}
    >
      <div className="w-6 h-5 flex flex-col justify-between items-center relative">
        <motion.span
          className="h-[2px] w-6 rounded-full origin-center"
          animate={
            isOpen
              ? { rotate: 45, y: 9, backgroundColor: '#D5FF40' }
              : { rotate: 0, y: 0, backgroundColor: '#F5F3EF' }
          }
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.span
          className="h-[2px] w-6 bg-[#F5F3EF] rounded-full"
          animate={isOpen ? { opacity: 0, scale: 0 } : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.2, ease: 'easeInOut' }}
        />
        <motion.span
          className="h-[2px] w-6 rounded-full origin-center"
          animate={
            isOpen
              ? { rotate: -45, y: -9, backgroundColor: '#D5FF40' }
              : { rotate: 0, y: 0, backgroundColor: '#F5F3EF' }
          }
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </button>
  );
};

// Helper for rendering social network icons
const renderSocialIcon = (iconName: string) => {
  switch (iconName) {
    case 'instagram':
      return (
        <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case 'send':
      return <Send className="w-4 h-4" />;
    case 'message-circle':
      return <MessageCircle className="w-4 h-4" />;
    case 'tiktok':
    default:
      return (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.04.86.12V9.38a6.34 6.34 0 0 0-.86-.06A6.34 6.34 0 0 0 3.1 15.66a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.47a8.27 8.27 0 0 0 4.81 1.53V6.69z" />
        </svg>
      );
  }
};

/**
 * Internal router helper that safely reads current pathname
 */
function useSafePathname(): string {
  return useLocation().pathname;
}

/**
 * Full-screen cinematic mobile menu with stagger entrance animations,
 * focus trap, body scroll lock, and keyboard controls.
 */
export const MobileMenu: React.FC<MobileMenuProps> = ({
  isOpen,
  onClose,
  navItems = defaultNavItems,
  socialLinks = defaultSocialLinks,
  activeSection = '',
}) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);
  const inRouter = useInRouterContext();
  const currentPathname = useSafePathname();

  // ─── ACCESSIBILITY & FOCUS TRAP & ESCAPE KEY ───────────────
  useEffect(() => {
    if (isOpen) {
      previousActiveElement.current = document.activeElement as HTMLElement;

      const focusableSelector =
        'button:not([disabled]), [href]:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"]):not([disabled])';

      const timer = setTimeout(() => {
        const focusableElements = overlayRef.current?.querySelectorAll<HTMLElement>(focusableSelector);
        if (focusableElements && focusableElements.length > 0) {
          focusableElements[0].focus();
        }
      }, 50);

      const handleKeyDown = (e: KeyboardEvent) => {
        // Escape closes menu
        if (e.key === 'Escape') {
          e.preventDefault();
          onClose();
          return;
        }

        // Focus trap
        if (e.key === 'Tab') {
          const focusableElements = overlayRef.current?.querySelectorAll<HTMLElement>(focusableSelector);
          if (!focusableElements || focusableElements.length === 0) return;

          const firstElement = focusableElements[0];
          const lastElement = focusableElements[focusableElements.length - 1];

          if (e.shiftKey) {
            if (document.activeElement === firstElement) {
              e.preventDefault();
              lastElement.focus();
            }
          } else {
            if (document.activeElement === lastElement) {
              e.preventDefault();
              firstElement.focus();
            }
          }
        }
      };

      window.addEventListener('keydown', handleKeyDown);

      return () => {
        clearTimeout(timer);
        window.removeEventListener('keydown', handleKeyDown);
        if (previousActiveElement.current) {
          previousActiveElement.current.focus();
        }
      };
    }
  }, [isOpen, onClose]);

  // ─── BODY SCROLL LOCK ─────────────────────────────────────
  useEffect(() => {
    if (isOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.classList.add('menu-open');
      document.body.style.overflow = 'hidden';

      return () => {
        document.body.classList.remove('menu-open');
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isOpen]);

  // ─── NAVIGATION HANDLER ───────────────────────────────────
  const handleItemClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const isHomePage = currentPathname === '/';

    if (isHomePage) {
      if (href === '/' || href === '/#home') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        window.history.pushState(null, '', import.meta.env.BASE_URL);
        onClose();
        return;
      }

      if (href.includes('#')) {
        e.preventDefault();
        const targetId = href.split('#')[1];
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          window.history.pushState(null, '', `#${targetId}`);
        }
        onClose();
        return;
      }
    }

    // Default router or direct page transition
    onClose();
  };

  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const isHomePage = currentPathname === '/';
    if (isHomePage) {
      e.preventDefault();
      const el = document.getElementById('contact');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        window.history.pushState(null, '', '#contact');
      }
    }
    onClose();
  };

  // ─── ANIMATION VARIANTS ───────────────────────────────────
  const menuVariants = {
    closed: {
      opacity: 0,
      y: '-100%',
      transition: {
        duration: 0.35,
        ease: 'easeInOut' as const,
      },
    },
    open: {
      opacity: 1,
      y: '0%',
      transition: {
        duration: 0.45,
        ease: 'easeOut' as const,
      },
    },
  };

  const staggerContainer = {
    closed: { opacity: 0 },
    open: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.15,
      },
    },
  };

  const linkItemVariant = {
    closed: { opacity: 0, y: 30, filter: 'blur(4px)' },
    open: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        type: 'spring' as const,
        stiffness: 260,
        damping: 24,
      },
    },
  };

  const bottomVariants = {
    closed: { opacity: 0, y: 20 },
    open: {
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.35,
        duration: 0.35,
        ease: 'easeOut' as const,
      },
    },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation Menu"
          initial="closed"
          animate="open"
          exit="closed"
          variants={menuVariants}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#080808] text-[#F5F3EF] overflow-y-auto"
        >
          {/* Subtle Ambient Background Gradients */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#D5FF40]/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-white/[0.02] rounded-full blur-3xl pointer-events-none" />

          {/* Top Header Bar */}
          <div className="relative z-10 flex items-center justify-between px-6 py-5 border-b border-white/5">
            <Link
              to="/"
              onClick={(e) => handleItemClick(e, '/')}
              className="flex items-center gap-2.5 group"
            >
              {creator.logo ? (
                <span className="flex items-center justify-center h-9 px-2 rounded-lg bg-[#050a0d] border border-white/15 overflow-hidden">
                  <img
                    src={creator.logo}
                    alt="Mark Creatives — Kidus Logo"
                    className="h-7 w-auto object-contain"
                  />
                </span>
              ) : (
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#111111] border border-[#D5FF40]/30 text-[#D5FF40] font-heading font-black text-sm shadow-[0_0_12px_rgba(213,255,64,0.15)] group-hover:border-[#D5FF40] transition-colors">
                  {creator.monogram}
                </span>
              )}
              <span className="font-heading font-bold text-base tracking-[0.25em] text-[#F5F3EF] group-hover:text-white transition-colors">
                {creator.name}
              </span>
            </Link>

            <button
              type="button"
              onClick={onClose}
              className="p-2 text-[#A4A4A4] hover:text-[#D5FF40] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D5FF40] rounded-lg transition-colors cursor-pointer"
              aria-label="Close navigation menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Navigation Links Area */}
          <div className="relative z-10 flex-1 flex flex-col justify-center px-6 sm:px-12 py-10">
            <motion.ul
              variants={staggerContainer}
              initial="closed"
              animate="open"
              exit="closed"
              className="space-y-6 sm:space-y-8"
            >
              {navItems.map((item, index) => {
                const sectionId = item.href === '/' ? 'home' : item.href.replace('/#', '').replace('#', '');
                const isActive = activeSection === sectionId;
                const indexFormatted = String(index + 1).padStart(2, '0');

                const content = (
                  <div className="flex items-baseline gap-4 group">
                    <span className="text-xs sm:text-sm font-mono text-[#A4A4A4] group-hover:text-[#D5FF40] transition-colors">
                      {indexFormatted}
                    </span>
                    <span
                      className={`text-3xl sm:text-5xl font-heading font-bold tracking-tight transition-all duration-300 ${
                        isActive
                          ? 'text-[#D5FF40]'
                          : 'text-[#F5F3EF] group-hover:text-[#D5FF40] group-hover:translate-x-2'
                      }`}
                    >
                      {item.label}
                    </span>
                    <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6 opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 text-[#D5FF40] transition-all duration-300" />
                  </div>
                );

                return (
                  <motion.li key={item.label} variants={linkItemVariant}>
                    {inRouter && (!item.href.startsWith('/#') || currentPathname !== '/') ? (
                      <Link
                        to={item.href}
                        onClick={(e) => handleItemClick(e, item.href)}
                        className="inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D5FF40] rounded-md"
                      >
                        {content}
                      </Link>
                    ) : (
                      <a
                        href={item.href}
                        onClick={(e) => handleItemClick(e, item.href)}
                        className="inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D5FF40] rounded-md"
                      >
                        {content}
                      </a>
                    )}
                  </motion.li>
                );
              })}
            </motion.ul>

            {/* Prominent CTA Button */}
            <motion.div
              variants={bottomVariants}
              initial="closed"
              animate="open"
              className="mt-10 sm:mt-12"
            >
              {inRouter && currentPathname !== '/' ? (
                <Link
                  to="/#contact"
                  onClick={handleContactClick}
                  className="w-full max-w-sm py-4 px-6 rounded-full bg-[#D5FF40] text-[#080808] font-heading font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-white transition-all shadow-[0_0_25px_rgba(213,255,64,0.3)] cursor-pointer"
                >
                  <span>LET'S WORK TOGETHER</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              ) : (
                <Link
                  to="/#contact"
                  onClick={handleContactClick}
                  className="w-full max-w-sm py-4 px-6 rounded-full bg-[#D5FF40] text-[#080808] font-heading font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-white transition-all shadow-[0_0_25px_rgba(213,255,64,0.3)] cursor-pointer"
                >
                  <span>LET'S WORK TOGETHER</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              )}
            </motion.div>
          </div>

          {/* Bottom Footer Info & Social Links */}
          <motion.div
            variants={bottomVariants}
            initial="closed"
            animate="open"
            className="relative z-10 px-6 sm:px-12 py-6 border-t border-white/5 bg-[#111111]/60 backdrop-blur-sm"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-xs text-[#A4A4A4] tracking-wider uppercase">
                <span>{creator.location}</span>
                <span className="mx-2 text-white/20">•</span>
                <span className="text-[#D5FF40]">{creator.availability}</span>
              </div>

              <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                {socialLinks.map((social) => (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#A4A4A4] hover:text-[#D5FF40] transition-colors py-1"
                    title={social.label}
                  >
                    {renderSocialIcon(social.icon)}
                    <span className="text-[11px] font-medium hidden xs:inline">{social.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
