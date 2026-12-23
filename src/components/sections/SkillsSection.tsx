import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  Box,
  Brain,
  Code2,
  Database,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES, SkillCategory } from '../../data/portfolioData';
import { useReducedMotionSafe } from '../../hooks/useViewportAndMotion';
import './SkillsSection.css';

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  languages: <Code2 size={20} />,
  frontend: <Layout size={20} />,
  backend: <Server size={20} />,
  databases: <Database size={20} />,
  aiml: <Brain size={20} />,
  analytics: <BarChart3 size={20} />,
  '3dweb': <Box size={20} />,
  tools: <Wrench size={20} />,
};

export const SkillsSection: React.FC = () => {
  const reducedMotion = useReducedMotionSafe();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories: SkillCategory[] =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selectedCategory);

  return (
    <section id="skills" className="skills-section section-pad">
      <div className="skills-glow-right" aria-hidden="true" />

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
            <span>CAPABILITIES &amp; TECHNOLOGIES</span>
          </div>
          <h2 className="section-title">MY TECH STACK</h2>
          <p className="section-subtitle">
            Languages, frameworks, AI/ML tooling, and 3D web technologies I build with.
          </p>
        </motion.div>

        {/* Interactive Category Filter */}
        <div
          className="skills-filter-bar"
          role="tablist"
          aria-label="Filter technical skills by category"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            className={`skills-filter-btn ${
              selectedCategory === 'all' ? 'skills-filter-btn--active' : ''
            }`}
            onClick={() => setSelectedCategory('all')}
          >
            All Categories
          </button>
          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category.id}
              className={`skills-filter-btn ${
                selectedCategory === category.id ? 'skills-filter-btn--active' : ''
              }`}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.title}
            </button>
          ))}
        </div>

        {/* Category Cards Grid */}
        <motion.div
          key={selectedCategory}
          className="skills-grid"
          initial={reducedMotion ? false : { opacity: 0.4, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        >
          <AnimatePresence mode="sync">
            {visibleCategories.map((category, index) => (
              <motion.article
                key={category.id}
                className={`cosmic-glass skill-category-card skill-category-card--${category.accent}`}
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.44,
                  delay: Math.min(index * 0.045, 0.22),
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="skill-card-header">
                  <div className="skill-card-icon" aria-hidden="true">
                    {CATEGORY_ICONS[category.id]}
                  </div>
                  <h3 className="skill-card-title">{category.title}</h3>
                </div>

                <ul className="skill-chip-list" role="list">
                  {category.skills.map((skill) => (
                    <li key={skill} className="skill-chip">
                      <span className="skill-chip-dot" aria-hidden="true" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
