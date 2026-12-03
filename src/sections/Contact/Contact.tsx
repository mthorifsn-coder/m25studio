import { useRef, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Mail, MessageSquare, ArrowRight, Check } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MaskReveal } from '../../components/animations/SplitText';
import { useTranslation } from '../../hooks/useTranslation';
import { Link } from '../../components/common';

gsap.registerPlugin(ScrollTrigger);

// Custom SVG icons for Instagram and Github
function InstagramIcon() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.5 6.5a1.25 1.25 0 112.5 1.25 1.25 1.25 0 01-2.5-1.25z" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

interface ContactLinkProps {
  icon: React.ReactNode;
  label: string;
  href: string;
  description: string;
  index: number;
}

function ContactLink({ icon, label, href, description, index }: ContactLinkProps) {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: linkRef.current,
        start: 'top 90%',
        onEnter: () => {
          if (linkRef.current) {
            gsap.fromTo(
              linkRef.current,
              { opacity: 0, x: -30 },
              { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out', delay: index * 0.1 }
            );
          }
        },
        onEnterBack: () => {
          if (linkRef.current) {
            gsap.fromTo(
              linkRef.current,
              { opacity: 0, x: -30 },
              { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out', delay: index * 0.1 }
            );
          }
        },
        once: true,
      });
    }, linkRef);

    return () => ctx.revert();
  }, [index]);

  return (
    <a
      ref={linkRef}
      href={href}
      className="group relative flex items-center gap-5 p-6 border border-ink/10 hover:border-ink/30 transition-all duration-400"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      target={href.startsWith('http') || href.startsWith('mailto:') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      aria-label={label}
    >
      <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center text-ink group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="label font-display tracking-widest text-softgray mb-1">{label}</p>
        <p className="body-small text-darkgray truncate">{description}</p>
      </div>
      <motion.div
        className="flex-shrink-0 w-8 h-8 flex items-center justify-center text-ink opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        animate={{ x: isHovered ? 4 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <ArrowRight className="w-5 h-5" aria-hidden="true" />
      </motion.div>

      {/* Hover indicator */}
      <motion.div
        className="absolute bottom-0 left-0 h-[1px] bg-ink origin-right scale-x-0 group-hover:scale-x-100 group-hover:origin-left transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]"
      />
    </a>
  );
}

export function Contact() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

  const contactLinks = [
    {
      icon: <Mail className="w-6 h-6" aria-hidden="true" />,
      label: t.contact.email,
      href: 'mailto:hello@example.com',
      description: 'hello@example.com',
    },
    {
      icon: <InstagramIcon />,
      label: t.contact.instagram,
      href: 'https://instagram.com',
      description: '@username',
    },
    {
      icon: <GithubIcon />,
      label: t.contact.github,
      href: 'https://github.com',
      description: 'github.com/username',
    },
    {
      icon: <MessageSquare className="w-6 h-6" aria-hidden="true" />,
      label: t.contact.whatsapp,
      href: 'https://wa.me',
      description: '+62 xxx xxxx xxxx',
    },
  ];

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));

    setFormState('success');
    setTimeout(() => setFormState('idle'), 3000);
    if (formRef.current) {
      formRef.current.reset();
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="section relative overflow-hidden"
      aria-labelledby="contact-title"
    >
      <div className="container">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left Column - Headline & Links */}
          <div className="lg:col-span-7 lg:col-start-1 order-2 lg:order-1">
            {/* Section Header */}
            <div className="section-header mb-12 lg:mb-16">
              <MaskReveal delay={0} duration={0.8} direction="left" className="mb-6">
                <p className="label font-display tracking-widest text-softgray">{t.contact.title}</p>
              </MaskReveal>
              <MaskReveal delay={0.15} duration={1} direction="left" className="mb-8">
                <p className="body-large text-darkgray">{t.contact.subtitle}</p>
              </MaskReveal>
              <MaskReveal delay={0.3} duration={1} direction="left">
                <h2 id="contact-title" className="heading-1 font-display font-light leading-[1.05] tracking-tighter text-ink max-w-2xl">
                  {t.contact.headline}
                </h2>
              </MaskReveal>
            </div>

            {/* Contact Links */}
            <div className="space-y-3 mb-16 lg:mb-20">
              {contactLinks.map((link, index) => (
                <ContactLink key={link.label} {...link} index={index} />
              ))}
            </div>

            {/* Divider */}
            <div className="divider mb-12 lg:mb-16" />

            {/* Social Proof / Closing Statement */}
            <div className="flex items-center gap-6">
              <div className="w-[1px] h-16 bg-ink/10" aria-hidden="true" />
              <p className="body-small text-softgray max-w-xs">
                Currently open for freelance projects, collaborations, and creative opportunities.
              </p>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="lg:col-span-5 lg:col-start-8 order-1 lg:order-2">
            <div className="sticky top-32 lg:top-24">
              <MaskReveal delay={0.4} duration={1} direction="right" className="relative">
                <form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  className="space-y-6 p-6 lg:p-8 border border-ink/10 bg-offwhite/50 backdrop-blur-sm"
                  noValidate
                >
                  <div className="space-y-2">
                    <label htmlFor="name" className="label font-display tracking-widest text-softgray block">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full px-4 py-3 bg-transparent border border-ink/10 focus:border-ink focus:outline-none focus:ring-1 focus:ring-ink transition-colors duration-300 text-ink placeholder:text-softgray"
                      placeholder="Your name"
                      aria-required="true"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="label font-display tracking-widest text-softgray block">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 bg-transparent border border-ink/10 focus:border-ink focus:outline-none focus:ring-1 focus:ring-ink transition-colors duration-300 text-ink placeholder:text-softgray"
                      placeholder="your@email.com"
                      aria-required="true"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="subject" className="label font-display tracking-widest text-softgray block">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      required
                      className="w-full px-4 py-3 bg-transparent border border-ink/10 focus:border-ink focus:outline-none focus:ring-1 focus:ring-ink transition-colors duration-300 text-ink placeholder:text-softgray"
                      placeholder="Project inquiry"
                      aria-required="true"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="label font-display tracking-widest text-softgray block">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      className="w-full px-4 py-3 bg-transparent border border-ink/10 focus:border-ink focus:outline-none focus:ring-1 focus:ring-ink transition-colors duration-300 text-ink placeholder:text-softgray resize-none"
                      placeholder="Tell me about your project..."
                      aria-required="true"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={formState !== 'idle'}
                    className="btn w-full magnetic group relative overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      {formState === 'submitting' && (
                        <motion.svg
                          className="animate-spin w-5 h-5"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="3"
                            fill="none"
                          />
                          <motion.path
                            className="opacity-75"
                            d="M12 2a10 10 0 0110 10"
                            stroke="currentColor"
                            strokeWidth="3"
                            fill="none"
                            strokeLinecap="round"
                            animate={{ pathLength: [0, 1] }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          />
                        </motion.svg>
                      )}
                      {formState === 'success' ? (
                        <>
                          <Check className="w-5 h-5" aria-hidden="true" />
                          {t.contact.messageSent}
                        </>
                      ) : (
                        <>
                          {t.contact.sendMessage}
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        </>
                      )}
                    </span>
                    <motion.span
                      className="absolute inset-0 bg-ink -translate-x-full group-hover:translate-x-0 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]"
                      style={{ zIndex: 0 }}
                    />
                  </button>
                </form>
              </MaskReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}