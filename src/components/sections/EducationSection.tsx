import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION_DATA } from '../../data/portfolioData';
import { useReducedMotionSafe } from '../../hooks/useViewportAndMotion';
import './EducationSection.css';

export const EducationSection: React.FC = () => {
  const reducedMotion = useReducedMotionSafe();
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 55%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0.15, 1]);

  return (
    <section id="education" className="education-section section-pad">
      <div className="container">
        <motion.div
          className="section-header"
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="section-eyebrow">
            <span className="section-eyebrow-dot" />
            <span>ACADEMIC FOUNDATION</span>
          </div>
          <h2 className="section-title">{EDUCATION_DATA.heading}</h2>
        </motion.div>

        <div ref={timelineRef} className="education-timeline">
          <div className="education-line-track" aria-hidden="true">
            <motion.div
              className="education-line-progress"
              style={reducedMotion ? { scaleY: 1 } : { scaleY: lineScaleY }}
            />
          </div>

          <motion.article
            className="education-node-wrap"
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.14 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="education-node-orb" aria-hidden="true">
              <GraduationCap size={20} />
            </div>

            <div className="cosmic-glass education-card">
              <div className="education-card-top">
                <span className="education-badge">
                  <Calendar size={14} aria-hidden="true" />
                  <span>Expected Graduation: {EDUCATION_DATA.expectedGraduation}</span>
                </span>
                <span className="education-cgpa-pill">
                  <Award size={15} aria-hidden="true" />
                  <span>CGPA: {EDUCATION_DATA.cgpa}</span>
                </span>
              </div>

              <h3 className="education-degree">{EDUCATION_DATA.degree}</h3>

              <p className="education-institution">
                <MapPin size={16} className="education-pin" aria-hidden="true" />
                <span>{EDUCATION_DATA.institution}</span>
              </p>

              <div className="education-meta-grid">
                <div className="education-meta-box">
                  <span className="education-meta-label">Program</span>
                  <span className="education-meta-value">Computer Science and Engineering</span>
                </div>
                <div className="education-meta-box">
                  <span className="education-meta-label">Academic Standing</span>
                  <span className="education-meta-value education-meta-value--cyan">
                    {EDUCATION_DATA.cgpa}
                  </span>
                </div>
                <div className="education-meta-box">
                  <span className="education-meta-label">Graduation Year</span>
                  <span className="education-meta-value">
                    {EDUCATION_DATA.expectedGraduation}
                  </span>
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
};
