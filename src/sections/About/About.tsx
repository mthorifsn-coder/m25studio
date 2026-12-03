import { useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MaskReveal } from '../../components/animations/SplitText';
import { useTranslation } from '../../hooks/useTranslation';

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image parallax
      gsap.to(imageRef.current, {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });

      // Content reveal
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current.querySelectorAll('.reveal-item'),
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            stagger: 0.15,
            scrollTrigger: {
              trigger: contentRef.current,
              start: 'top 80%',
              end: 'bottom 60%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="section relative overflow-hidden"
      aria-labelledby="about-title"
    >
      <div className="container relative">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Image Column - Left on desktop, full width on mobile */}
          <div className="lg:col-span-5 lg:col-start-1 order-2 lg:order-1 relative">
            <MaskReveal delay={0.2} duration={1.2} direction="bottom" className="relative">
              <div
                ref={imageRef}
                className="aspect-[3/4] lg:aspect-[4/5] relative overflow-hidden bg-ink/5"
                style={{
                  borderRadius: '0',
                }}
              >
                {/* Placeholder for profile image */}
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-ink/5 to-ink/10">
                  <div className="text-center p-8">
                    <div className="w-24 h-24 mx-auto mb-6 border border-ink/20 rounded-none flex items-center justify-center">
                      <svg className="w-12 h-12 text-ink/30" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <p className="label text-ink/40 tracking-widest">Profile Image</p>
                    <p className="body-small text-ink/20 mt-2 max-w-xs mx-auto">Add your professional photo here</p>
                  </div>
                </div>

                {/* Decorative accent lines */}
                <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-ink/20 pointer-events-none" />
                <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-ink/20 pointer-events-none" />
              </div>
            </MaskReveal>

            {/* Floating accent element */}
            <motion.div
              className="absolute -bottom-8 -left-8 lg:-bottom-12 lg:-left-12 w-32 h-32 border border-ink/10 bg-white/50 backdrop-blur-sm"
              animate={{ rotate: [0, 2, 0, -2, 0], x: [0, 5, 0, -5, 0], y: [0, -5, 0, 5, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              style={{ borderRadius: '0' }}
              aria-hidden="true"
            />
          </div>

          {/* Content Column - Right on desktop */}
          <div
            ref={contentRef}
            className="lg:col-span-6 lg:col-start-8 order-1 lg:order-2 pt-12 lg:pt-0"
          >
            {/* Section Label */}
            <MaskReveal delay={0} duration={0.8} direction="left" className="reveal-item">
              <p className="label font-display tracking-widest text-softgray mb-6">{t.about.title}</p>
            </MaskReveal>

            {/* Intro */}
            <MaskReveal delay={0.2} duration={1} direction="left" className="reveal-item">
              <p className="heading-3 font-display font-light leading-tight text-ink mb-10 max-w-xl">
                {t.about.intro}
              </p>
            </MaskReveal>

            {/* Philosophy */}
            <div className="space-y-8 mb-16">
              <MaskReveal delay={0.4} duration={1} direction="left" className="reveal-item">
                <h3 className="heading-3 font-display font-medium text-ink mb-4">{t.about.philosophy.split('.')[0]}</h3>
                <p className="body-large text-darkgray leading-relaxed max-w-xl">
                  {t.about.philosophy}
                </p>
              </MaskReveal>

              <MaskReveal delay={0.55} duration={1} direction="left" className="reveal-item">
                <h3 className="heading-3 font-display font-medium text-ink mb-4">{t.about.journey.split('.')[0]}</h3>
                <p className="body-large text-darkgray leading-relaxed max-w-xl">
                  {t.about.journey}
                </p>
              </MaskReveal>

              <MaskReveal delay={0.7} duration={1} direction="left" className="reveal-item">
                <h3 className="heading-3 font-display font-medium text-ink mb-4">{t.about.approach.split('.')[0]}</h3>
                <p className="body-large text-darkgray leading-relaxed max-w-xl">
                  {t.about.approach}
                </p>
              </MaskReveal>
            </div>

            {/* Divider */}
            <div className="reveal-item" style={{ opacity: 0 }}>
              <motion.div
                className="w-24 h-[1px] bg-ink"
                initial={{ scaleX: 0, originX: 'right' }}
                animate={{ scaleX: 1, originX: 'left' }}
                transition={{ delay: 0.85, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>

            {/* Skills / Disciplines */}
            <div className="mt-10 grid grid-cols-2 gap-4 lg:gap-6">
              {[
                'UI/UX Design',
                'Graphic Design',
                'Web Development',
                'Video Editing',
                'Motion Graphics',
                'Creative Direction',
              ].map((skill, index) => (
                <motion.div
                  key={skill}
                  className="reveal-item group relative px-4 py-3 border border-ink/10 hover:border-ink/30 transition-colors duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.95 + index * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="body-small font-medium text-ink group-hover:text-ink transition-colors">{skill}</p>
                  <motion.div
                    className="absolute bottom-0 left-0 h-[1px] bg-ink origin-right scale-x-0 group-hover:scale-x-100 group-hover:origin-left transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}