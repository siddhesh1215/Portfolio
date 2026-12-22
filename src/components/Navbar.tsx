import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { navItems, personalInfo } from '../data/portfolio';
import { useActiveSection } from '../hooks/useActiveSection';
import { useToast } from './ToastProvider';
import { handleResumeDownload } from '../utils/actions';

const sectionIds = navItems.map((item) => item.id);

export const Navbar: React.FC = () => {
  const activeSection = useActiveSection(sectionIds);
  const { showToast } = useToast();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    event.preventDefault();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/[0.08] bg-[#080808]/90 py-3 backdrop-blur-xl shadow-[0_12px_40px_-20px_rgba(0,0,0,0.95)]'
          : 'border-b border-transparent bg-gradient-to-b from-[#080808]/85 via-[#080808]/40 to-transparent py-5'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="section-container flex items-center justify-between gap-4"
      >
        {/* Animated Netflix-inspired SK. brand mark */}
        <motion.a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          whileHover={{ scale: 1.05 }}
          transition={{ type: 'spring', stiffness: 450, damping: 24 }}
          className="group flex items-baseline gap-0.5 font-cinema text-3xl tracking-wider text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] focus-visible:ring-offset-4 focus-visible:ring-offset-[#080808]"
          aria-label="Siddhesh Katale Home"
        >
          <span>{personalInfo.logoText}</span>
          <span className="text-[#E50914] drop-shadow-[0_0_12px_rgba(229,9,20,0.85)] transition-transform duration-300 group-hover:scale-125">
            .
          </span>
        </motion.a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`relative px-3.5 py-2 text-xs font-medium tracking-wide transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] rounded-md ${
                  isActive ? 'text-white' : 'text-[#B3B3B3] hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="netflixNavUnderline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-x-3 bottom-0 h-[2px] rounded-full bg-[#E50914] shadow-[0_0_12px_rgba(229,9,20,0.9)]"
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Resume button & mobile menu toggle */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => handleResumeDownload(showToast)}
            className="hidden items-center gap-2 rounded-lg border border-[#E50914]/55 bg-[#E50914]/15 px-4 py-2 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#E50914] hover:shadow-[0_0_26px_-6px_rgba(229,9,20,0.8)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-white transition-colors hover:border-[#E50914]/60 hover:bg-[#E50914]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="border-b border-white/[0.08] bg-[#080808]/95 px-5 pb-6 pt-3 backdrop-blur-2xl lg:hidden"
          >
            <div className="mx-auto flex max-w-md flex-col gap-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`flex items-center justify-between rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'border-l-2 border-[#E50914] bg-[#E50914]/12 text-white'
                        : 'border-l-2 border-transparent text-[#B3B3B3] hover:bg-white/[0.05] hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#E50914] shadow-[0_0_8px_#E50914]" />
                    )}
                  </a>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  handleResumeDownload(showToast);
                }}
                className="btn-primary mt-3 w-full"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
