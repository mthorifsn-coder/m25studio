import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from '../../components/common';
import { MaskReveal } from '../../components/animations/SplitText';
import { useTranslation } from '../../hooks/useTranslation';
import { projects, getAllCategories, type ProjectCategory } from '../../data/projects';
import type { Project } from '../../types';

gsap.registerPlugin(ScrollTrigger);

interface ProjectCardProps {
  project: Project;
  index: number;
  t: ReturnType<typeof useTranslation>['t'];
}

function ProjectCard({ project, index, t }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: cardRef.current,
        start: 'top 85%',
        end: 'bottom 60%',
        onEnter: () => {
          gsap.fromTo(
            cardRef.current,
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: index * 0.08 }
          );
        },
        onEnterBack: () => {
          gsap.fromTo(
            cardRef.current,
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: index * 0.08 }
          );
        },
        once: true,
      });
    }, cardRef);

    return () => ctx.revert();
  }, [index]);

  const categoryLabels: Record<ProjectCategory, string> = {
    uiux: t.works.categories.uiux,
    graphic: t.works.categories.graphic,
    web: t.works.categories.web,
    video: t.works.categories.video,
    motion: t.works.categories.motion,
    foodbeverage: t.works.categories.foodbeverage,
    automotive: t.works.categories.automotive,
    productcommercial: t.works.categories.productcommercial,
  };

  return (
    <motion.div
      ref={cardRef}
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link
        href={`/works/${project.id}`}
        className="block"
        underline={false}
      >
        {/* Thumbnail */}
        <div className="relative aspect-[4/3] lg:aspect-[3/2] overflow-hidden bg-ink/5">
          <MaskReveal
            delay={0.2}
            duration={1}
            direction={index % 2 === 0 ? 'left' : 'right'}
            className="absolute inset-0"
          >
            <div
              className="absolute inset-0 bg-ink/5 flex items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              style={{
                backgroundImage: `url(${project.thumbnail})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          </MaskReveal>

          {/* Category Badge */}
          <div className="absolute top-4 left-4 z-10">
            <motion.span
              className="px-3 py-1 text-[10px] font-display font-medium uppercase tracking-wider bg-white/90 backdrop-blur-sm text-ink border border-ink/10"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.08, duration: 0.4 }}
            >
              {categoryLabels[project.category]}
            </motion.span>
          </div>

          {/* Year Badge */}
          <div className="absolute top-4 right-4 z-10">
            <motion.span
              className="px-3 py-1 text-[10px] font-display font-medium uppercase tracking-wider bg-white/90 backdrop-blur-sm text-ink border border-ink/10"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65 + index * 0.08, duration: 0.4 }}
            >
              {project.year}
            </motion.span>
          </div>

          {/* View Project Overlay */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center bg-ink/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
          >
            <motion.div
              className="px-6 py-3 border border-white text-white font-display text-sm font-medium uppercase tracking-wider"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.3 }}
            >
              {t.works.viewProject}
            </motion.div>
          </motion.div>
        </div>

        {/* Project Info */}
        <div className="mt-5 space-y-2">
          <motion.h3
            className="heading-3 font-display font-medium text-ink group-hover:text-ink transition-colors"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 + index * 0.08, duration: 0.5 }}
          >
            {project.title}
          </motion.h3>
          <motion.p
            className="body-small text-softgray"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75 + index * 0.08, duration: 0.5 }}
          >
            {categoryLabels[project.category]}
          </motion.p>
        </div>
      </Link>
    </motion.div>
  );
}

type CategoryFilter = 'all' | ProjectCategory | 'original';

export function Works() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [filteredProjects, setFilteredProjects] = useState<Project[]>(projects);

  const categories = getAllCategories();

  const categoryLabels: Record<CategoryFilter, string> = {
    all: t.works.categories.all,
    uiux: t.works.categories.uiux,
    graphic: t.works.categories.graphic,
    web: t.works.categories.web,
    video: t.works.categories.video,
    motion: t.works.categories.motion,
    foodbeverage: t.works.categories.foodbeverage,
    automotive: t.works.categories.automotive,
    productcommercial: t.works.categories.productcommercial,
    original: 'Original Works',
  };

  useEffect(() => {
    let filtered = projects;
    if (activeCategory === 'original') {
      filtered = projects.filter(p => ['uiux', 'graphic', 'web', 'video', 'motion'].includes(p.category));
    } else if (activeCategory !== 'all') {
      filtered = projects.filter(p => p.category === activeCategory);
    }
    setFilteredProjects(filtered);
  }, [activeCategory]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 70%',
        onEnter: () => {
          if (gridRef.current) {
            gsap.fromTo(
              gridRef.current.children,
              { opacity: 0, y: 40 },
              {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: 'power3.out',
                stagger: 0.08,
              }
            );
          }
        },
        once: true,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [filteredProjects.length]);

  return (
    <section
      ref={sectionRef}
      id="works"
      className="section relative overflow-hidden"
      aria-labelledby="works-title"
    >
      <div className="container">
        {/* Section Header */}
        <div className="mb-16 lg:mb-20">
          <MaskReveal delay={0} duration={0.8} direction="left" className="mb-6">
            <p className="label font-display tracking-widest text-softgray">{t.works.title}</p>
          </MaskReveal>
          <MaskReveal delay={0.15} duration={1} direction="left">
            <p className="body-large text-darkgray max-w-2xl">{t.works.subtitle}</p>
          </MaskReveal>
        </div>

        {/* Category Filter */}
        <div className="mb-12 lg:mb-16">
          <div
            className="flex flex-wrap items-center gap-3 lg:gap-4"
            role="tablist"
            aria-label="Project categories"
          >
            {['all', 'original', ...categories].map((category, index) => (
              <button
                key={category}
                role="tab"
                aria-selected={activeCategory === category}
                aria-controls="projects-grid"
                onClick={() => setActiveCategory(category as CategoryFilter)}
                className={`px-4 py-2 text-sm font-display font-medium uppercase tracking-wider transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  activeCategory === category
                    ? 'bg-ink text-white'
                    : 'bg-transparent text-darkgray hover:text-ink hover:bg-offwhite border border-ink/10'
                }`}
              >
                {categoryLabels[category as CategoryFilter]}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            ref={gridRef}
            id="projects-grid"
            role="tabpanel"
            aria-label={`${categoryLabels[activeCategory]} projects`}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} t={t} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* View All Projects Link */}
        <div className="mt-16 lg:mt-20 text-center">
          <MaskReveal delay={0.2} duration={0.8} direction="left">
            <Link
              href="/works"
              className="btn btn-secondary magnetic inline-flex items-center gap-2"
              underline={false}
            >
              View All Projects
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </MaskReveal>
        </div>
      </div>
    </section>
  );
}