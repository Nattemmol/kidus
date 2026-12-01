import React from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowUp, 
  Send, 
  ExternalLink,
  MessageCircle
} from 'lucide-react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { creator, socialLinks, navItems } from '../../data/projects';

// Custom SVG icon for TikTok to ensure clean rendering
const TikTokIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg 
    className={className} 
    viewBox="0 0 24 24" 
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298 0 .59.044.87.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.49 6.3 6.3 0 0 0 1.87-4.49V8.65a8.28 8.28 0 0 0 4.84 1.54V6.74a4.8 4.8 0 0 1-.94-.05z" />
  </svg>
);

export const Footer: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('/#')) {
      e.preventDefault();
      const targetId = href.replace('/#', '');
      
      if (location.pathname === '/') {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        navigate(href);
      }
    } else if (href === '/') {
      e.preventDefault();
      if (location.pathname === '/') {
        scrollToTop();
      } else {
        navigate('/');
      }
    }
  };

  const renderSocialIcon = (platform: string, icon: string) => {
    switch (platform.toLowerCase()) {
      case 'tiktok':
        return <TikTokIcon className="w-4 h-4" />;
      case 'instagram':
        return (
          <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24" aria-hidden="true">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
          </svg>
        );
      case 'telegram-channel':
      case 'telegram':
        return <Send className="w-4 h-4" />;
      case 'telegram-personal':
        return <MessageCircle className="w-4 h-4" />;
      default:
        return icon === 'send' ? <Send className="w-4 h-4" /> : <ExternalLink className="w-4 h-4" />;
    }
  };

  // Default navigation fallback if not provided
  const navigationLinks = navItems && navItems.length > 0 ? navItems : [
    { label: 'Home', href: '/' },
    { label: 'Work', href: '/#disciplines' },
    { label: 'Pricing', href: '/#pricing' },
    { label: 'About', href: '/#about' },
    { label: 'Contact', href: '/#contact' },
  ];

  return (
    <footer className="relative w-full bg-[#080808] text-[#F5F3EF] border-t border-[#191919] overflow-hidden">
      {/* Subtle top hairline accent gradient */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-[#D5FF40]/30 to-transparent pointer-events-none" 
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-24">
        
        {/* Top Tier: Monogram / Brand, Statement, and Back-to-Top Button */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start pb-16 border-b border-[#191919]">
          
          {/* Brand & Monogram (Desktop 5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              {/* Kidus Brand Logo */}
              {creator.logo ? (
                <div className="h-12 px-2.5 rounded-xl bg-[#050a0d] border border-white/15 flex items-center justify-center overflow-hidden shadow-inner">
                  <img
                    src={creator.logo}
                    alt="Mark Creatives — Kidus Logo"
                    className="h-9 w-auto object-contain"
                  />
                </div>
              ) : (
                <div className="w-10 h-10 rounded-lg bg-[#111111] border border-[#191919] flex items-center justify-center font-heading font-black text-lg text-[#D5FF40] tracking-tight shadow-inner">
                  {creator.monogram || 'K'}
                </div>
              )}
              <div>
                <span className="font-heading font-black text-xl tracking-tight text-[#F5F3EF] uppercase">
                  {creator.name || 'KIDUS'}
                </span>
                <span className="block text-[10px] font-mono tracking-widest text-[#A4A4A4] uppercase">
                  VISUAL PORTFOLIO
                </span>
              </div>
            </div>

            {/* Philosophy Statement */}
            <p className="text-base text-[#A4A4A4] font-light max-w-sm pt-2 leading-relaxed">
              Made with intention. Created to be remembered.
            </p>
          </div>

          {/* Quick Navigation Links (Desktop 4 cols) */}
          <div className="md:col-span-4 space-y-4">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#A4A4A4]">
              NAVIGATION
            </span>
            <ul className="grid grid-cols-2 gap-3 text-sm">
              {navigationLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="text-[#A4A4A4] hover:text-[#D5FF40] transition-colors duration-200 inline-flex items-center gap-1 group py-1"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-transparent group-hover:bg-[#D5FF40] transition-colors" />
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Back to Top CTA (Desktop 3 cols) */}
          <div className="md:col-span-3 flex md:justify-end items-center">
            <motion.button
              type="button"
              onClick={scrollToTop}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-3 px-5 py-3 rounded-xl bg-[#111111] border border-[#191919] hover:border-[#D5FF40]/60 text-xs font-mono tracking-wider uppercase text-[#A4A4A4] hover:text-[#F5F3EF] transition-all group cursor-pointer shadow-lg"
              aria-label="Back to top"
            >
              <span>BACK TO TOP</span>
              <div className="w-7 h-7 rounded-lg bg-[#191919] group-hover:bg-[#D5FF40] flex items-center justify-center transition-colors">
                <ArrowUp className="w-3.5 h-3.5 text-[#F5F3EF] group-hover:text-[#080808] transition-colors" />
              </div>
            </motion.button>
          </div>

        </div>

        {/* Middle Tier: Social Channels Strip */}
        <div className="py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-[#191919]">
          <div className="text-xs font-mono uppercase tracking-widest text-[#A4A4A4]">
            CONNECT & CHANNELS
          </div>

          {/* Social Links Bar */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            {socialLinks.map((link) => (
              <a
                key={link.platform}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs font-medium text-[#A4A4A4] hover:text-[#D5FF40] transition-colors group"
                aria-label={link.label}
              >
                <div className="p-1.5 rounded-md bg-[#111111] border border-[#191919] group-hover:border-[#D5FF40]/50 group-hover:bg-[#D5FF40]/10 transition-colors">
                  {renderSocialIcon(link.platform, link.icon)}
                </div>
                <span>{link.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Tier: Copyright & Colophon */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#A4A4A4]">
          <div>
            &copy; {currentYear} {creator.name || 'KIDUS'}. All rights reserved.
          </div>

          <div className="flex items-center gap-4 text-[11px] text-[#777777]">
            <span>ADDIS ABABA, ETHIOPIA</span>
            <span>•</span>
            <span>DESIGN &amp; CINEMA</span>
            <span>•</span>
            <Link
              to="/studio"
              className="text-[#A4A4A4] hover:text-[#D5FF40] transition-colors"
            >
              STUDIO UPLOAD
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
