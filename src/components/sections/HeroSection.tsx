import React, { useCallback, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Mail, Rocket, User } from 'lucide-react';
import { ASSETS, HERO_CONTENT } from '../../data/portfolioData';
import { useReducedMotionSafe } from '../../hooks/useViewportAndMotion';
import { CrystalButton } from '../ui/CrystalButton';
import './HeroSection.css';

export const HeroSection: React.FC = () => {
  const reducedMotion = useReducedMotionSafe();
  const heroRef = useRef<HTMLElement>(null);

  // Damped pointer parallax via CSS variables — zero React re-renders
  useEffect(() => {
    const node = heroRef.current;
    if (!node || reducedMotion) return;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let rafId = 0;

    const tick = () => {
      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;

      node.style.setProperty('--px', curX.toFixed(4));
      node.style.setProperty('--py', curY.toFixed(4));

      if (Math.abs(targetX - curX) > 0.0008 || Math.abs(targetY - curY) > 0.0008) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const handleMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const handleLeave = () => {
      targetX = 0;
      targetY = 0;
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [reducedMotion]);

  const scrollTo = useCallback(
    (id: string) => {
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

  const rolesList = HERO_CONTENT.roles.split(' | ');

  return (
    <section id="home" ref={heroRef} className="hero-section">
      {/* Layered Galaxy + Nebula + Orbital Rings Background */}
      <div className="hero-bg-layers" aria-hidden="true">
        <div className="hero-layer-galaxy">
          <img
            src={ASSETS.galaxyBg}
            alt=""
            className="hero-bg-img"
            loading="eager"
          />
        </div>

        <div className="hero-layer-nebula">
          <img
            src={ASSETS.nebulaBg}
            alt=""
            className="hero-bg-img"
            loading="eager"
          />
        </div>

        <div className="hero-layer-orbital">
          <img
            src={ASSETS.orbitalRings}
            alt=""
            className="hero-orbital-img"
            loading="eager"
          />
        </div>

        {/* Floating light motes */}
        <div className="hero-particles">
          {Array.from({ length: 12 }).map((_, i) => (
            <span
              key={i}
              className="hero-particle"
              style={
                {
                  '--idx': i,
                  left: `${8 + ((i * 8) % 86)}%`,
                  top: `${12 + ((i * 13) % 76)}%`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        <div className="hero-vignette" />
      </div>

      <div className="container hero-grid">
        {/* Left Column: Cinematic Intro Text */}
        <motion.div
          className="hero-content"
          initial={reducedMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="section-eyebrow hero-eyebrow"
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="section-eyebrow-dot" aria-hidden="true" />
            <span className="sr-only">{HERO_CONTENT.greeting}</span>

            <motion.span
              className="hero-badge-prefix"
              aria-hidden="true"
              initial={reducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              {HERO_CONTENT.greetingPrefix}
            </motion.span>

            <motion.span
              className="hero-badge-name"
              aria-hidden="true"
              initial={
                reducedMotion
                  ? false
                  : {
                      filter: 'drop-shadow(0 0 0px rgba(155, 92, 255, 0))',
                    }
              }
              animate={{
                filter:
                  'drop-shadow(0 0 12px rgba(155, 92, 255, 0.55)) drop-shadow(0 0 24px rgba(155, 92, 255, 0.25))',
              }}
              transition={{ duration: 0.85, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
            >
              {HERO_CONTENT.greetingName.split(' ').map((word, wordIdx, words) => {
                const offset = words
                  .slice(0, wordIdx)
                  .reduce((acc, w) => acc + w.length + 1, 0);
                return (
                  <span key={word} className="hero-badge-word">
                    {word.split('').map((char, charIdx) => (
                      <motion.span
                        key={`${wordIdx}-${charIdx}`}
                        className="hero-badge-char"
                        initial={
                          reducedMotion
                            ? false
                            : { opacity: 0, y: 8, filter: 'blur(4px)' }
                        }
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        transition={{
                          duration: 0.38,
                          delay: 0.24 + (offset + charIdx) * 0.028,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        {char}
                      </motion.span>
                    ))}
                    {wordIdx < words.length - 1 && (
                      <span className="hero-badge-space">&nbsp;</span>
                    )}
                  </span>
                );
              })}
            </motion.span>
          </motion.div>

          <motion.div
            className="hero-roles"
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          >
            {rolesList.map((role, index) => (
              <React.Fragment key={role}>
                <span className="hero-role-item">{role}</span>
                {index < rolesList.length - 1 && (
                  <span className="hero-role-sep" aria-hidden="true">
                    |
                  </span>
                )}
              </React.Fragment>
            ))}
          </motion.div>

          <motion.h1
            className="hero-title"
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.62, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            {HERO_CONTENT.heading}
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.62, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {HERO_CONTENT.description}
          </motion.p>

          <motion.div
            className="hero-cta-group"
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.62, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
          >
            <CrystalButton
              variant="hero"
              tone="primary"
              onClick={() => scrollTo('projects')}
              ariaLabel="Explore My Work — scroll to projects"
            >
              <Rocket size={18} />
              <span>Explore My Work</span>
              <ArrowDownRight size={17} />
            </CrystalButton>

            <CrystalButton
              variant="hero"
              tone="secondary"
              onClick={() => scrollTo('about')}
              ariaLabel="About Me — scroll to about section"
            >
              <User size={18} />
              <span>About Me</span>
            </CrystalButton>

            <CrystalButton
              variant="hero"
              tone="secondary"
              onClick={() => scrollTo('contact')}
              ariaLabel="Contact Me — scroll to contact section"
            >
              <Mail size={18} />
              <span>Contact Me</span>
            </CrystalButton>
          </motion.div>
        </motion.div>

        {/* Right Column: Prominent Anime Character Presentation */}
        <motion.div
          className="hero-visual-col"
          initial={reducedMotion ? false : { opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.78, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-character-stage">
            <div className="hero-character-breathe">
              <div className="hero-character-aura" aria-hidden="true" />
              <div className="hero-character-ring hero-character-ring--outer" aria-hidden="true" />
              <div className="hero-character-ring hero-character-ring--inner" aria-hidden="true" />

              <div className="hero-character-frame">
                <img
                  src={ASSETS.heroCharacter}
                  alt="Lasya Majeti illustrated as an anime developer working on a glowing laptop with headphones and coding mug"
                  className="hero-character-img"
                  loading="eager"
                />
                <div className="hero-character-rim" aria-hidden="true" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Cue */}
      <a
        href="#about"
        className="hero-scroll-cue"
        onClick={(e) => {
          e.preventDefault();
          scrollTo('about');
        }}
        aria-label="Scroll down to About section"
      >
        <span className="hero-scroll-mouse" aria-hidden="true">
          <span className="hero-scroll-wheel" />
        </span>
        <span className="hero-scroll-label">Scroll to explore</span>
      </a>
    </section>
  );
};
