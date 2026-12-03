import { useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MaskReveal } from '../../components/animations/SplitText';
import { useTranslation } from '../../hooks/useTranslation';

gsap.registerPlugin(ScrollTrigger);

interface ExpertiseItemProps {
  title: string;
  description: string;
  index: number;
  icon: React.ReactNode;
}

function ExpertiseItem({ title, description, index, icon }: ExpertiseItemProps) {
  const itemRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: itemRef.current,
        start: 'top 85%',
        onEnter: () => {
          if (itemRef.current) {
            gsap.fromTo(
              itemRef.current,
              { opacity: 0, y: 30 },
              { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: index * 0.1 }
            );
          }
        },
        onEnterBack: () => {
          if (itemRef.current) {
            gsap.fromTo(
              itemRef.current,
              { opacity: 0, y: 30 },
              { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: index * 0.1 }
            );
          }
        },
        once: true,
      });
    }, itemRef);

    return () => ctx.revert();
  }, [index]);

  return (
    <div
      ref={itemRef}
      className="group relative p-6 lg:p-8 border border-ink/10 hover:border-ink/30 transition-colors duration-400"
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center text-ink group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="heading-3 font-display font-medium text-ink mb-3">{title}</h3>
          <p className="body text-darkgray leading-relaxed">{description}</p>
        </div>
      </div>

      {/* Hover indicator */}
      <motion.div
        className="absolute bottom-0 left-0 h-[1px] bg-ink origin-right scale-x-0 group-hover:scale-x-100 group-hover:origin-left transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]"
      />
    </div>
  );
}

interface ToolItemProps {
  name: string;
  index: number;
}

function ToolItem({ name, index }: ToolItemProps) {
  const itemRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: itemRef.current,
        start: 'top 90%',
        onEnter: () => {
          if (itemRef.current) {
            gsap.fromTo(
              itemRef.current,
              { opacity: 0, y: 20, scale: 0.95 },
              { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'power3.out', delay: index * 0.04 }
            );
          }
        },
        onEnterBack: () => {
          if (itemRef.current) {
            gsap.fromTo(
              itemRef.current,
              { opacity: 0, y: 20, scale: 0.95 },
              { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'power3.out', delay: index * 0.04 }
            );
          }
        },
        once: true,
      });
    }, itemRef);

    return () => ctx.revert();
  }, [index]);

  return (
    <button
      ref={itemRef}
      className="relative px-5 py-3 text-sm font-display font-medium uppercase tracking-wider text-darkgray hover:text-ink transition-colors duration-300 bg-offwhite hover:bg-ink/5 border border-ink/10 hover:border-ink/20 group"
      aria-label={name}
    >
      {name}
      <motion.div
        className="absolute bottom-0 left-0 h-[1px] bg-ink origin-right scale-x-0 group-hover:scale-x-100 group-hover:origin-left transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]"
      />
    </button>
  );
}

export function Expertise() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);

  const disciplines = [
    {
      title: t.expertise.disciplines.uiux,
      description: 'Crafting intuitive, accessible, and visually compelling user experiences through research-driven design processes and thoughtful interaction design.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      title: t.expertise.disciplines.graphic,
      description: 'Building cohesive visual identities, editorial layouts, and brand systems that communicate clearly and leave lasting impressions across all touchpoints.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      ),
    },
    {
      title: t.expertise.disciplines.web,
      description: 'Developing performant, accessible, and scalable web applications using modern frameworks, clean architecture, and attention to detail.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
    },
    {
      title: t.expertise.disciplines.video,
      description: 'Telling stories through moving images — from conceptualization and shooting to editing, color grading, and final delivery.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      title: t.expertise.disciplines.motion,
      description: 'Bringing static designs to life through purposeful animation, micro-interactions, and motion systems that enhance usability and delight.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
        </svg>
      ),
    },
  ];

  const tools = t.expertise.toolsList;

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section entrance
      const header = sectionRef.current?.querySelector('.section-header');
      if (header) {
        gsap.fromTo(
          header,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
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
      id="expertise"
      className="section relative overflow-hidden"
      aria-labelledby="expertise-title"
    >
      <div className="container">
        {/* Section Header */}
        <div className="section-header mb-16 lg:mb-24 max-w-3xl">
          <MaskReveal delay={0} duration={0.8} direction="left" className="mb-6">
            <p className="label font-display tracking-widest text-softgray">{t.expertise.title}</p>
          </MaskReveal>
          <MaskReveal delay={0.15} duration={1} direction="left">
            <p className="body-large text-darkgray">{t.expertise.subtitle}</p>
          </MaskReveal>
        </div>

        {/* Disciplines Grid */}
        <div className="mb-20 lg:mb-28">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {disciplines.map((discipline, index) => (
              <ExpertiseItem
                key={discipline.title}
                title={discipline.title}
                description={discipline.description}
                index={index}
                icon={discipline.icon}
              />
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="divider mb-16 lg:mb-20" />

        {/* Tools Section */}
        <div className="max-w-3xl">
          <MaskReveal delay={0} duration={0.8} direction="left" className="mb-8">
            <p className="label font-display tracking-widest text-softgray">{t.expertise.tools}</p>
          </MaskReveal>

          <div className="flex flex-wrap gap-3 lg:gap-4" role="list" aria-label="Tools and technologies">
            {tools.map((tool, index) => (
              <ToolItem key={tool} name={tool} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}