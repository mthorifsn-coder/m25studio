import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { MousePointer2, MapPin } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText, MaskReveal } from '../../components/animations/SplitText';
import { useTranslation } from '../../hooks/useTranslation';
import { Link } from '../../components/common';

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const { t } = useTranslation();
  const heroRef = useRef<HTMLElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Scroll indicator animation
      gsap.to(scrollIndicatorRef.current, {
        y: 10,
        opacity: 0.4,
        duration: 1.5,
        ease: 'power2.inOut',
        repeat: -1,
        yoyo: true,
      });

      // Parallax effect on scroll
      gsap.to('.hero-bg', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });

      // Fade out hero content on scroll
      gsap.to('.hero-content', {
        opacity: 0,
        y: -50,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleScrollDown = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Background Layer */}
      <div className="absolute inset-0 hero-bg">
        <div className="absolute inset-0 bg-gradient-to-b from-offwhite via-white to-offwhite" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-ink/5 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-ink/5 to-transparent" />
      </div>

      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cpath d='M0 0h60v60H0V0z'/%3E%3Cpath d='M0 0h1v60H0V0zm59 0h1v60H59V0zM0 0v1h60V0H0zm0 59v1h60v-1H0z' stroke='%23111' strokeWidth='0.5'/%3E%3C/g%3E%3C/svg%3E")`,
        backgroundSize: '60px 60px',
      }} />

      {/* Main Content */}
      <div className="relative z-10 container hero-content px-6">
        <div className="max-w-6xl mx-auto">
          {/* Brand & Positioning */}
          <div className="mb-8 lg:mb-12">
            <MaskReveal delay={0.2} duration={1} direction="left">
              <p className="label font-display tracking-widest text-softgray mb-4">
                {t.hero.brand} {t.hero.positioning}
              </p>
            </MaskReveal>
          </div>

          {/* Main Headline */}
          <div className="mb-10 lg:mb-16">
            <SplitText
              text={t.hero.headline}
              tag="h1"
              className="heading-1 font-display font-light leading-[1.05] tracking-tighter text-ink"
              splitBy="lines"
              delay={0.4}
              duration={1}
              stagger={0.15}
              from={{ opacity: 0, y: 50, rotateX: 15 }}
              to={{ opacity: 1, y: 0, rotateX: 0 }}
            />
          </div>

          {/* Supporting Text */}
          <div className="max-w-2xl mb-12 lg:mb-16">
            <MaskReveal delay={0.8} duration={1} direction="left">
              <p className="body-large font-serif italic text-darkgray leading-relaxed">
                {t.hero.supporting}
              </p>
            </MaskReveal>
          </div>

          {/* CTA & Scroll Indicator */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <Link
              href="/works"
              onClick={(e) => {
                e.preventDefault();
                const worksSection = document.getElementById('works');
                if (worksSection) {
                  worksSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
              className="btn magnetic group"
              underline={false}
            >
              <span className="relative z-10">{t.hero.cta}</span>
              <motion.span
                className="absolute inset-0 bg-ink -translate-x-full group-hover:translate-x-0 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{ zIndex: 0 }}
              />
              <MousePointer2 className="relative z-10 w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>

            <button
              onClick={handleScrollDown}
              className="flex flex-col items-center gap-3 text-softgray hover:text-ink transition-colors group"
              aria-label={t.hero.scrollIndicator}
            >
              <span className="label tracking-widest">{t.hero.scrollIndicator}</span>
              <motion.div
                ref={scrollIndicatorRef}
                className="w-[1px] h-16 bg-ink/30 relative overflow-hidden"
              >
                <motion.div
                  className="absolute top-0 left-0 w-full h-1/3 bg-ink"
                  animate={{ y: ['0%', '100%'] }}
                  transition={{ duration: 1.5, ease: 'easeInOut', repeat: Infinity }}
                />
              </motion.div>
            </button>
          </div>

          {/* Bottom Info */}
          <div className="absolute bottom-10 left-6 right-6 lg:static lg:bottom-0 lg:mt-20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 lg:px-0">
            <div className="flex items-center gap-3 text-softgray">
              <MapPin className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
              <span className="body-small font-medium">{t.hero.location}</span>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-softgray">
              <span className="body-small font-medium">{t.hero.disciplines}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll progress indicator */}
      <div className="fixed bottom-0 left-0 right-0 h-[2px] bg-ink/10 z-40 lg:hidden">
        <motion.div
          className="h-full bg-ink origin-left"
          animate={{ scaleX: [0, 1] }}
          transition={{ duration: 0.1 }}
          style={{ transformOrigin: 'left center' }}
        />
      </div>
    </section>
  );
}