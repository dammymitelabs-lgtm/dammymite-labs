import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  MousePointerClick,
  X,
} from 'lucide-react';
import {
  categories,
  portfolioSectionConfig,
  projects,
  type CategoryFilter,
  type PortfolioProject,
} from '../data/portfolio';

/** How many cards to reveal before the "Load more" button. */
const INITIAL_VISIBLE = 16;
const LOAD_STEP = 16;

function CategoryPill({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/15 bg-[#05070D]/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#00C8F5] backdrop-blur-sm">
      {label}
    </span>
  );
}

function BrowserChrome({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-white/[0.07] bg-white/[0.04] px-3 py-2">
      <span className="h-2 w-2 rounded-full bg-[#FF5F57]/80" />
      <span className="h-2 w-2 rounded-full bg-[#FEBC2E]/80" />
      <span className="h-2 w-2 rounded-full bg-[#28C840]/80" />
      <span className="ml-2 truncate rounded-md bg-white/[0.06] px-2 py-0.5 text-[9px] font-medium uppercase tracking-widest text-white/40">
        {label}
      </span>
    </div>
  );
}

interface ProjectCardProps {
  project: PortfolioProject;
  index: number;
  onOpen: (project: PortfolioProject) => void;
}

function ProjectCard({ project, index, onOpen }: ProjectCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.03, 0.3), ease: 'easeOut' }}
      className="group relative"
    >
      <button
        type="button"
        onClick={() => onOpen(project)}
        aria-label={`Open ${project.title} project preview`}
        className="block w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#0C1530] to-[#070C1A] text-left shadow-[0_10px_40px_-18px_rgba(0,0,0,0.8)] outline-none transition-all duration-300 hover:-translate-y-1 hover:border-[#087BFF]/60 hover:shadow-[0_24px_60px_-20px_rgba(8,123,255,0.45)] focus-visible:border-[#00C8F5] focus-visible:ring-2 focus-visible:ring-[#00C8F5]/60"
      >
        <BrowserChrome label={project.tagline} />

        {/* Screenshot frame — slowly pans to the bottom of the page on hover */}
        <div className="relative aspect-[4/5] overflow-hidden bg-[#0A0F1F]">
          <img
            src={project.thumb}
            alt={`${project.title} — ${project.tagline}`}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full scale-[1.01] object-cover object-top transition-all duration-[2500ms] ease-in-out group-hover:scale-[1.04] group-hover:[object-position:50%_100%]"
          />

          {/* Bottom fade so the caption stays readable */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#05070D] via-[#05070D]/55 to-transparent" />

          <div className="absolute left-3 top-3">
            <CategoryPill label={project.category} />
          </div>

          {/* Hover call-to-action */}
          <div className="absolute inset-0 flex items-center justify-center bg-[#05070D]/0 opacity-0 transition-all duration-300 group-hover:bg-[#05070D]/35 group-hover:opacity-100">
            <span className="flex items-center gap-2 rounded-full bg-gradient-to-r from-[#087BFF] to-[#00C8F5] px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-[#087BFF]/40">
              <MousePointerClick className="h-3.5 w-3.5" />
              View project
            </span>
          </div>

          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3.5">
            <div className="min-w-0">
              <h3 className="truncate text-sm font-bold text-white sm:text-[15px]">
                {project.title}
              </h3>
              <p className="mt-0.5 truncate text-[11px] text-white/50">{project.tagline}</p>
            </div>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white/80 transition-all duration-300 group-hover:border-[#00C8F5]/60 group-hover:bg-[#00C8F5] group-hover:text-[#05070D]">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </button>
    </motion.article>
  );
}

interface ViewerProps {
  project: PortfolioProject;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

function ProjectViewer({ project, onClose, onPrev, onNext }: ViewerProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [project.id]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#02040A]/85 p-3 backdrop-blur-md sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} project preview`}
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#080D1A] shadow-2xl shadow-black/60 lg:flex-row"
      >
        {/* Screenshot panel */}
        <div className="relative flex min-h-0 flex-1 flex-col border-b border-white/10 bg-[#0A0F1F] lg:border-b-0 lg:border-r">
          <BrowserChrome label={project.title} />
          <div
            ref={scrollRef}
            className="min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-width:thin] [scrollbar-color:#1E3A5F_transparent]"
          >
            <img
              src={project.image}
              alt={`${project.title} full page screenshot`}
              className="block h-auto w-full"
            />
          </div>
        </div>

        {/* Details panel */}
        <div className="relative flex w-full shrink-0 flex-col justify-between gap-6 bg-gradient-to-b from-[#0C1530] to-[#070C1A] p-5 sm:p-7 lg:w-[340px]">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-colors hover:border-white/25 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>

          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#00C8F5]">
              Project {String(project.id).padStart(2, '0')} / {projects.length}
            </span>
            <h3 className="mt-3 pr-10 font-family-[Space_Grotesk],sans-serif text-2xl font-bold leading-tight text-white sm:text-3xl">
              {project.title}
            </h3>
            <p className="mt-1.5 text-sm text-white/55">{project.tagline}</p>

            <div className="mt-5 space-y-3 border-t border-white/10 pt-5 text-sm">
              <div className="flex items-center justify-between gap-4">
                <span className="text-white/40">Category</span>
                <span className="font-medium text-white/85">{project.category}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-white/40">Deliverables</span>
                <span className="font-medium text-white/85">Design · Development</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-white/40">Stack</span>
                <span className="font-medium text-white/85">React · Tailwind</span>
              </div>
            </div>

            <p className="mt-5 text-[13px] leading-relaxed text-white/45">
              Scroll the preview to explore the full page — every section was designed and
              developed by DAMMYMITE LABS.
            </p>
          </div>

          <div className="space-y-4">
            <a
              href="#contact"
              onClick={onClose}
              className="group flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#087BFF] to-[#00C8F5] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#087BFF]/30 transition-all hover:shadow-[#00C8F5]/40"
            >
              Build something like this
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={onPrev}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white/70 transition-colors hover:border-white/25 hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </button>
              <button
                type="button"
                onClick={onNext}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white/70 transition-colors hover:border-white/25 hover:text-white"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Portfolio() {
  const [filter, setFilter] = useState<CategoryFilter>('All');
  const [visible, setVisible] = useState(INITIAL_VISIBLE);
  const [active, setActive] = useState<PortfolioProject | null>(null);

  const counts = useMemo(() => {
    const map = new Map<CategoryFilter, number>([['All', projects.length]]);
    for (const category of categories) {
      if (category === 'All') continue;
      map.set(category, projects.filter((p) => p.category === category).length);
    }
    return map;
  }, []);

  const filtered = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );

  const shown = filtered.slice(0, visible);
  const hasMore = visible < filtered.length;

  const selectFilter = (category: CategoryFilter) => {
    setFilter(category);
    setVisible(INITIAL_VISIBLE);
  };

  const openProject = useCallback((project: PortfolioProject) => setActive(project), []);
  const closeProject = useCallback(() => setActive(null), []);

  const stepProject = useCallback(
    (direction: 1 | -1) => {
      setActive((current) => {
        if (!current) return current;
        const list = filter === 'All' ? projects : projects.filter((p) => p.category === filter);
        const idx = list.findIndex((p) => p.id === current.id);
        if (idx === -1) return current;
        return list[(idx + direction + list.length) % list.length];
      });
    },
    [filter],
  );

  /* Lock page scroll + keyboard navigation while the viewer is open */
  useEffect(() => {
    if (!active) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeProject();
      if (e.key === 'ArrowLeft') stepProject(-1);
      if (e.key === 'ArrowRight') stepProject(1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = original;
      window.removeEventListener('keydown', onKey);
    };
  }, [active, closeProject, stepProject]);

  return (
    <section id="portfolio" className="relative overflow-hidden py-20 sm:py-28">
      {/* Ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#087BFF]/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#087BFF]/30 bg-[#087BFF]/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-[#00C8F5]">
              <Layers className="h-3.5 w-3.5" />
              {portfolioSectionConfig.eyebrow}
            </span>
            <h2 className="mt-5 font-family-[Space_Grotesk],sans-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {portfolioSectionConfig.heading}
            </h2>
            <p className="mt-4 text-base text-white/55 sm:text-lg">
              {portfolioSectionConfig.subtitle}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4"
          >
            <span className="font-family-[Space_Grotesk],sans-serif bg-gradient-to-r from-[#087BFF] to-[#00C8F5] bg-clip-text text-3xl font-bold text-transparent">
              {projects.length}
            </span>
            <span className="text-xs leading-tight text-white/50">
              live projects
              <br />
              in the gallery
            </span>
          </motion.div>
        </div>

        {/* Category filters */}
        <div className="mt-10 flex flex-wrap gap-2">
          {categories.map((category) => {
            const isActive = filter === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => selectFilter(category)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? 'border-transparent bg-gradient-to-r from-[#087BFF] to-[#00C8F5] text-white shadow-lg shadow-[#087BFF]/30'
                    : 'border-white/10 bg-white/[0.03] text-white/60 hover:border-[#087BFF]/40 hover:text-white'
                }`}
              >
                {category}
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    isActive ? 'bg-white/20 text-white' : 'bg-white/5 text-white/40'
                  }`}
                >
                  {counts.get(category) ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        {/* Gallery grid */}
        <motion.div
          layout
          className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {shown.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} onOpen={openProject} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <p className="mt-16 text-center text-sm text-white/40">
            No projects in this category yet — check back soon.
          </p>
        )}

        {hasMore && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setVisible((v) => v + LOAD_STEP)}
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white/80 transition-all hover:border-[#087BFF]/50 hover:bg-[#087BFF]/10 hover:text-white"
            >
              Load more work
              <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] text-white/60 group-hover:bg-[#087BFF]/30 group-hover:text-white">
                +{Math.min(LOAD_STEP, filtered.length - visible)}
              </span>
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {active && (
          <ProjectViewer
            project={active}
            onClose={closeProject}
            onPrev={() => stepProject(-1)}
            onNext={() => stepProject(1)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
