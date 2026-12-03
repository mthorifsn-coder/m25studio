import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Link } from '../common';
import { useTranslation } from '../../hooks/useTranslation';
import { useLocation } from 'react-router-dom';

export function Navigation() {
  const { t, language, setLanguage } = useTranslation();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const langButtonRef = useRef<HTMLDivElement>(null);

  const navItems = [
    { href: '/', label: t.nav.home },
    { href: '/about', label: t.nav.about },
    { href: '/works', label: t.nav.works },
    { href: '/expertise', label: t.nav.expertise },
    { href: '/contact', label: t.nav.contact },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 50);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const handleNavClick = (href: string) => {
    if (href === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const section = document.querySelector(href);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
    setIsMobileMenuOpen(false);
  };

  const handleLangToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsLangOpen(!isLangOpen);
  };

  const handleLangSelect = (lang: 'en' | 'id') => {
    setLanguage(lang);
    setIsLangOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langButtonRef.current && !langButtonRef.current.contains(e.target as Node)) {
        setIsLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <motion.nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
        isScrolled ? 'bg-white/80 backdrop-blur-md border-b border-ink/5' : 'bg-transparent'
      }`}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="container flex items-center justify-between h-20 lg:h-24">
        {/* Logo */}
        <Link
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('/');
          }}
          className="font-display text-2xl lg:text-3xl font-light tracking-tight text-ink z-10"
          underline={false}
        >
          TH.
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-10">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className={`relative font-display text-sm font-medium tracking-wide transition-colors duration-300 ${
                location.pathname === item.href || (item.href !== '/' && location.pathname.startsWith(item.href))
                  ? 'text-ink'
                  : 'text-darkgray hover:text-ink'
              }`}
              underline={false}
            >
              {item.label}
              {location.pathname === item.href || (item.href !== '/' && location.pathname.startsWith(item.href)) && (
                <motion.div
                  className="absolute bottom-[-8px] left-0 right-0 h-[1px] bg-ink"
                  initial={{ scaleX: 0, originX: 'right' }}
                  animate={{ scaleX: 1, originX: 'left' }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                />
              )}
            </Link>
          ))}
        </div>

        {/* Right Side: Language + Mobile Menu */}
        <div className="flex items-center gap-6">
          {/* Language Switcher */}
          <div className="relative" ref={langButtonRef}>
            <button
              onClick={handleLangToggle}
              className="flex items-center gap-2 px-3 py-1.5 text-sm font-display font-medium tracking-wider uppercase text-ink hover:text-softgray transition-colors"
              aria-label="Select language"
              aria-expanded={isLangOpen}
            >
              <span className="font-medium">{language.toUpperCase()}</span>
              <div className="w-[1px] h-4 bg-ink/20" />
              <span className="text-[10px] font-medium text-softgray">
                {isLangOpen ? '▲' : '▼'}
              </span>
            </button>

            <AnimatePresence>
              {isLangOpen && (
                <motion.div
                  className="absolute right-0 top-full mt-2 w-32 bg-white border border-ink/10 shadow-lg rounded-none overflow-hidden"
                  initial={{ opacity: 0, y: -10, scaleY: 0.95, originY: 'top' }}
                  animate={{ opacity: 1, y: 0, scaleY: 1 }}
                  exit={{ opacity: 0, y: -10, scaleY: 0.95 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  {(['en', 'id'] as const).map((lang) => (
                    <button
                      key={lang}
                      onClick={() => handleLangSelect(lang)}
                      className={`w-full px-4 py-3 text-left text-sm font-display font-medium tracking-wider uppercase transition-colors ${
                        language === lang ? 'bg-ink text-white' : 'text-darkgray hover:bg-offwhite hover:text-ink'
                      }`}
                    >
                      {lang.toUpperCase()}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 z-10"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <motion.div
                className="w-6 h-6 flex flex-col items-center justify-center gap-1.5"
                initial={{ rotate: 90 }}
                animate={{ rotate: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <motion.div
                  className="w-full h-[1px] bg-ink"
                  initial={{ rotate: 0, y: 0 }}
                  animate={{ rotate: 45, y: 2 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                />
                <motion.div
                  className="w-full h-[1px] bg-ink"
                  initial={{ rotate: 0, y: 0 }}
                  animate={{ rotate: -45, y: -2 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                />
              </motion.div>
            ) : (
              <motion.div
                className="w-6 h-6 flex flex-col items-center justify-center gap-1.5"
                initial={{ rotate: -90 }}
                animate={{ rotate: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <motion.div
                  className="w-full h-[1px] bg-ink"
                  initial={{ scaleX: 0.5 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.3, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                />
                <motion.div
                  className="w-3/4 h-[1px] bg-ink"
                  initial={{ scaleX: 0.5 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.3, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                />
                <motion.div
                  className="w-1/2 h-[1px] bg-ink"
                  initial={{ scaleX: 0.5 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.3, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                />
              </motion.div>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-white lg:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex flex-col items-center justify-center min-h-screen px-6 pb-20">
              <div className="flex flex-col items-center gap-8 text-center">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 + index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.href);
                      }}
                      className={`font-display text-3xl lg:text-4xl font-light tracking-tight ${
                        location.pathname === item.href || (item.href !== '/' && location.pathname.startsWith(item.href))
                          ? 'text-ink'
                          : 'text-darkgray hover:text-ink'
                      }`}
                      underline={false}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </div>

              {/* Mobile Language Selector */}
              <motion.div
                className="mt-16 flex flex-col items-center gap-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-center gap-6">
                  {(['en', 'id'] as const).map((lang) => (
                    <button
                      key={lang}
                      onClick={() => handleLangSelect(lang)}
                      className={`font-display text-lg font-medium tracking-wider uppercase transition-colors ${
                        language === lang ? 'text-ink' : 'text-softgray hover:text-ink'
                      }`}
                    >
                      {lang.toUpperCase()}
                    </button>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}