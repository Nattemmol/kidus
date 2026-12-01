import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Project } from '../../types';
import { getCategoryLabel } from '../../data/projects';

interface ProjectNavigationProps {
  prev: Project | null;
  next: Project | null;
}

export function ProjectNavigation({ prev, next }: ProjectNavigationProps) {
  if (!prev && !next) return null;

  return (
    <nav
      aria-label="Project pagination"
      className="w-full border-t border-white/10 mt-20 pt-12 pb-16"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {/* Previous Project */}
        <div className="flex flex-col items-start justify-center">
          {prev ? (
            <Link
              to={`/work/${prev.category}/${prev.slug}`}
              className="group relative flex flex-col items-start p-6 -m-6 rounded-xl hover:bg-[#111111]/80 transition-all duration-300 w-full"
            >
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#A4A4A4] group-hover:text-[#D5FF40] transition-colors duration-300 font-semibold mb-3">
                <motion.span
                  className="inline-flex items-center"
                  initial={false}
                  whileHover={{ x: -4 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                >
                  <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1.5" />
                </motion.span>
                <span>PREVIOUS PROJECT</span>
              </div>

              <h4 className="text-xl sm:text-2xl lg:text-3xl font-heading font-bold text-[#F5F3EF] group-hover:text-white transition-colors duration-300 line-clamp-2">
                {prev.title}
              </h4>

              <span className="mt-2 text-xs uppercase tracking-wider text-[#A4A4A4]/80 group-hover:text-[#D5FF40]/90 transition-colors duration-300">
                {getCategoryLabel(prev.category)}
              </span>
            </Link>
          ) : (
            <div className="hidden md:block" aria-hidden="true" />
          )}
        </div>

        {/* Next Project */}
        <div className="flex flex-col items-start md:items-end justify-center">
          {next ? (
            <Link
              to={`/work/${next.category}/${next.slug}`}
              className="group relative flex flex-col items-start md:items-end p-6 -m-6 rounded-xl hover:bg-[#111111]/80 transition-all duration-300 w-full md:text-right"
            >
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#A4A4A4] group-hover:text-[#D5FF40] transition-colors duration-300 font-semibold mb-3">
                <span>NEXT PROJECT</span>
                <motion.span
                  className="inline-flex items-center"
                  initial={false}
                  whileHover={{ x: 4 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                >
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </motion.span>
              </div>

              <h4 className="text-xl sm:text-2xl lg:text-3xl font-heading font-bold text-[#F5F3EF] group-hover:text-white transition-colors duration-300 line-clamp-2">
                {next.title}
              </h4>

              <span className="mt-2 text-xs uppercase tracking-wider text-[#A4A4A4]/80 group-hover:text-[#D5FF40]/90 transition-colors duration-300">
                {getCategoryLabel(next.category)}
              </span>
            </Link>
          ) : (
            <div className="hidden md:block" aria-hidden="true" />
          )}
        </div>
      </div>
    </nav>
  );
}
