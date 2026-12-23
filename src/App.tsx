import React, { Suspense, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { NAV_ITEMS } from './data/portfolioData';
import { useScrollSpy } from './hooks/useScrollSpy';
import { useReducedMotionSafe } from './hooks/useViewportAndMotion';
import { Navbar } from './components/layout/Navbar';
import { CosmicBackdrop } from './components/3d/CosmicScene';
import { HeroSection } from './components/sections/HeroSection';

const AboutSection = React.lazy(() =>
  import('./components/sections/AboutSection').then((m) => ({
    default: m.AboutSection,
  })),
);
const EducationSection = React.lazy(() =>
  import('./components/sections/EducationSection').then((m) => ({
    default: m.EducationSection,
  })),
);
const SkillsSection = React.lazy(() =>
  import('./components/sections/SkillsSection').then((m) => ({
    default: m.SkillsSection,
  })),
);
const ExperienceSection = React.lazy(() =>
  import('./components/sections/ExperienceSection').then((m) => ({
    default: m.ExperienceSection,
  })),
);
const ProjectsSection = React.lazy(() =>
  import('./components/sections/ProjectsSection').then((m) => ({
    default: m.ProjectsSection,
  })),
);
const ContactSection = React.lazy(() =>
  import('./components/sections/ContactSection').then((m) => ({
    default: m.ContactSection,
  })),
);

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export const App: React.FC = () => {
  const activeSection = useScrollSpy(SECTION_IDS);
  const reducedMotion = useReducedMotionSafe();

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      const dividers = gsap.utils.toArray<HTMLElement>('.section-divider-beam');
      dividers.forEach((beam) => {
        gsap.fromTo(
          beam,
          { scaleX: 0.2, opacity: 0.2 },
          {
            scaleX: 1,
            opacity: 0.85,
            duration: 0.9,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: beam,
              start: 'top 88%',
              once: true,
            },
          },
        );
      });
    });

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-to-content">
        Skip to content
      </a>

      <CosmicBackdrop />

      <Navbar activeSection={activeSection} />

      <main id="main-content">
        <HeroSection />

        <div className="section-divider-beam" aria-hidden="true" />

        <Suspense fallback={<div className="section-loader" aria-hidden="true" />}>
          <AboutSection />

          <div className="section-divider-beam" aria-hidden="true" />
          <EducationSection />

          <div className="section-divider-beam" aria-hidden="true" />
          <SkillsSection />

          <div className="section-divider-beam" aria-hidden="true" />
          <ExperienceSection />

          <div className="section-divider-beam" aria-hidden="true" />
          <ProjectsSection />

          <div className="section-divider-beam" aria-hidden="true" />
          <ContactSection />
        </Suspense>
      </main>
    </div>
  );
};

export default App;
