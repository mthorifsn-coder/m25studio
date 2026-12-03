import { useEffect, useRef, useState } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, Check, ExternalLink, X } from 'lucide-react';
import { SplitText, MaskReveal } from '../../components/animations/SplitText';
import { useTranslation } from '../../hooks/useTranslation';
import { projects, getProjectById } from '../../data/projects';
import type { Project, ProjectCategory } from '../../types';
import { Button } from '../../components/common';
import { Navigation } from '../../components/navigation/Navigation';
import { Footer } from '../../components/common/Footer';

gsap.registerPlugin(ScrollTrigger);

export function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const { t } = useTranslation();
  const pageRef = useRef<HTMLDivElement>(null);
  const [project, setProject] = useState<Project | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showGallery, setShowGallery] = useState(false);
  const galleryImages = project?.gallery || [];

  // Find project and its index
  useEffect(() => {
    if (id) {
      const found = getProjectById(id);
      setProject(found || null);
      if (found) {
        setCurrentIndex(projects.findIndex(p => p.id === found.id));
      }
    }
  }, [id]);

  // Page entrance animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      const headerEl = pageRef.current?.querySelector('.page-header');
      if (headerEl) {
        tl.fromTo(
          headerEl,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
        );
      }

      const revealItems = pageRef.current?.querySelectorAll('.reveal-item');
      if (revealItems && revealItems.length > 0) {
        tl.fromTo(
          revealItems,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1 },
          '-=0.5'
        );
      }

      const heroImage = pageRef.current?.querySelector('.hero-image');
      if (heroImage) {
        tl.fromTo(
          heroImage,
          { opacity: 0, scale: 1.05 },
          { opacity: 1, scale: 1, duration: 1.2, ease: 'power3.out' },
          '-=0.8'
        );
      }

      // Scroll-triggered animations for sections
      gsap.utils.toArray('.section-block').forEach((block: any) => {
        const blockRevealItems = block.querySelectorAll('.reveal-item');
        if (blockRevealItems && blockRevealItems.length > 0) {
          gsap.fromTo(
            blockRevealItems,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: 'power3.out',
              stagger: 0.1,
              scrollTrigger: {
                trigger: block,
                start: 'top 80%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });
    }, pageRef);

    return () => ctx.revert();
  }, [project]);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center p-8">
          <h1 className="heading-2 font-display font-light text-ink mb-4">Project Not Found</h1>
          <Link
            to="/works"
            className="btn inline-block"
          >
            Back to Works
          </Link>
        </div>
      </div>
    );
  }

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

  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  const handleGalleryClick = (index: number) => {
    setCurrentIndex(index);
    setShowGallery(true);
  };

  const closeGallery = () => {
    setShowGallery(false);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      <main
        ref={pageRef}
        id="main-content"
        className="pt-20 lg:pt-24"
        role="main"
      >
        {/* Project Hero */}
        <section className="relative min-h-[70vh] lg:min-h-[80vh] flex items-end overflow-hidden">
          {/* Hero Image */}
          <div className="absolute inset-0 hero-image">
            <div
              className="absolute inset-0 bg-ink/5 flex items-center justify-center"
              style={{
                backgroundImage: `url(${project.thumbnail})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
            </div>
          </div>

          {/* Hero Content */}
          <div className="relative z-10 container pb-16 lg:pb-24 page-header">
            <div className="max-w-4xl">
              {/* Back Link */}
              <motion.div className="reveal-item mb-8">
                <Link
                  to="/works"
                  className="inline-flex items-center gap-2 text-sm font-display font-medium uppercase tracking-wider text-darkgray hover:text-ink transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  {t.projectDetail.backToWorks}
                </Link>
              </motion.div>

              {/* Category & Year */}
              <motion.div className="reveal-item flex flex-wrap items-center gap-4 mb-6">
                <span className="px-3 py-1 text-[10px] font-display font-medium uppercase tracking-wider bg-white/90 backdrop-blur-sm text-ink border border-ink/10">
                  {categoryLabels[project.category]}
                </span>
                <span className="px-3 py-1 text-[10px] font-display font-medium uppercase tracking-wider bg-white/90 backdrop-blur-sm text-ink border border-ink/10">
                  {project.year}
                </span>
              </motion.div>

              {/* Title */}
              <motion.h1 className="reveal-item heading-1 font-display font-light leading-[1.05] tracking-tighter text-white mb-6">
                {project.title}
              </motion.h1>

              {/* Short Description */}
              <motion.p className="reveal-item body-large font-serif italic text-white/90 max-w-2xl">
                {t.language.en === 'en' ? project.shortDescriptionEn : project.shortDescriptionId}
              </motion.p>
            </div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60 animate-bounce"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            aria-hidden="true"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.div>
        </section>

        {/* Project Overview */}
        <section className="section section-block" aria-labelledby="overview-title">
          <div className="container">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
              <div className="lg:col-span-7 lg:col-start-1">
                <MaskReveal delay={0} duration={0.8} direction="left" className="reveal-item mb-8">
                  <h2 id="overview-title" className="heading-2 font-display font-light text-ink">{t.projectDetail.overview}</h2>
                </MaskReveal>
                <MaskReveal delay={0.15} duration={1} direction="left" className="reveal-item">
                  <div className="prose prose-ink max-w-none">
                    <p className="body-large text-darkgray leading-relaxed mb-6">
                      {t.language.en === 'en' ? project.fullDescriptionEn : project.fullDescriptionId}
                    </p>
                  </div>
                </MaskReveal>
              </div>

              <div className="lg:col-span-4 lg:col-start-9">
                {/* Project Meta */}
                <div className="sticky top-32 lg:top-24 space-y-8 reveal-item">
                  <div className="p-6 border border-ink/10 bg-offwhite/50">
                    <h3 className="label font-display tracking-widest text-softgray mb-4">{t.projectDetail.role}</h3>
                    <p className="body text-ink">{t.language.en === 'en' ? project.roleEn : project.roleId}</p>
                  </div>

                  <div className="p-6 border border-ink/10 bg-offwhite/50">
                    <h3 className="label font-display tracking-widest text-softgray mb-4">{t.projectDetail.category}</h3>
                    <p className="body text-ink">{categoryLabels[project.category]}</p>
                  </div>

                  <div className="p-6 border border-ink/10 bg-offwhite/50">
                    <h3 className="label font-display tracking-widest text-softgray mb-4">{t.projectDetail.year}</h3>
                    <p className="body text-ink">{project.year}</p>
                  </div>

                  <div className="p-6 border border-ink/10 bg-offwhite/50">
                    <h3 className="label font-display tracking-widest text-softgray mb-4">{t.projectDetail.toolsUsed}</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.tools.map((tool: string) => (
                        <span
                          key={tool}
                          className="px-3 py-1 text-xs font-display font-medium uppercase tracking-wider bg-white border border-ink/10 text-darkgray"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Objective */}
        <section className="section section-block bg-offwhite/30" aria-labelledby="objective-title">
          <div className="container">
            <MaskReveal delay={0} duration={0.8} direction="left" className="reveal-item mb-8 max-w-3xl">
              <h2 id="objective-title" className="heading-2 font-display font-light text-ink">{t.projectDetail.objective}</h2>
            </MaskReveal>
            <MaskReveal delay={0.15} duration={1} direction="left" className="reveal-item max-w-3xl">
              <p className="body-large text-darkgray leading-relaxed">
                {t.language.en === 'en' ? project.objectiveEn : project.objectiveId}
              </p>
            </MaskReveal>
          </div>
        </section>

        {/* Creative Direction */}
        <section className="section section-block" aria-labelledby="direction-title">
          <div className="container">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
              <div className="lg:col-span-7 lg:col-start-1">
                <MaskReveal delay={0} duration={0.8} direction="left" className="reveal-item mb-8">
                  <h2 id="direction-title" className="heading-2 font-display font-light text-ink">{t.projectDetail.creativeDirection}</h2>
                </MaskReveal>
                <MaskReveal delay={0.15} duration={1} direction="left" className="reveal-item">
                  <p className="body-large text-darkgray leading-relaxed mb-6">
                    {t.language.en === 'en' ? project.creativeDirectionEn : project.creativeDirectionId}
                  </p>
                </MaskReveal>
              </div>

              <div className="lg:col-span-4 lg:col-start-9">
                {/* Process */}
                <div className="sticky top-32 lg:top-24 reveal-item">
                  <div className="p-6 border border-ink/10 bg-offwhite/50">
                    <h3 className="label font-display tracking-widest text-softgray mb-4">{t.projectDetail.process}</h3>
                    <p className="body text-darkgray leading-relaxed">
                      {t.language.en === 'en' ? project.processEn : project.processId}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Visual Showcase */}
        <section className="section section-block" aria-labelledby="showcase-title">
          <div className="container">
            <MaskReveal delay={0} duration={0.8} direction="left" className="reveal-item mb-12 lg:mb-16 max-w-3xl">
              <h2 id="showcase-title" className="heading-2 font-display font-light text-ink">{t.projectDetail.visualShowcase}</h2>
            </MaskReveal>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 reveal-item">
              {galleryImages.map((image: string, index: number) => (
                <div
                  key={image}
                  className="relative aspect-[4/3] overflow-hidden bg-ink/5 cursor-zoom-in group"
                  onClick={() => handleGalleryClick(index)}
                >
                  <MaskReveal
                    delay={0.2 + index * 0.1}
                    duration={1}
                    direction={index % 2 === 0 ? 'left' : 'right'}
                    className="absolute inset-0"
                  >
                    <div
                      className="absolute inset-0 bg-ink/5 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                      style={{
                        backgroundImage: `url(${image})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                      }}
                    />
                  </MaskReveal>
                  <div className="absolute inset-0 flex items-center justify-center bg-ink/60 opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                    <ExternalLink className="w-8 h-8 text-white" aria-hidden="true" />
                  </div>
                </div>
              ))}

              {/* If only thumbnail, show it larger */}
              {galleryImages.length === 0 && (
                <div className="relative aspect-[4/3] overflow-hidden bg-ink/5 lg:col-span-2">
                  <MaskReveal delay={0.2} duration={1} direction="bottom" className="absolute inset-0">
                    <div
                      className="absolute inset-0 bg-ink/5"
                      style={{
                        backgroundImage: `url(${project.thumbnail})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                      }}
                    />
                  </MaskReveal>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Navigation */}
        {(prevProject || nextProject) && (
          <section className="section section-block border-t border-ink/10" aria-label="Project navigation">
            <div className="container">
              <div className="flex flex-col lg:flex-row items-center lg:items-center justify-between gap-8">
                {prevProject ? (
                  <Link
                    to={`/works/${prevProject.id}`}
                    className="flex-1 lg:flex-none group p-6 border border-ink/10 hover:border-ink/30 transition-colors duration-400 text-left"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <motion.div
                        className="w-8 h-8 flex items-center justify-center text-ink group-hover:scale-110 transition-transform duration-300"
                        whileHover={{ x: -4 }}
                      >
                        <ArrowLeft className="w-5 h-5" aria-hidden="true" />
                      </motion.div>
                      <span className="label font-display tracking-widest text-softgray">{t.projectDetail.previousProject}</span>
                    </div>
                    <h3 className="heading-3 font-display font-medium text-ink group-hover:text-ink transition-colors">
                      {prevProject.title}
                    </h3>
                    <p className="body-small text-softgray mt-1">{categoryLabels[prevProject.category]} · {prevProject.year}</p>
                  </Link>
                ) : (
                  <div className="flex-1 lg:flex-none" />
                )}

                {nextProject ? (
                  <Link
                    to={`/works/${nextProject.id}`}
                    className="flex-1 lg:flex-none group p-6 border border-ink/10 hover:border-ink/30 transition-colors duration-400 text-right"
                  >
                    <div className="flex items-center justify-end gap-3 mb-3">
                      <span className="label font-display tracking-widest text-softgray">{t.projectDetail.nextProject}</span>
                      <motion.div
                        className="w-8 h-8 flex items-center justify-center text-ink group-hover:scale-110 transition-transform duration-300"
                        whileHover={{ x: 4 }}
                      >
                        <ArrowRight className="w-5 h-5" aria-hidden="true" />
                      </motion.div>
                    </div>
                    <h3 className="heading-3 font-display font-medium text-ink group-hover:text-ink transition-colors">
                      {nextProject.title}
                    </h3>
                    <p className="body-small text-softgray mt-1">{categoryLabels[nextProject.category]} · {nextProject.year}</p>
                  </Link>
                ) : (
                  <div className="flex-1 lg:flex-none" />
                )}
              </div>
            </div>
          </section>
        )}

        {/* Back to Works CTA */}
        <section className="section section-block bg-ink" aria-labelledby="cta-title">
          <div className="container text-center">
            <MaskReveal delay={0} duration={0.8} direction="left" className="reveal-item mb-8">
              <h2 id="cta-title" className="heading-2 font-display font-light text-white">Explore More Work</h2>
            </MaskReveal>
            <MaskReveal delay={0.15} duration={1} direction="left" className="reveal-item">
              <Link
                to="/works"
                className="btn btn-outline magnetic inline-flex items-center gap-2"
              >
                <span>{t.projectDetail.backToWorks}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </MaskReveal>
          </div>
        </section>
      </main>

      <Footer />

      {/* Gallery Modal */}
      <AnimatePresence>
        {showGallery && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/95 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeGallery}
            role="dialog"
            aria-modal="true"
            aria-label="Project gallery"
          >
            <motion.div
              className="relative max-w-5xl max-h-[90vh] w-full mx-4"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={closeGallery}
                className="absolute -top-14 right-0 z-10 w-12 h-12 flex items-center justify-center text-white/60 hover:text-white transition-colors"
                aria-label="Close gallery"
              >
                <X className="w-6 h-6" aria-hidden="true" />
              </button>

              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={galleryImages[currentIndex]}
                  alt={`${project.title} - Image ${currentIndex + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Navigation */}
              {galleryImages.length > 1 && (
                <>
                  <button
                    onClick={() => setCurrentIndex((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1))}
                    className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 w-12 h-12 flex items-center justify-center bg-white/10 hover:bg-white/20 text-white transition-colors backdrop-blur-sm"
                    aria-label="Previous image"
                  >
                    <ArrowLeft className="w-6 h-6" aria-hidden="true" />
                  </button>
                  <button
                    onClick={() => setCurrentIndex((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1))}
                    className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 w-12 h-12 flex items-center justify-center bg-white/10 hover:bg-white/20 text-white transition-colors backdrop-blur-sm"
                    aria-label="Next image"
                  >
                    <ArrowRight className="w-6 h-6" aria-hidden="true" />
                  </button>
                </>
              )}

              {/* Counter */}
              {galleryImages.length > 1 && (
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60 text-sm font-display tracking-wider">
                  {currentIndex + 1} / {galleryImages.length}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}