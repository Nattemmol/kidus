import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Play, Film, Sliders, Palette } from 'lucide-react';
import { publicAssets } from '../../data/assetLoader';

export interface DisciplineItem {
  number: string;
  category: string;
  title: string;
  description: string;
  buttonText: string;
  link: string;
  background: string;
  videoUrl?: string;
  icon: typeof Film;
  accentColor: string;
}

export const DISCIPLINE_ITEMS: DisciplineItem[] = [
  {
    number: '01',
    category: 'PHOTO',
    title: 'BEHIND THE LENS',
    description:
      'Every frame has a purpose. Through thoughtful composition, lighting, perspective, and movement, I capture images that tell stories beyond words. From portraits and commercial campaigns to cultural and cinematic scenes.',
    buttonText: 'EXPLORE PHOTOGRAPHY',
    link: '/work/photo',
    background: publicAssets.photos[0],
    icon: Film,
    accentColor: '#D5FF40',
  },
  {
    number: '02',
    category: 'VIDEO',
    title: 'EVERY FRAME HAS A RHYTHM',
    description:
      'Great editing is more than putting clips together. It is the art of controlling rhythm, emotion, sound, and storytelling. I transform raw footage into compelling visual experiences through precise cuts, color grading, sound design, and narrative structure.',
    buttonText: 'WATCH MY WORK',
    link: '/work/video',
    background: publicAssets.photos[15] || publicAssets.photos[0],
    videoUrl: publicAssets.video.reelVertical,
    icon: Sliders,
    accentColor: '#D5FF40',
  },
  {
    number: '03',
    category: 'GRAPHIC DESIGN',
    title: 'IDEAS MADE VISIBLE',
    description:
      'Visual identity is how an idea becomes recognizable. I combine typography, color, composition, and visual systems to create designs that communicate clearly and leave a strong impression. From cultural posters to complete brand identities.',
    buttonText: 'DISCOVER THE DESIGNS',
    link: '/work/graphic-design',
    background: publicAssets.graphics.zemen,
    icon: Palette,
    accentColor: '#D5FF40',
  },
];

interface DisciplineCardProps {
  item: DisciplineItem;
  index: number;
}

function DisciplineCard({ item, index }: DisciplineCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: '-10% 0px' });
  const [isHovered, setIsHovered] = useState(false);
  const IconComponent = item.icon;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
        delay: index * 0.1,
      }}
      className="w-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link
        to={item.link}
        aria-label={`${item.category}: ${item.title}`}
        className="group relative block w-full h-[58vh] min-h-[520px] md:h-[68vh] md:min-h-[600px] lg:h-[74vh] lg:min-h-[660px] overflow-hidden rounded-3xl lg:rounded-[36px] border border-white/10 hover:border-[#D5FF40]/60 transition-all duration-500 bg-[#111111] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D5FF40] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.95)]"
      >
        {/* Background Visual: Image or Ambient Video */}
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          {item.videoUrl && isHovered ? (
            <video
              src={item.videoUrl}
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover object-center transition-opacity duration-700 opacity-90 scale-105"
            />
          ) : (
            <img
              src={item.background}
              alt={item.title}
              loading="lazy"
              className="w-full h-full object-cover object-center transform transition-transform duration-700 ease-out will-change-transform group-hover:scale-105"
            />
          )}
        </div>

        {/* Cinematic Gradient Overlays */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/75 to-[#080808]/25 group-hover:via-[#080808]/55 group-hover:to-transparent transition-all duration-500"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#080808]/90 via-[#080808]/45 to-transparent transition-opacity duration-500"
          aria-hidden="true"
        />

        {/* Ambient colored rim glow */}
        <div
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full blur-[120px] opacity-10 group-hover:opacity-25 transition-opacity duration-500 pointer-events-none"
          style={{ backgroundColor: item.accentColor }}
        />

        {/* Architectural Oversized Number */}
        <div
          className="absolute right-8 md:right-16 top-8 md:top-12 select-none pointer-events-none font-mono font-black text-7xl sm:text-9xl md:text-[11rem] leading-none text-white/[0.04] group-hover:text-[#D5FF40]/10 transition-colors duration-500 z-0 tracking-tighter"
          aria-hidden="true"
        >
          {item.number}
        </div>

        {/* Foreground Content Wrapper */}
        <div className="relative z-10 flex flex-col justify-between h-full p-8 sm:p-14 md:p-16 lg:p-20">
          {/* Header Row: Category Pill & Index */}
          <div className="flex items-center justify-between w-full">
            <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#080808]/85 backdrop-blur-md border border-white/10 text-xs font-mono tracking-widest text-[#D5FF40] uppercase shadow-lg">
              <IconComponent size={15} className="text-[#D5FF40]" />
              <span className="font-semibold">{item.category}</span>
              <span className="text-white/20">•</span>
              <span className="text-[#A4A4A4] font-mono">{item.number}</span>
            </div>

            {item.videoUrl && (
              <div className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D5FF40]/10 border border-[#D5FF40]/30 text-[11px] font-mono uppercase text-[#D5FF40] tracking-wider">
                <Play size={11} className="fill-[#D5FF40]" />
                <span>VIDEO PREVIEW</span>
              </div>
            )}
          </div>

          {/* Lower Content: Title, Description & CTA */}
          <div className="max-w-2xl lg:max-w-3xl mt-auto pt-8">
            <h3 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-[#F5F3EF] leading-[1.12] transition-colors duration-300 group-hover:text-white">
              {item.title}
            </h3>

            <p className="mt-4 sm:mt-6 text-base sm:text-lg lg:text-xl text-[#A4A4A4] max-w-2xl leading-[1.8] transition-colors duration-300 group-hover:text-[#F5F3EF]/90">
              {item.description}
            </p>

            {/* CTA Button */}
            <div className="mt-8 sm:mt-12">
              <div className="inline-flex items-center gap-3.5 px-8 py-4.5 rounded-full bg-[#191919]/90 backdrop-blur-md border border-white/15 text-[#F5F3EF] group-hover:border-[#D5FF40] group-hover:text-[#080808] group-hover:bg-[#D5FF40] transition-all duration-300 text-xs sm:text-sm font-mono font-bold tracking-wider uppercase shadow-xl cursor-pointer">
                <span>{item.buttonText}</span>
                <ArrowRight className="w-4 h-4 transform transition-transform duration-300 group-hover:translate-x-1.5" />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export interface DisciplineCardsProps {
  items?: DisciplineItem[];
  className?: string;
}

export function DisciplineCards({
  items = DISCIPLINE_ITEMS,
  className = '',
}: DisciplineCardsProps) {
  return (
    <section
      id="disciplines"
      aria-label="Creative Disciplines"
      className={`relative w-full bg-[#080808] text-[#F5F3EF] py-44 sm:py-60 lg:py-72 px-6 sm:px-10 md:px-16 lg:px-20 overflow-hidden border-t border-white/5 ${className}`}
    >
      <div className="relative max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-10 mb-24 sm:mb-36 pb-12 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D5FF40]" />
              <span className="text-xs sm:text-sm font-mono uppercase tracking-[0.26em] text-[#D5FF40] font-semibold">
                CORE DISCIPLINES
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black font-heading uppercase tracking-tight text-[#F5F3EF]">
              SPECIALIZED EXPERTISE
            </h2>
          </div>
          <p className="text-lg sm:text-xl text-[#A4A4A4] max-w-xl font-light leading-[1.8]">
            Three distinct pillars of craft united by one singular standard of visual excellence.
          </p>
        </div>

        {/* Stacked Interactive Cards with Generous Breathing Room */}
        <div className="space-y-28 sm:space-y-40 lg:space-y-52">
          {items.map((item, index) => (
            <DisciplineCard key={item.number} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default DisciplineCards;
