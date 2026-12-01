import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Check, ArrowUpRight } from 'lucide-react';

interface WeddingPackage {
  id: string;
  tier: string;
  featured?: boolean;
  items: string[];
}

const WEDDING_PACKAGES: WeddingPackage[] = [
  {
    id: 'first-package',
    tier: '1.st🥇 (fullpackage)',
    featured: true,
    items: [
      'የመስክ ፎቶ 200 hardcopy and softcopy',
      'የመስክ ቪዲዮ🥰',
      'ሳይንቦርድ 30×45🥰',
      '2 ባነር✨',
      'የፎቶ አልበም',
      'የአጃቢ ካርድ 100',
      'Thank You ካርድ 100',
      'የኘሮግራም ቀን 100 ፎቶ hardcopy and soft copy እና ቪዲዮ ጨምሮ',
    ],
  },
  {
    id: 'second-package',
    tier: '2.nd🥈',
    items: [
      'የመስክ ፎቶ እና ቪዲዮ 🥰',
      'የኘሮግራም ቀን ፎቶ(150 hard and soft)እና ቪዲዮ',
      'ሳይንቦርድ 30×45🌠',
      '2 ባነር',
    ],
  },
  {
    id: 'third-package',
    tier: '3.rd🥉',
    items: [
      'የመስክ ፎቶ እና የኘሮግራም ቀን ፎቶ',
      '(150)hard and soft copy🥰',
      'ሳይንቦርድ 30×45🌉',
      '2 ባነር',
    ],
  },
];

export const PricingSection: React.FC = () => {
  return (
    <section
      id="pricing"
      aria-label="Wedding Packages Pricing"
      className="relative w-full bg-[#080808] text-[#F5F3EF] py-32 sm:py-44 lg:py-52 border-t border-white/5 px-6 sm:px-10 md:px-16 lg:px-20 overflow-hidden"
    >
      {/* Subtle Ambient Glow */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-[#D5FF40]/[0.03] blur-[200px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 mb-16 sm:mb-20 border-b border-white/10">
          <div>
            <span className="inline-block text-xs sm:text-sm font-mono uppercase tracking-[0.22em] text-[#D5FF40] font-semibold mb-4">
              Mark Pictures*📷
            </span>
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black font-heading tracking-tight text-[#F5F3EF]">
              የሰርግ ፓኬጅ 🤵👰
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="tel:+251967538873"
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-[#111111] border border-white/15 hover:border-[#D5FF40] text-sm font-mono font-bold text-[#F5F3EF] hover:text-[#D5FF40] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#D5FF40]" />
              <span>0967538873</span>
            </a>
            <a
              href="tel:+251920113999"
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-[#111111] border border-white/15 hover:border-[#D5FF40] text-sm font-mono font-bold text-[#F5F3EF] hover:text-[#D5FF40] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#D5FF40]" />
              <span>0920113999</span>
            </a>
          </div>
        </div>

        {/* 3 Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 items-stretch">
          {WEDDING_PACKAGES.map((pkg, idx) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`rounded-3xl p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 shadow-2xl border ${
                pkg.featured
                  ? 'bg-[#141414] border-[#D5FF40]/70 shadow-[0_20px_60px_-15px_rgba(213,255,64,0.18)]'
                  : 'bg-[#111111] border-white/10 hover:border-white/25'
              }`}
            >
              <div>
                {/* Package Header */}
                <div className="pb-6 mb-8 border-b border-white/10">
                  <h3
                    className={`text-2xl sm:text-3xl font-black font-heading tracking-tight ${
                      pkg.featured ? 'text-[#D5FF40]' : 'text-[#F5F3EF]'
                    }`}
                  >
                    {pkg.tier}
                  </h3>
                </div>

                {/* Package Items */}
                <ul className="space-y-4">
                  {pkg.items.map((item, itemIdx) => (
                    <li
                      key={`${pkg.id}-${itemIdx}`}
                      className="flex items-start gap-3.5 text-base sm:text-lg text-[#F5F3EF]/90 leading-relaxed"
                    >
                      <span
                        className={`mt-1 w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                          pkg.featured
                            ? 'bg-[#D5FF40]/20 text-[#D5FF40]'
                            : 'bg-white/10 text-[#D5FF40]'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action */}
              <div className="mt-10 pt-6 border-t border-white/10">
                <a
                  href="#contact"
                  className={`w-full py-4 px-6 rounded-2xl font-heading font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
                    pkg.featured
                      ? 'bg-[#D5FF40] text-[#080808] hover:bg-white shadow-[0_0_25px_rgba(213,255,64,0.3)]'
                      : 'bg-white/5 text-[#F5F3EF] border border-white/15 hover:border-[#D5FF40] hover:text-[#D5FF40]'
                  }`}
                >
                  <span>Book Package</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Studio Contact Callout */}
        <div className="mt-14 p-8 sm:p-10 rounded-3xl bg-[#111111] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="text-lg sm:text-xl font-bold text-[#F5F3EF]">
            Mark Pictures*📷
          </div>
          <div className="flex flex-wrap items-center gap-6 text-base sm:text-lg font-mono font-bold text-[#D5FF40]">
            <a href="tel:+251967538873" className="hover:underline">
              🤳 0967538873
            </a>
            <a href="tel:+251920113999" className="hover:underline">
              0920113999
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
