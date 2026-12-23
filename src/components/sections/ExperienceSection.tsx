import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Cloud, Layers } from 'lucide-react';
import { EXPERIENCE_ITEMS } from '../../data/portfolioData';
import { useReducedMotionSafe } from '../../hooks/useViewportAndMotion';
import './ExperienceSection.css';

export const ExperienceSection: React.FC = () => {
  const reducedMotion = useReducedMotionSafe();

  return (
    <section id="experience" className="experience-section section-pad">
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
            <span>INDUSTRY &amp; PRACTICAL LEARNING</span>
          </div>
          <h2 className="section-title">EXPERIENCE &amp; TRAINING</h2>
        </motion.div>

        <div className="experience-timeline">
          <div className="experience-connector-line" aria-hidden="true" />

          <div className="experience-grid">
            {EXPERIENCE_ITEMS.map((item, idx) => (
              <motion.article
                key={item.id}
                className="cosmic-glass experience-card"
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{
                  duration: 0.52,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="experience-node-dot" aria-hidden="true" />

                <div className="experience-card-top">
                  <div className="experience-icon-box" aria-hidden="true">
                    {item.kind === 'training' ? (
                      <Cloud size={20} />
                    ) : idx === 0 ? (
                      <Briefcase size={20} />
                    ) : (
                      <Layers size={20} />
                    )}
                  </div>
                  <span className="experience-kind-pill">
                    {item.kind === 'training' ? 'Training' : 'Role'}
                  </span>
                </div>

                <h3 className="experience-org">{item.organization}</h3>

                {item.kind === 'role' ? (
                  <p className="experience-role">
                    <span className="experience-role-label">Role:</span>{' '}
                    <span className="experience-role-value">{item.title}</span>
                  </p>
                ) : (
                  <div className="experience-training-wrap">
                    <p className="experience-role-label">Training:</p>
                    <ul className="experience-training-list" role="list">
                      {item.items?.map((training) => (
                        <li key={training} className="experience-training-item">
                          <span className="experience-training-bullet" aria-hidden="true" />
                          <span>{training}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
