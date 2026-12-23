import React from 'react';
import { ProjectItem } from '../../data/portfolioData';

interface ProjectPreviewVisualProps {
  theme: ProjectItem['visualTheme'];
  isActive: boolean;
}

export const ProjectPreviewVisual: React.FC<ProjectPreviewVisualProps> = ({
  theme,
  isActive,
}) => {
  return (
    <div className={`project-visual project-visual--${theme} ${isActive ? 'is-active' : ''}`}>
      <div className="project-visual-grid" aria-hidden="true" />
      <div className="project-visual-orbit" aria-hidden="true" />

      {theme === 'perfume' && (
        <svg viewBox="0 0 220 140" className="project-visual-svg" aria-hidden="true">
          <defs>
            <linearGradient id="perfumeGlass" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E9D5FF" stopOpacity="0.85" />
              <stop offset="45%" stopColor="#9B5CFF" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.65" />
            </linearGradient>
          </defs>
          <ellipse cx="110" cy="116" rx="58" ry="12" fill="rgba(155,92,255,0.22)" stroke="#22D3EE" strokeOpacity="0.45" />
          <rect x="96" y="22" width="28" height="16" rx="4" fill="rgba(233,213,255,0.75)" />
          <rect x="102" y="38" width="16" height="8" fill="#22D3EE" fillOpacity="0.7" />
          <polygon
            points="78,48 142,48 154,72 144,112 76,112 66,72"
            fill="url(#perfumeGlass)"
            stroke="rgba(255,255,255,0.72)"
            strokeWidth="1.5"
          />
          <polygon
            points="92,54 128,54 134,74 126,104 94,104 86,74"
            fill="rgba(8,5,16,0.38)"
            stroke="rgba(34,211,238,0.5)"
            strokeWidth="1"
          />
        </svg>
      )}

      {theme === 'restaurant' && (
        <svg viewBox="0 0 220 140" className="project-visual-svg" aria-hidden="true">
          <defs>
            <linearGradient id="domeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E9D5FF" stopOpacity="0.7" />
              <stop offset="50%" stopColor="#9B5CFF" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.55" />
            </linearGradient>
          </defs>
          <ellipse cx="110" cy="108" rx="70" ry="15" fill="rgba(155,92,255,0.18)" stroke="rgba(233,213,255,0.5)" />
          <path d="M56 96 C56 50, 164 50, 164 96 Z" fill="url(#domeGrad)" stroke="rgba(255,255,255,0.72)" strokeWidth="1.5" />
          <circle cx="110" cy="48" r="7" fill="#22D3EE" fillOpacity="0.85" />
          <ellipse cx="110" cy="96" rx="54" ry="10" fill="rgba(8,5,16,0.5)" stroke="#22D3EE" strokeOpacity="0.65" />
          <line x1="72" y1="96" x2="148" y2="96" stroke="#E9D5FF" strokeOpacity="0.45" />
        </svg>
      )}

      {theme === 'watch' && (
        <svg viewBox="0 0 220 140" className="project-visual-svg" aria-hidden="true">
          <rect x="92" y="12" width="36" height="22" rx="5" fill="rgba(155,92,255,0.38)" stroke="rgba(233,213,255,0.45)" />
          <rect x="92" y="106" width="36" height="22" rx="5" fill="rgba(155,92,255,0.38)" stroke="rgba(233,213,255,0.45)" />
          <circle cx="110" cy="70" r="42" fill="rgba(16,9,29,0.75)" stroke="rgba(233,213,255,0.75)" strokeWidth="2" />
          <circle cx="110" cy="70" r="34" fill="none" stroke="#22D3EE" strokeWidth="1.4" strokeDasharray="4 4" />
          <circle cx="110" cy="70" r="24" fill="rgba(84,33,168,0.28)" stroke="#9B5CFF" strokeWidth="1" />
          <line x1="110" y1="70" x2="110" y2="46" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="110" y1="70" x2="128" y2="78" stroke="#22D3EE" strokeWidth="2" strokeLinecap="round" />
          <circle cx="110" cy="70" r="3.5" fill="#22D3EE" />
        </svg>
      )}

      {theme === 'lamborghini' && (
        <svg viewBox="0 0 220 140" className="project-visual-svg" aria-hidden="true">
          <defs>
            <linearGradient id="carBody" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#9B5CFF" stopOpacity="0.85" />
              <stop offset="60%" stopColor="#E9D5FF" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.85" />
            </linearGradient>
          </defs>
          <path d="M28 95 L55 72 L96 54 L144 56 L186 78 L194 94 L170 96 L154 96 L74 96 Z" fill="rgba(84,33,168,0.42)" stroke="url(#carBody)" strokeWidth="2" />
          <polygon points="84,72 104,58 136,59 148,72" fill="rgba(34,211,238,0.25)" stroke="#22D3EE" strokeWidth="1.2" />
          <circle cx="66" cy="96" r="14" fill="#080510" stroke="#E9D5FF" strokeWidth="2" />
          <circle cx="66" cy="96" r="6" fill="none" stroke="#22D3EE" strokeWidth="1.4" />
          <circle cx="158" cy="96" r="14" fill="#080510" stroke="#E9D5FF" strokeWidth="2" />
          <circle cx="158" cy="96" r="6" fill="none" stroke="#9B5CFF" strokeWidth="1.4" />
          <line x1="22" y1="114" x2="198" y2="114" stroke="rgba(34,211,238,0.45)" strokeWidth="1.2" />
        </svg>
      )}
    </div>
  );
};
