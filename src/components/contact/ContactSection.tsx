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
  Sparkles
} from 'lucide-react';
import { creator } from '../../data/projects';

// Custom SVG icon for TikTok to maintain high fidelity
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

const DISCIPLINES = [
  'Cinematography',
  'Video Editing',
  'Graphic Design',
  'Commercial / Campaign',
  'Full Creative Direction',
];

const BUDGET_RANGES = [
  'Under $1,000',
  '$1,000 – $3,000',
  '$3,000 – $5,000',
  '$5,000+',
  'Flexible / Undecided',
];

export const ContactSection: React.FC = () => {
  const [selectedDiscipline, setSelectedDiscipline] = useState('Cinematography');
  const [selectedBudget, setSelectedBudget] = useState('$1,000 – $3,000');
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2200);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const primaryPhone = creator.phone || '0904990197';
  const cleanPhone = primaryPhone.replace(/[^0-9+]/g, '');
  const telHref = cleanPhone.startsWith('0') ? `+251${cleanPhone.slice(1)}` : cleanPhone;

  // Build direct mailto link with inquiry details
  const emailSubject = encodeURIComponent(`Project Inquiry: ${selectedDiscipline} — ${formData.name || 'Creative Collaboration'}`);
  const emailBody = encodeURIComponent(
    `Hello Kidus,\n\nI would like to inquire about a ${selectedDiscipline} project.\n\n` +
    `Client Name: ${formData.name || '[Your Name]'}\n` +
    `Client Email: ${formData.email || '[Your Email]'}\n` +
    `Budget Range: ${selectedBudget}\n\n` +
    `Project Vision & Goals:\n${formData.message || '[Project Description]'}\n\n` +
    `Best regards`
  );

  // Build direct telegram link with message
  const telegramText = encodeURIComponent(
    `Hello Kidus! I saw your portfolio and want to discuss a ${selectedDiscipline} project (Budget: ${selectedBudget}). Name: ${formData.name || 'Friend'}. Message: ${formData.message || 'Looking forward to connecting!'}`
  );

  return (
    <section 
      id="contact" 
      className="relative w-full bg-[#080808] text-[#F5F3EF] py-44 sm:py-60 lg:py-72 overflow-hidden border-t border-white/5 px-6 sm:px-10 md:px-16 lg:px-20"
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

      <div className="relative max-w-7xl mx-auto">
        
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-20 sm:mb-28"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#D5FF40]" />
          <span className="text-xs sm:text-sm font-mono tracking-[0.26em] text-[#D5FF40] uppercase font-semibold">
            03 / INITIATE CONVERSATION
          </span>
        </motion.div>

        {/* Section Grid: Generous 2-Column Architecture */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 lg:gap-32 items-start">
          
          {/* ─── LEFT COLUMN: Direct Channels & Studio Metadata (5 cols) ─── */}
          <div className="lg:col-span-5 flex flex-col space-y-16 sm:space-y-20">
            
            {/* Headline */}
            <div>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight text-[#F5F3EF] uppercase leading-[1.12]">
                HAVE A STORY <br />
                <span className="text-[#D5FF40] inline-block mt-1">TO TELL?</span>
              </h2>
              <p className="text-[#A4A4A4] text-lg sm:text-xl lg:text-2xl leading-[1.8] font-light mt-6">
                Have a project in mind, a visual campaign to develop, or a creative collaboration to discuss? Let&apos;s build something memorable.
              </p>
            </div>

            {/* Studio Availability Status Card */}
            <div className="p-8 sm:p-10 rounded-3xl bg-[#111111] border border-white/10 flex flex-col gap-5 shadow-2xl">
              <div className="flex items-center justify-between text-xs sm:text-sm font-mono pb-3 border-b border-white/10">
                <span className="flex items-center gap-2.5 text-[#D5FF40] font-semibold">
                  <span className="w-2 h-2 rounded-full bg-[#D5FF40] animate-pulse" />
                  <span>ACCEPTING NEW COMMISSIONS</span>
                </span>
                <span className="text-[#A4A4A4]">2024 / 2025</span>
              </div>
              <div className="flex items-center gap-3.5 text-xs sm:text-sm text-[#A4A4A4] font-mono">
                <MapPin className="w-4 h-4 text-[#D5FF40] shrink-0" />
                <span>Addis Ababa, Ethiopia (UTC+3) • Open to Worldwide Travel</span>
              </div>
              <div className="flex items-center gap-3.5 text-xs sm:text-sm text-[#A4A4A4] font-mono">
                <Clock className="w-4 h-4 text-[#D5FF40] shrink-0" />
                <span>Typical Response Time: Within 24 Hours</span>
              </div>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-6">
              <div className="text-xs font-mono uppercase tracking-[0.24em] text-[#A4A4A4] font-semibold">
                DIRECT HOTLINES
              </div>

              {/* Direct Phone / Call Card */}
              <div className="p-6 sm:p-7 rounded-3xl bg-[#111111] border border-white/10 hover:border-[#D5FF40]/40 transition-colors flex items-center justify-between gap-5 group shadow-lg">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-14 h-14 rounded-2xl bg-[#181818] flex items-center justify-center text-[#D5FF40] shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono uppercase tracking-widest text-[#A4A4A4]">
                      PHONE / DIRECT CALL
                    </div>
                    <div className="text-lg sm:text-xl font-bold text-[#F5F3EF] truncate mt-1">
                      {primaryPhone}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopy(primaryPhone, 'phone')}
                    className="p-3 rounded-2xl bg-[#181818] hover:bg-[#222222] text-[#A4A4A4] hover:text-[#D5FF40] transition-colors"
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
                    className="px-5 py-2.5 rounded-2xl bg-[#D5FF40] text-[#080808] text-xs font-bold font-mono tracking-wider hover:bg-[#e4ff6e] transition-colors shadow-sm"
                  >
                    CALL
                  </a>
                </div>
              </div>

              {/* Direct Email Card */}
              <div className="p-6 sm:p-7 rounded-3xl bg-[#111111] border border-white/10 hover:border-[#D5FF40]/40 transition-colors flex items-center justify-between gap-5 group shadow-lg">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-14 h-14 rounded-2xl bg-[#181818] flex items-center justify-center text-[#D5FF40] shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono uppercase tracking-widest text-[#A4A4A4]">
                      STUDIO INBOX
                    </div>
                    <div className="text-lg sm:text-xl font-bold text-[#F5F3EF] truncate mt-1">
                      {creator.email || 'hello@kidus.com'}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopy(creator.email || 'hello@kidus.com', 'email')}
                    className="p-3 rounded-2xl bg-[#181818] hover:bg-[#222222] text-[#A4A4A4] hover:text-[#D5FF40] transition-colors"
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
                    className="px-5 py-2.5 rounded-2xl bg-[#181818] hover:bg-[#222222] text-[#F5F3EF] text-xs font-mono border border-white/10 hover:border-[#D5FF40]/50 transition-colors"
                  >
                    EMAIL
                  </a>
                </div>
              </div>
            </div>

            {/* Social & Messaging Channels Grid */}
            <div className="space-y-5">
              <div className="text-xs font-mono uppercase tracking-[0.24em] text-[#A4A4A4] font-semibold">
                SOCIAL & CHANNELS
              </div>

              <div className="grid grid-cols-2 gap-5 sm:gap-6">
                {/* Personal Telegram */}
                <a
                  href="https://t.me/Mark8873"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-6 rounded-3xl bg-[#111111] border border-white/10 hover:border-[#D5FF40]/50 hover:bg-[#161616] transition-all flex flex-col justify-between gap-5 group shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <MessageCircle className="w-6 h-6 text-[#D5FF40]" />
                    <ArrowUpRight className="w-4 h-4 text-[#A4A4A4] group-hover:text-[#D5FF40] transition-colors" />
                  </div>
                  <div>
                    <span className="block text-base font-bold text-[#F5F3EF] group-hover:text-[#D5FF40] transition-colors">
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
                  className="p-6 rounded-3xl bg-[#111111] border border-white/10 hover:border-[#D5FF40]/50 hover:bg-[#161616] transition-all flex flex-col justify-between gap-5 group shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <Send className="w-6 h-6 text-[#D5FF40]" />
                    <ArrowUpRight className="w-4 h-4 text-[#A4A4A4] group-hover:text-[#D5FF40] transition-colors" />
                  </div>
                  <div>
                    <span className="block text-base font-bold text-[#F5F3EF] group-hover:text-[#D5FF40] transition-colors">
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
                  className="p-6 rounded-3xl bg-[#111111] border border-white/10 hover:border-[#D5FF40]/50 hover:bg-[#161616] transition-all flex flex-col justify-between gap-5 group shadow-lg"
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
                    <span className="block text-base font-bold text-[#F5F3EF] group-hover:text-[#D5FF40] transition-colors">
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
                  className="p-6 rounded-3xl bg-[#111111] border border-white/10 hover:border-[#D5FF40]/50 hover:bg-[#161616] transition-all flex flex-col justify-between gap-5 group shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <TikTokIcon className="w-6 h-6 text-[#D5FF40]" />
                    <ArrowUpRight className="w-4 h-4 text-[#A4A4A4] group-hover:text-[#D5FF40] transition-colors" />
                  </div>
                  <div>
                    <span className="block text-base font-bold text-[#F5F3EF] group-hover:text-[#D5FF40] transition-colors">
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

          {/* ─── RIGHT COLUMN: High-End Project Brief Builder (7 cols) ─── */}
          <div className="lg:col-span-7 w-full">
            <div className="relative p-10 sm:p-14 lg:p-18 rounded-[36px] bg-[#111111]/90 border border-white/15 shadow-2xl backdrop-blur-2xl">
              
              {/* Header */}
              <div className="flex items-center justify-between mb-12 pb-8 border-b border-white/10">
                <div>
                  <span className="text-xs font-mono uppercase tracking-[0.24em] text-[#D5FF40] font-semibold">
                    PROJECT INQUIRY
                  </span>
                  <h3 className="text-2xl sm:text-4xl font-bold font-heading uppercase text-[#F5F3EF] mt-2">
                    START A COLLABORATION
                  </h3>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#A4A4A4] bg-[#181818] px-4 py-2 rounded-full border border-white/10">
                  <Sparkles className="w-4 h-4 text-[#D5FF40]" />
                  <span>DIRECT TRANSMIT</span>
                </div>
              </div>

              <div className="space-y-10 sm:space-y-12">
                
                {/* Step 1: Select Discipline */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-widest text-[#A4A4A4] mb-4">
                    01 // SELECT DISCIPLINE <span className="text-[#D5FF40]">*</span>
                  </label>
                  <div className="flex flex-wrap gap-3">
                    {DISCIPLINES.map((discipline) => (
                      <button
                        key={discipline}
                        type="button"
                        onClick={() => setSelectedDiscipline(discipline)}
                        className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-medium tracking-wide transition-all ${
                          selectedDiscipline === discipline
                            ? 'bg-[#D5FF40] text-[#080808] font-bold shadow-[0_0_20px_rgba(213,255,64,0.35)]'
                            : 'bg-[#181818] text-[#A4A4A4] hover:text-[#F5F3EF] hover:bg-[#202020] border border-white/10'
                        }`}
                      >
                        {discipline}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step 2: Name & Email Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-widest text-[#A4A4A4] mb-3">
                      02 // YOUR NAME <span className="text-[#D5FF40]">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Alex Morgan"
                      className="w-full px-6 py-5 rounded-2xl bg-[#080808] border border-white/15 text-[#F5F3EF] placeholder-[#555555] text-base focus:outline-none focus:border-[#D5FF40] focus:ring-1 focus:ring-[#D5FF40] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-widest text-[#A4A4A4] mb-3">
                      03 // EMAIL ADDRESS <span className="text-[#D5FF40]">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. alex@studio.com"
                      className="w-full px-6 py-5 rounded-2xl bg-[#080808] border border-white/15 text-[#F5F3EF] placeholder-[#555555] text-base focus:outline-none focus:border-[#D5FF40] focus:ring-1 focus:ring-[#D5FF40] transition-colors"
                    />
                  </div>
                </div>

                {/* Step 3: Select Budget Range */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-widest text-[#A4A4A4] mb-4">
                    04 // ESTIMATED BUDGET RANGE
                  </label>
                  <div className="flex flex-wrap gap-3">
                    {BUDGET_RANGES.map((budget) => (
                      <button
                        key={budget}
                        type="button"
                        onClick={() => setSelectedBudget(budget)}
                        className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-mono transition-all ${
                          selectedBudget === budget
                            ? 'bg-white/20 text-[#D5FF40] border border-[#D5FF40]/60 font-semibold shadow-sm'
                            : 'bg-[#181818] text-[#888888] hover:text-[#CCCCCC] border border-white/10'
                        }`}
                      >
                        {budget}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step 4: Project Vision Message */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-widest text-[#A4A4A4] mb-3">
                    05 // PROJECT SCOPE & GOALS <span className="text-[#D5FF40]">*</span>
                  </label>
                  <textarea
                    name="message"
                    rows={6}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell me about the story you want to tell, project timeline, location, and aesthetic expectations..."
                    className="w-full px-6 py-5 rounded-2xl bg-[#080808] border border-white/15 text-[#F5F3EF] placeholder-[#555555] text-base focus:outline-none focus:border-[#D5FF40] focus:ring-1 focus:ring-[#D5FF40] transition-colors resize-none leading-relaxed"
                  />
                </div>

                {/* Dual Direct Transmit Actions */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4">
                  {/* Transmit via Email */}
                  <a
                    href={`mailto:${creator.email || 'hello@kidus.com'}?subject=${emailSubject}&body=${emailBody}`}
                    className="w-full py-5 px-7 rounded-2xl bg-[#D5FF40] text-[#080808] font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2.5 hover:bg-[#e4ff6e] hover:shadow-[0_0_35px_rgba(213,255,64,0.4)] transition-all group"
                  >
                    <span>TRANSMIT VIA EMAIL</span>
                    <Mail className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </a>

                  {/* Transmit via Telegram */}
                  <a
                    href={`https://t.me/Mark8873?text=${telegramText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-5 px-7 rounded-2xl bg-[#181818] text-[#F5F3EF] border border-white/15 font-semibold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2.5 hover:border-[#D5FF40]/60 hover:text-[#D5FF40] hover:bg-[#202020] transition-all group"
                  >
                    <span>MESSAGE ON TELEGRAM</span>
                    <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>

                <div className="text-center text-xs font-mono text-[#A4A4A4]/70 pt-3">
                  Direct connection • Messages sent directly to Kidus&apos;s personal device
                </div>

              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default ContactSection;
