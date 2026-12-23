import React, { memo, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ChevronUp, Menu, Sparkles, X } from 'lucide-react';
import { NAV_ITEMS } from '../../data/portfolioData';
import { useReducedMotionSafe } from '../../hooks/useViewportAndMotion';
import { CrystalButton } from '../ui/CrystalButton';
import './Navbar.css';

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = memo(({ activeSection }) => {
  const reducedMotion = useReducedMotionSafe();
  const [scrolled, setScrolled] = useState(false);
  const [manuallyRevealed, setManuallyRevealed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isNavbarVisible = !scrolled || manuallyRevealed;

  useEffect(() => {
    let rafId = 0;

    const check = () => {
      rafId = 0;
      const y = window.scrollY;
      // Hysteresis prevents flickering near the threshold
      setScrolled((prev) => {
        if (!prev && y > 56) {
          return true;
        }
        if (prev && y <= 20) {
          setManuallyRevealed(false);
          return false;
        }
        return prev;
      });
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(check);
    };

    check();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!isNavbarVisible) {
      setMobileOpen(false);
    }
  }, [isNavbarVisible]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (mobileOpen) {
          setMobileOpen(false);
        } else if (scrolled && manuallyRevealed) {
          setManuallyRevealed(false);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [manuallyRevealed, mobileOpen, scrolled]);

  const scrollToSection = useCallback(
    (id: string) => {
      setMobileOpen(false);

      // Hide again after selecting a section when scrolled down (keep visible if returning to Home)
      if (id !== 'home' && window.scrollY > 56) {
        setManuallyRevealed(false);
      }

      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    },
    [reducedMotion],
  );

  const navTransition = reducedMotion
    ? { duration: 0.01 }
    : { duration: 0.34, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <>
      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-fill" />
      </div>

      <header
        className={`navbar-wrap ${scrolled ? 'navbar-wrap--scrolled' : ''}`}
      >
        <AnimatePresence initial={false} mode="wait">
          {isNavbarVisible ? (
            <motion.div
              key="full-navbar"
              className="navbar-motion-shell"
              initial={reducedMotion ? false : { opacity: 0, y: -26 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -28 }}
              transition={navTransition}
            >
              <nav className="navbar-glass" aria-label="Primary Navigation">
                <a
                  href="#home"
                  className="navbar-brand"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('home');
                  }}
                  aria-label="Lasya Majeti — Go to top"
                >
                  <span className="lm-monogram" aria-hidden="true">
                    <span className="lm-monogram-inner">LM</span>
                  </span>
                  <span className="navbar-brand-text">
                    <span className="navbar-brand-name">Lasya Majeti</span>
                    <span className="navbar-brand-sub">Creative 3D Dev</span>
                  </span>
                </a>

                <ul className="navbar-links" role="list">
                  {NAV_ITEMS.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className={`navbar-link ${isActive ? 'navbar-link--active' : ''}`}
                          aria-current={isActive ? 'page' : undefined}
                          onClick={(e) => {
                            e.preventDefault();
                            scrollToSection(item.id);
                          }}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="nav-active-pill"
                              className="navbar-active-pill"
                              transition={{
                                type: 'spring',
                                stiffness: 380,
                                damping: 32,
                                mass: 0.8,
                              }}
                            />
                          )}
                          <span className="navbar-link-label">{item.label}</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>

                <div className="navbar-actions">
                  <CrystalButton
                    variant="nav"
                    tone="primary"
                    className="navbar-cta-desktop"
                    onClick={() => scrollToSection('contact')}
                    ariaLabel="Connect with Lasya Majeti"
                  >
                    <Sparkles size={15} />
                    <span>Let&apos;s Talk</span>
                  </CrystalButton>

                  {scrolled && manuallyRevealed && (
                    <button
                      type="button"
                      className="navbar-hide-btn"
                      aria-label="Hide navigation bar"
                      title="Hide navigation bar"
                      onClick={() => setManuallyRevealed(false)}
                    >
                      <ChevronUp size={16} />
                    </button>
                  )}

                  <button
                    type="button"
                    className="navbar-mobile-toggle"
                    aria-label={
                      mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
                    }
                    aria-expanded={mobileOpen}
                    aria-controls="mobile-navigation-drawer"
                    onClick={() => setMobileOpen((v) => !v)}
                  >
                    {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                  </button>
                </div>
              </nav>

              <AnimatePresence>
                {mobileOpen && (
                  <motion.div
                    id="mobile-navigation-drawer"
                    className="navbar-mobile-drawer"
                    initial={{ opacity: 0, y: -12, scale: 0.985 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.985 }}
                    transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <ul className="navbar-mobile-list" role="list">
                      {NAV_ITEMS.map((item, idx) => {
                        const isActive = activeSection === item.id;
                        return (
                          <motion.li
                            key={item.id}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.22, delay: idx * 0.025 }}
                          >
                            <a
                              href={`#${item.id}`}
                              className={`navbar-mobile-link ${
                                isActive ? 'navbar-mobile-link--active' : ''
                              }`}
                              onClick={(e) => {
                                e.preventDefault();
                                scrollToSection(item.id);
                              }}
                            >
                              <span>{item.label}</span>
                              {isActive && <span className="mobile-active-dot" />}
                            </a>
                          </motion.li>
                        );
                      })}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="reveal-tab"
              className="navbar-reveal-wrap"
              initial={reducedMotion ? false : { opacity: 0, y: -18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -18 }}
              transition={navTransition}
            >
              <button
                type="button"
                className="navbar-reveal-tab"
                onClick={() => setManuallyRevealed(true)}
                aria-label="Reveal navigation bar"
              >
                <span className="navbar-reveal-dot" aria-hidden="true" />
                <Menu size={14} aria-hidden="true" />
                <span>Menu</span>
                <ChevronDown size={14} aria-hidden="true" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
});

Navbar.displayName = 'Navbar';
