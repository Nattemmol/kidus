import { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getProjectBySlug, getAdjacentProjects, getCategoryLabel } from '../../data/projects';
import { LightboxModal, type LightboxImage } from './LightboxModal';
import { ProjectNavigation } from './ProjectNavigation';

export function ProjectDetailPage() {
  const { slug } = useParams<{ category: string; slug: string }>();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  const project = useMemo(() => (slug ? getProjectBySlug(slug) : undefined), [slug]);
  const adjacent = useMemo(
    () => (slug ? getAdjacentProjects(slug) : { prev: null, next: null }),
    [slug]
  );

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const imageMedia = useMemo(() => {
    if (!project) return [];
    const fromGallery = (project.gallery || []).filter((m) => m.type === 'image');
    if (fromGallery.length > 0) return fromGallery;
    return [{ type: 'image' as const, src: project.coverImage, alt: project.title }];
  }, [project]);

  const lightboxImages: LightboxImage[] = useMemo(
    () =>
      imageMedia.map((m) => ({
        src: m.src,
        alt: m.alt || project?.title || '',
      })),
    [imageMedia, project]
  );

  if (!project) {
    return (
      <div className="min-h-[85vh] flex flex-col items-center justify-center px-6 py-24 text-center">
        <div className="max-w-md mx-auto">
          <h1 className="text-4xl sm:text-5xl font-heading font-black text-[#F5F3EF] mb-6">
            Project Not Found
          </h1>
          <Link
            to="/#disciplines"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#191919] border border-[#D5FF40]/30 text-[#F5F3EF] hover:border-[#D5FF40] hover:text-[#D5FF40] transition-all duration-300 font-semibold text-sm tracking-wider uppercase"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#080808] text-[#F5F3EF] overflow-hidden">
      <LightboxModal
        images={lightboxImages}
        currentIndex={activeImageIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={setActiveImageIndex}
      />

      <article className="max-w-[1536px] mx-auto px-6 sm:px-10 lg:px-16 pt-32 sm:pt-40 pb-28">
        <div className="space-y-16 sm:space-y-24">
          {/* Top Bar: Back + Category Label */}
          <div className="flex flex-wrap items-center justify-between gap-6 pb-6 border-b border-white/10">
            <Link
              to="/#disciplines"
              className="group inline-flex items-center gap-2.5 text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#A4A4A4] hover:text-[#D5FF40] transition-colors"
            >
              <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
              <span>Back</span>
            </Link>

            <span className="text-xs font-mono tracking-widest text-[#D5FF40] uppercase font-bold">
              {getCategoryLabel(project.category)}
            </span>
          </div>

          {/* Title Only */}
          <header>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black font-heading tracking-tight uppercase text-[#F5F3EF] leading-[1.05]">
              {project.title}
            </h1>
          </header>

          {/* Clean Media Display (Zero Text Overlays or Extra Text) */}
          {project.category === 'video-editing' && project.videoUrl ? (
            <div className="w-full rounded-3xl bg-[#111111] border border-white/10 p-4 sm:p-6 shadow-2xl">
              <video
                src={project.videoUrl}
                poster={project.videoPoster || project.coverImage}
                controls
                playsInline
                preload="metadata"
                className="w-full min-h-[340px] sm:min-h-[480px] max-h-[864px] rounded-2xl bg-black object-contain"
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
              {imageMedia.map((media, idx) => (
                <button
                  key={`${media.src}-${idx}`}
                  type="button"
                  onClick={() => {
                    setActiveImageIndex(idx);
                    setLightboxOpen(true);
                  }}
                  aria-label={project.title}
                  className="group w-full rounded-2xl bg-[#111111] border border-white/10 hover:border-[#D5FF40]/70 transition-all duration-300 p-3 sm:p-4 cursor-pointer shadow-xl"
                >
                  <div
                    className={`w-full ${
                      project.category === 'graphic-design'
                        ? 'aspect-[3/4]'
                        : 'aspect-[4/5]'
                    } rounded-xl bg-[#080808] overflow-hidden flex items-center justify-center`}
                  >
                    <img
                      src={media.src}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Prev / Next Navigation */}
          <div className="pt-12 border-t border-white/10">
            <ProjectNavigation prev={adjacent.prev} next={adjacent.next} />
          </div>
        </div>
      </article>
    </div>
  );
}

export default ProjectDetailPage;
