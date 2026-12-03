import { useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MaskReveal } from '../../components/animations/SplitText';
import { useTranslation } from '../../hooks/useTranslation';

gsap.registerPlugin(ScrollTrigger);

interface TimelineItemProps {
  year: string;
  title: string;
  description: string;
  index: number;
}

function TimelineItem({ year, title, description, index }: TimelineItemProps) {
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
              { opacity: 0, x: -40 },
              { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out', delay: index * 0.12 }
            );
          }
        },
        onEnterBack: () => {
          if (itemRef.current) {
            gsap.fromTo(
              itemRef.current,
              { opacity: 0, x: -40 },
              { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out', delay: index * 0.12 }
            );
          }
        },
        once: true,
      });
    }, itemRef);

    return () => ctx.revert();
  }, [index]);

  return (
    <motion.div
      ref={itemRef}
      className="relative pl-8 lg:pl-12 pb-12 lg:pb-16 last:pb-0"
    >
      {/* Timeline Line */}
      <div className="absolute left-3 lg:left-5 top-0 bottom-0 w-[1px] bg-ink/10" aria-hidden="true" />

      {/* Timeline Dot */}
      <div className="absolute left-0 lg:left-[4px] top-1 w-6 lg:w-8 h-6 lg:h-8 flex items-center justify-center">
        <motion.div
          className="w-2 h-2 bg-ink rounded-full"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3 + index * 0.12, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      {/* Content */}
      <div className="ml-0">
        <p className="label font-display tracking-widest text-softgray mb-2">{year}</p>
        <h3 className="heading-3 font-display font-medium text-ink mb-2">{title}</h3>
        <p className="body text-darkgray leading-relaxed max-w-xl">{description}</p>
      </div>
    </motion.div>
  );
}

export function Journey() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);

  const milestones = t.journey.milestones;

  // Filter out empty entries
  const validMilestones = milestones.filter(m => m.title && m.description);

  if (validMilestones.length === 0) {
    return null;
  }

  useEffect(() => {
    const ctx = gsap.context(() => {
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
      id="journey"
      className="section relative overflow-hidden"
      aria-labelledby="journey-title"
    >
      <div className="container">
        {/* Section Header */}
        <div className="section-header mb-16 lg:mb-24 max-w-3xl">
          <MaskReveal delay={0} duration={0.8} direction="left" className="mb-6">
            <p className="label font-display tracking-widest text-softgray">{t.journey.title}</p>
          </MaskReveal>
          <MaskReveal delay={0.15} duration={1} direction="left">
            <p className="body-large text-darkgray">{t.journey.subtitle}</p>
          </MaskReveal>
        </div>

        {/* Timeline */}
        <div className="max-w-2xl">
          {validMilestones.map((milestone, index) => (
            <TimelineItem
              key={milestone.title + milestone.period}
              year={milestone.period}
              title={milestone.title}
              description={milestone.description}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}