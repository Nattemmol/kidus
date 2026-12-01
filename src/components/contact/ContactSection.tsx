import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Phone,
  Send,
  MessageCircle,
  Mail,
  ArrowUpRight,
  Check,
  Copy,
  Clock,
  MapPin,
} from 'lucide-react';
import { creator } from '../../data/projects';

const TikTokIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298 0 .59.044.87.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.49 6.3 6.3 0 0 0 1.87-4.49V8.65a8.28 8.28 0 0 0 4.84 1.54V6.74a4.8 4.8 0 0 1-.94-.05z" />
  </svg>
);

export const ContactSection: React.FC = () => {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2200);
  };

  const primaryPhone = creator.phone || '0904990197';
  const cleanPhone = primaryPhone.replace(/[^0-9+]/g, '');
  const telHref = cleanPhone.startsWith('0') ? `+251${cleanPhone.slice(1)}` : cleanPhone;

  return (
    <section
      id="contact"
      className="relative w-full bg-[#080808] text-[#F5F3EF] py-36 sm:py-48 lg:py-56 overflow-hidden border-t border-white/5 px-6 sm:px-10 md:px-16 lg:px-20"
    >
      {/* Cinematic Ambient Background Flare */}
      <div
        className="absolute top-1/4 left-1/4 w-[700px] h-[700px] rounded-full bg-[#D5FF40]/[0.035] blur-[200px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 right-10 w-[600px] h-[600px] rounded-full bg-cyan-500/[0.03] blur-[200px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto space-y-16 sm:space-y-20">
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#D5FF40]" />
          <span className="text-xs sm:text-sm font-mono tracking-[0.26em] text-[#D5FF40] uppercase font-semibold">
            03 / INITIATE CONVERSATION
          </span>
        </motion.div>

        {/* Full-Width Header & Studio Availability Status */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end pb-14 border-b border-white/10">
          <div className="lg:col-span-7">
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black font-heading tracking-tight text-[#F5F3EF] uppercase leading-[1.08]">
              HAVE A STORY <br />
              <span className="text-[#D5FF40] inline-block mt-1">TO TELL?</span>
            </h2>
            <p className="text-[#A4A4A4] text-lg sm:text-xl lg:text-2xl leading-[1.8] font-light mt-6 max-w-2xl">
              Have a project in mind, a visual campaign to develop, or a creative collaboration to discuss? Let&apos;s build something memorable.
            </p>
          </div>

          {/* Studio Availability Status Card */}
          <div className="lg:col-span-5 p-8 sm:p-10 rounded-3xl bg-[#111111] border border-white/10 flex flex-col gap-5 shadow-2xl">
            <div className="flex items-center justify-between text-xs sm:text-sm font-mono pb-3 border-b border-white/10">
              <span className="flex items-center gap-2.5 text-[#D5FF40] font-semibold">
                <span className="w-2 h-2 rounded-full bg-[#D5FF40] animate-pulse" />
                <span>ACCEPTING NEW COMMISSIONS</span>
              </span>
            </div>
            <div className="flex items-center gap-3.5 text-xs sm:text-sm text-[#A4A4A4] font-mono">
              <MapPin className="w-4 h-4 text-[#D5FF40] shrink-0" />
              <span>{creator.location} (UTC+3) • Open to Worldwide Travel</span>
            </div>
            <div className="flex items-center gap-3.5 text-xs sm:text-sm text-[#A4A4A4] font-mono">
              <Clock className="w-4 h-4 text-[#D5FF40] shrink-0" />
              <span>Typical Response Time: Within 24 Hours</span>
            </div>
          </div>
        </div>

        {/* Full-Width Direct Hotlines */}
        <div className="space-y-6">
          <div className="text-xs font-mono uppercase tracking-[0.24em] text-[#A4A4A4] font-semibold">
            DIRECT HOTLINES
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {/* Direct Phone / Call Card */}
            <div className="p-7 sm:p-8 rounded-3xl bg-[#111111] border border-white/10 hover:border-[#D5FF40]/40 transition-colors flex items-center justify-between gap-5 group shadow-lg">
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-14 h-14 rounded-2xl bg-[#181818] flex items-center justify-center text-[#D5FF40] shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-mono uppercase tracking-widest text-[#A4A4A4]">
                    PHONE / DIRECT CALL
                  </div>
                  <div className="text-lg sm:text-2xl font-bold text-[#F5F3EF] truncate mt-1">
                    {primaryPhone}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => handleCopy(primaryPhone, 'phone')}
                  className="p-3 rounded-2xl bg-[#181818] hover:bg-[#222222] text-[#A4A4A4] hover:text-[#D5FF40] transition-colors cursor-pointer"
                  title="Copy Phone Number"
                >
                  {copiedField === 'phone' ? (
                    <Check className="w-4 h-4 text-[#D5FF40]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
                <a
                  href={`tel:${telHref}`}
                  className="px-6 py-3 rounded-2xl bg-[#D5FF40] text-[#080808] text-xs font-bold font-mono tracking-wider hover:bg-[#e4ff6e] transition-colors shadow-sm"
                >
                  CALL
                </a>
              </div>
            </div>

            {/* Direct Email Card */}
            <div className="p-7 sm:p-8 rounded-3xl bg-[#111111] border border-white/10 hover:border-[#D5FF40]/40 transition-colors flex items-center justify-between gap-5 group shadow-lg">
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-14 h-14 rounded-2xl bg-[#181818] flex items-center justify-center text-[#D5FF40] shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-mono uppercase tracking-widest text-[#A4A4A4]">
                    STUDIO INBOX
                  </div>
                  <div className="text-lg sm:text-2xl font-bold text-[#F5F3EF] truncate mt-1">
                    {creator.email || 'hello@kidus.com'}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => handleCopy(creator.email || 'hello@kidus.com', 'email')}
                  className="p-3 rounded-2xl bg-[#181818] hover:bg-[#222222] text-[#A4A4A4] hover:text-[#D5FF40] transition-colors cursor-pointer"
                  title="Copy Email"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-4 h-4 text-[#D5FF40]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
                <a
                  href={`mailto:${creator.email || 'hello@kidus.com'}`}
                  className="px-6 py-3 rounded-2xl bg-[#181818] hover:bg-[#222222] text-[#F5F3EF] text-xs font-mono border border-white/10 hover:border-[#D5FF40]/50 transition-colors"
                >
                  EMAIL
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Social & Messaging Channels */}
        <div className="space-y-6">
          <div className="text-xs font-mono uppercase tracking-[0.24em] text-[#A4A4A4] font-semibold">
            SOCIAL &amp; CHANNELS
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Personal Telegram */}
            <a
              href="https://t.me/Mark8873"
              target="_blank"
              rel="noopener noreferrer"
              className="p-7 rounded-3xl bg-[#111111] border border-white/10 hover:border-[#D5FF40]/50 hover:bg-[#161616] transition-all flex flex-col justify-between gap-6 group shadow-lg"
            >
              <div className="flex items-center justify-between">
                <MessageCircle className="w-6 h-6 text-[#D5FF40]" />
                <ArrowUpRight className="w-4 h-4 text-[#A4A4A4] group-hover:text-[#D5FF40] transition-colors" />
              </div>
              <div>
                <span className="block text-lg font-bold text-[#F5F3EF] group-hover:text-[#D5FF40] transition-colors">
                  Personal Telegram
                </span>
                <span className="block text-xs font-mono text-[#A4A4A4] mt-1">
                  @Mark8873
                </span>
              </div>
            </a>

            {/* Telegram Channel */}
            <a
              href="https://t.me/markcratives"
              target="_blank"
              rel="noopener noreferrer"
              className="p-7 rounded-3xl bg-[#111111] border border-white/10 hover:border-[#D5FF40]/50 hover:bg-[#161616] transition-all flex flex-col justify-between gap-6 group shadow-lg"
            >
              <div className="flex items-center justify-between">
                <Send className="w-6 h-6 text-[#D5FF40]" />
                <ArrowUpRight className="w-4 h-4 text-[#A4A4A4] group-hover:text-[#D5FF40] transition-colors" />
              </div>
              <div>
                <span className="block text-lg font-bold text-[#F5F3EF] group-hover:text-[#D5FF40] transition-colors">
                  Telegram Channel
                </span>
                <span className="block text-xs font-mono text-[#A4A4A4] mt-1">
                  @markcratives
                </span>
              </div>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/mark_creatives8?exln=Ym02ZHFheTR2N2gy"
              target="_blank"
              rel="noopener noreferrer"
              className="p-7 rounded-3xl bg-[#111111] border border-white/10 hover:border-[#D5FF40]/50 hover:bg-[#161616] transition-all flex flex-col justify-between gap-6 group shadow-lg"
            >
              <div className="flex items-center justify-between">
                <svg className="w-6 h-6 fill-none stroke-[#D5FF40] stroke-2" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
                <ArrowUpRight className="w-4 h-4 text-[#A4A4A4] group-hover:text-[#D5FF40] transition-colors" />
              </div>
              <div>
                <span className="block text-lg font-bold text-[#F5F3EF] group-hover:text-[#D5FF40] transition-colors">
                  Instagram
                </span>
                <span className="block text-xs font-mono text-[#A4A4A4] mt-1">
                  @mark_creatives8
                </span>
              </div>
            </a>

            {/* TikTok */}
            <a
              href="https://tiktok.com/@mark_creatives?_r=1&_t=ZS-9AgEBYBEPrR"
              target="_blank"
              rel="noopener noreferrer"
              className="p-7 rounded-3xl bg-[#111111] border border-white/10 hover:border-[#D5FF40]/50 hover:bg-[#161616] transition-all flex flex-col justify-between gap-6 group shadow-lg"
            >
              <div className="flex items-center justify-between">
                <TikTokIcon className="w-6 h-6 text-[#D5FF40]" />
                <ArrowUpRight className="w-4 h-4 text-[#A4A4A4] group-hover:text-[#D5FF40] transition-colors" />
              </div>
              <div>
                <span className="block text-lg font-bold text-[#F5F3EF] group-hover:text-[#D5FF40] transition-colors">
                  TikTok
                </span>
                <span className="block text-xs font-mono text-[#A4A4A4] mt-1">
                  @mark_creatives
                </span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
