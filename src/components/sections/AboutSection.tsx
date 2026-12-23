import React, { useCallback, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { ABOUT_CONTENT, ASSETS } from '../../data/portfolioData';
import { useReducedMotionSafe } from '../../hooks/useViewportAndMotion';
import './AboutSection.css';

export const AboutSection: React.FC = () => {
  const reducedMotion = useReducedMotionSafe();
  const stageRef = useRef<HTMLDivElement>(null);
  const targetTiltRef = useRef({ x: 0, y: 0 });
  const currentTiltRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);

  const stepTilt = useCallback(() => {
    const node = stageRef.current;
    if (!node) {
      rafRef.current = null;
      return;
    }

    const cur = currentTiltRef.current;
    const tgt = targetTiltRef.current;
    cur.x += (tgt.x - cur.x) * 0.14;
    cur.y += (tgt.y - cur.y) * 0.14;

    node.style.setProperty('--tilt-x', `${cur.x.toFixed(2)}deg`);
    node.style.setProperty('--tilt-y', `${cur.y.toFixed(2)}deg`);

    if (Math.abs(tgt.x - cur.x) > 0.02 || Math.abs(tgt.y - cur.y) > 0.02) {
      rafRef.current = requestAnimationFrame(stepTilt);
    } else {
      rafRef.current = null;
    }
  }, []);

  const ensureLoop = useCallback(() => {
    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(stepTilt);
    }
  }, [stepTilt]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    targetTiltRef.current = { x: nx * 9, y: -ny * 9 };
    ensureLoop();
  };

  const handleMouseLeave = () => {
    targetTiltRef.current = { x: 0, y: 0 };
    ensureLoop();
  };

  return (
    <section id="about" className="about-section section-pad">
      <div className="about-ambient-glow" aria-hidden="true" />

      <div className="container about-grid">
        {/* Left Side: Anime Girl Reading Book */}
        <motion.div
          className="about-visual-col"
          initial={reducedMotion ? false : { opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            ref={stageRef}
            className="about-character-stage"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <div className="about-spotlight" aria-hidden="true" />

            <div className="about-particles" aria-hidden="true">
              {Array.from({ length: 10 }).map((_, idx) => (
                <span
                  key={idx}
                  className="about-particle"
                  style={
                    {
                      '--i': idx,
                      left: `${10 + ((idx * 11) % 82)}%`,
                      top: `${10 + ((idx * 17) % 80)}%`,
                    } as React.CSSProperties
                  }
                />
              ))}
            </div>

            <div className="about-character-frame">
              <img
                src={ASSETS.aboutCharacter}
                alt="Anime developer reading a book beside a softly glowing blossom window"
                className="about-character-img"
                loading="lazy"
              />
              <div className="about-character-overlay" aria-hidden="true" />
            </div>
          </div>
        </motion.div>

        {/* Right Side: ABOUT ME Content */}
        <motion.div
          className="about-content-col"
          initial={reducedMotion ? false : { opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="section-eyebrow">
            <span className="section-eyebrow-dot" />
            <span>PROFILE &amp; VISION</span>
          </div>

          <h2 className="section-title about-heading">{ABOUT_CONTENT.heading}</h2>

          <div className="cosmic-glass about-card">
            <div className="about-paragraphs">
              {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                <motion.p
                  key={index}
                  className="about-paragraph"
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.48,
                    delay: 0.06 * index,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            <div className="about-highlights" aria-label="Focus areas">
              {ABOUT_CONTENT.highlights.map((tag, index) => (
                <motion.span
                  key={tag}
                  className="about-highlight-pill"
                  initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.08 + 0.04 * index,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Sparkles size={13} className="about-pill-icon" aria-hidden="true" />
                  <span>{tag}</span>
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
