import React, { memo, useCallback, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  MoveHorizontal,
  Pause,
  Play,
} from 'lucide-react';
import { ASSETS, PROJECTS } from '../../data/portfolioData';
import { useIsMobile, useReducedMotionSafe } from '../../hooks/useViewportAndMotion';
import { CrystalButton } from '../ui/CrystalButton';
import { isWebGLAvailable, WebGLErrorBoundary } from '../3d/WebGLErrorBoundary';
import { ProjectPreviewVisual } from './ProjectPreviewVisual';
import './ProjectsSection.css';

const Orbiting3DObjects: React.FC<{ reducedMotion: boolean }> = ({
  reducedMotion,
}) => {
  const torusRef = useRef<THREE.Mesh>(null);
  const octaRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (torusRef.current) {
      torusRef.current.rotation.x += dt * 0.24;
      torusRef.current.rotation.y += dt * 0.3;
      torusRef.current.position.y = 0.85 + Math.sin(t * 0.85) * 0.2;
    }
    if (octaRef.current) {
      octaRef.current.rotation.y -= dt * 0.34;
      octaRef.current.rotation.z += dt * 0.18;
      octaRef.current.position.y = -0.6 + Math.cos(t * 0.8) * 0.18;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += dt * 0.12;
    }
  });

  return (
    <>
      <ambientLight intensity={0.6} color="#e9d5ff" />
      <pointLight position={[4, 3, 4]} intensity={2.4} color="#9B5CFF" />
      <pointLight position={[-4, -2, 3]} intensity={2.0} color="#22D3EE" />

      <mesh ref={torusRef} position={[-3.4, 0.85, -1.5]}>
        <torusGeometry args={[0.58, 0.17, 18, 44]} />
        <meshPhysicalMaterial
          color="#9B5CFF"
          emissive="#5421A8"
          emissiveIntensity={0.3}
          roughness={0.14}
          metalness={0.2}
          transmission={0.65}
          transparent
          opacity={0.78}
        />
      </mesh>

      <mesh ref={octaRef} position={[3.5, -0.6, -1.8]}>
        <octahedronGeometry args={[0.62, 0]} />
        <meshPhysicalMaterial
          color="#22D3EE"
          emissive="#5421A8"
          emissiveIntensity={0.25}
          roughness={0.15}
          metalness={0.2}
          transmission={0.68}
          transparent
          opacity={0.75}
        />
      </mesh>

      <mesh ref={ringRef} position={[0, -1.35, -2.8]} rotation={[Math.PI / 2.35, 0, 0]}>
        <torusGeometry args={[3.2, 0.025, 14, 100]} />
        <meshBasicMaterial color="#22D3EE" transparent opacity={0.28} />
      </mesh>
    </>
  );
};

const ProjectsOrbitCanvas = memo<{ reducedMotion: boolean }>(({ reducedMotion }) => (
  <WebGLErrorBoundary fallback={null}>
    <div className="projects-r3f-layer">
      <Canvas
        dpr={[1, 1.4]}
        camera={{ position: [0, 0, 5.5], fov: 48 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <Orbiting3DObjects reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  </WebGLErrorBoundary>
));

ProjectsOrbitCanvas.displayName = 'ProjectsOrbitCanvas';

const COUNT = PROJECTS.length;
const STEP_ANGLE = 360 / COUNT; // 90 deg
const AUTO_ROTATE_DEG_PER_SEC = -11; // Slow, consistent Y-axis orbit

function shortestDeltaDeg(current: number, target: number): number {
  let diff = ((target - current + 180) % 360 + 360) % 360 - 180;
  if (diff < -180) diff += 360;
  return diff;
}

function normalizeSlotIndex(deg: number): number {
  return ((Math.round(-deg / STEP_ANGLE) % COUNT) + COUNT) % COUNT;
}

export const ProjectsSection: React.FC = () => {
  const reducedMotion = useReducedMotionSafe();
  const isMobile = useIsMobile(768);
  const [webglOk, setWebglOk] = useState(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const isPlayingRef = useRef(true);
  const isHoveredRef = useRef(false);
  const touchResumeTimerRef = useRef<number | null>(null);
  const touchHoldRef = useRef(false);

  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const radiusRef = useRef({ x: 340, z: 250 });
  radiusRef.current = isMobile ? { x: 148, z: 140 } : { x: 340, z: 250 };

  // Persistent rotation angle & physics refs (zero React re-renders per frame)
  const rotRef = useRef(0);
  const targetRef = useRef(0);
  const velRef = useRef(0);
  const springVelRef = useRef(0);
  const modeRef = useRef<'idle' | 'dragging' | 'inertia' | 'glide'>('idle');

  const dragStartXRef = useRef(0);
  const dragStartYRef = useRef(0);
  const dragMovedRef = useRef(false);
  const lastXRef = useRef(0);
  const lastMoveTimeRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const lastFrameTimeRef = useRef<number>(0);

  useEffect(() => {
    setWebglOk(isWebGLAvailable());
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      isPlayingRef.current = false;
      setIsPlaying(false);
    }
  }, [reducedMotion]);

  const applyCardTransforms = useCallback((deg: number) => {
    const { x: rx, z: rz } = radiusRef.current;

    for (let i = 0; i < COUNT; i++) {
      const cardEl = cardRefs.current[i];
      if (!cardEl) continue;

      const cardAngleDeg = i * STEP_ANGLE + deg;
      const rad = (cardAngleDeg * Math.PI) / 180;
      const sinA = Math.sin(rad);
      const cosA = Math.cos(rad); // +1 front, 0 side, -1 back

      const tx = sinA * rx;
      const tz = (cosA - 1) * rz;
      const ry = -sinA * 26;
      const scale = 0.68 + ((cosA + 1) / 2) * 0.34;
      const opacity = 0.44 + ((cosA + 1) / 2) * 0.56;
      const zIndex = Math.round((cosA + 1) * 50);

      cardEl.style.transform = `translate3d(${tx.toFixed(1)}px, 0px, ${tz.toFixed(
        1,
      )}px) rotateY(${ry.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      cardEl.style.opacity = opacity.toFixed(3);
      cardEl.style.zIndex = String(zIndex);
      cardEl.style.pointerEvents = cosA < -0.15 ? 'none' : 'auto';
      cardEl.setAttribute('aria-hidden', cosA < -0.35 ? 'true' : 'false');
    }

    const frontSlot = normalizeSlotIndex(deg);
    if (frontSlot !== activeIndexRef.current) {
      activeIndexRef.current = frontSlot;
      setActiveIndex(frontSlot);
    }
  }, []);

  const ensureLoop = useCallback(() => {
    if (rafRef.current !== null || reducedMotion) return;
    lastFrameTimeRef.current = performance.now();

    const tick = (now: number) => {
      const dtSeconds = Math.min((now - lastFrameTimeRef.current) / 1000, 0.05);
      const dtRatio = dtSeconds * 60;
      lastFrameTimeRef.current = now;

      let shouldContinue = false;

      if (modeRef.current === 'inertia') {
        rotRef.current += velRef.current * dtRatio;
        velRef.current *= Math.pow(0.91, dtRatio);

        // Settle at exact stopped angle — NO automatic snapping
        if (Math.abs(velRef.current) < 0.03) {
          velRef.current = 0;
          modeRef.current = 'idle';
        } else {
          shouldContinue = true;
        }
        applyCardTransforms(rotRef.current);
      } else if (modeRef.current === 'glide') {
        // Explicit button/dot/side-card navigation glide
        const diff = targetRef.current - rotRef.current;
        const stiffness = 0.14;
        const damping = 0.74;
        springVelRef.current =
          (springVelRef.current + diff * stiffness * dtRatio) *
          Math.pow(damping, dtRatio);
        rotRef.current += springVelRef.current * dtRatio;

        if (Math.abs(diff) < 0.04 && Math.abs(springVelRef.current) < 0.04) {
          rotRef.current = targetRef.current;
          springVelRef.current = 0;
          modeRef.current = 'idle';
        } else {
          shouldContinue = true;
        }
        applyCardTransforms(rotRef.current);
      } else if (modeRef.current === 'idle') {
        if (isPlayingRef.current && !isHoveredRef.current && !touchHoldRef.current) {
          rotRef.current += AUTO_ROTATE_DEG_PER_SEC * dtSeconds;
          applyCardTransforms(rotRef.current);
          shouldContinue = true;
        }
      }

      if (shouldContinue) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [applyCardTransforms, reducedMotion]);

  // Initial layout, resize sync, and start continuous auto-rotation
  useEffect(() => {
    applyCardTransforms(rotRef.current);
    if (!reducedMotion && isPlayingRef.current && !isHoveredRef.current) {
      ensureLoop();
    }
  }, [applyCardTransforms, ensureLoop, isMobile, reducedMotion]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (touchResumeTimerRef.current !== null) {
        window.clearTimeout(touchResumeTimerRef.current);
      }
    };
  }, []);

  const togglePlayPause = useCallback(() => {
    const next = !isPlayingRef.current;
    isPlayingRef.current = next;
    setIsPlaying(next);

    if (next) {
      touchHoldRef.current = false;
      if (touchResumeTimerRef.current !== null) {
        window.clearTimeout(touchResumeTimerRef.current);
        touchResumeTimerRef.current = null;
      }
      if (!isHoveredRef.current && !reducedMotion) {
        ensureLoop();
      }
    }
  }, [ensureLoop, reducedMotion]);

  const goToIndex = useCallback(
    (index: number) => {
      const targetSlot = ((index % COUNT) + COUNT) % COUNT;
      const desiredAngle = -targetSlot * STEP_ANGLE;
      const diff = shortestDeltaDeg(rotRef.current, desiredAngle);
      targetRef.current = rotRef.current + diff;
      velRef.current = 0;

      if (reducedMotion) {
        rotRef.current = targetRef.current;
        modeRef.current = 'idle';
        applyCardTransforms(rotRef.current);
        return;
      }

      modeRef.current = 'glide';
      ensureLoop();
    },
    [applyCardTransforms, ensureLoop, reducedMotion],
  );

  const stepBy = useCallback(
    (deltaIndex: number) => {
      goToIndex(activeIndexRef.current + deltaIndex);
    },
    [goToIndex],
  );

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    isHoveredRef.current = true;
    setIsHovered(true);
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    isHoveredRef.current = false;
    setIsHovered(false);

    if (
      modeRef.current !== 'dragging' &&
      isPlayingRef.current &&
      !reducedMotion
    ) {
      ensureLoop();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const targetEl = e.target as HTMLElement;
    if (targetEl.closest('a, button')) return;

    if (touchResumeTimerRef.current !== null) {
      window.clearTimeout(touchResumeTimerRef.current);
      touchResumeTimerRef.current = null;
    }

    if (e.pointerType === 'touch') {
      touchHoldRef.current = true;
    }

    modeRef.current = 'dragging';
    setIsDragging(true);
    dragStartXRef.current = e.clientX;
    dragStartYRef.current = e.clientY;
    lastXRef.current = e.clientX;
    lastMoveTimeRef.current = performance.now();
    dragMovedRef.current = false;
    velRef.current = 0;
    springVelRef.current = 0;

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (modeRef.current !== 'dragging') return;
    const now = performance.now();
    const dx = e.clientX - lastXRef.current;
    const dt = Math.max(6, now - lastMoveTimeRef.current);

    if (
      Math.abs(e.clientX - dragStartXRef.current) > 6 ||
      Math.abs(e.clientY - dragStartYRef.current) > 6
    ) {
      dragMovedRef.current = true;
    }

    const sensitivity = isMobile ? 0.36 : 0.25;
    const stepDeg = dx * sensitivity;
    rotRef.current += stepDeg;

    const sampleVel = (stepDeg / dt) * 16.6667;
    velRef.current = velRef.current * 0.55 + sampleVel * 0.45;

    lastXRef.current = e.clientX;
    lastMoveTimeRef.current = now;
    applyCardTransforms(rotRef.current);
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (modeRef.current !== 'dragging') return;
    setIsDragging(false);

    const elapsedSinceMove = performance.now() - lastMoveTimeRef.current;
    if (elapsedSinceMove > 65) {
      velRef.current = 0;
    }

    // Smoothly settle at exact release angle — never snap or reset
    if (Math.abs(velRef.current) > 0.12 && !reducedMotion) {
      modeRef.current = 'inertia';
      ensureLoop();
    } else {
      velRef.current = 0;
      modeRef.current = 'idle';
      if (
        e.pointerType !== 'touch' &&
        !isHoveredRef.current &&
        isPlayingRef.current &&
        !reducedMotion
      ) {
        ensureLoop();
      }
    }

    // On touch devices (no pointerleave), pause briefly at user's chosen angle then resume if playing
    if (e.pointerType === 'touch') {
      touchHoldRef.current = true;
      touchResumeTimerRef.current = window.setTimeout(() => {
        touchHoldRef.current = false;
        touchResumeTimerRef.current = null;
        if (
          modeRef.current === 'idle' &&
          isPlayingRef.current &&
          !isHoveredRef.current &&
          !reducedMotion
        ) {
          ensureLoop();
        }
      }, 1400);
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (
      Math.abs(e.deltaX) <= Math.abs(e.deltaY) * 1.25 ||
      Math.abs(e.deltaX) < 4
    ) {
      return;
    }
    e.preventDefault();
    rotRef.current -= e.deltaX * 0.16;
    velRef.current = -e.deltaX * 0.08;
    applyCardTransforms(rotRef.current);
    modeRef.current = 'inertia';
    ensureLoop();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepBy(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepBy(1);
    } else if (e.key === ' ' && e.target === e.currentTarget) {
      e.preventDefault();
      togglePlayPause();
    }
  };

  const orbitStatusLabel = !isPlaying
    ? 'Paused'
    : isHovered
      ? 'Paused on hover'
      : 'Rotating';

  return (
    <section id="projects" className="projects-section section-pad">
      {/* Carousel Atmospheric Background Assets */}
      <div className="projects-bg-stage" aria-hidden="true">
        <img
          src={ASSETS.carouselBg}
          alt=""
          className="projects-pedestal-bg"
          loading="lazy"
        />
        <img
          src={ASSETS.glassObjects}
          alt=""
          className="projects-deco-objects projects-deco-objects--left"
          loading="lazy"
        />
        <img
          src={ASSETS.glassObjects}
          alt=""
          className="projects-deco-objects projects-deco-objects--right"
          loading="lazy"
        />

        {webglOk && <ProjectsOrbitCanvas reducedMotion={reducedMotion} />}
      </div>

      <div className="container projects-container">
        <motion.div
          className="section-header"
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="section-eyebrow">
            <span className="section-eyebrow-dot" />
            <span>INTERACTIVE 3D SHOWCASE</span>
          </div>
          <h2 className="section-title">MY WORKS</h2>
          <p className="section-subtitle">
            Explore the digital experiences I&apos;ve created.
          </p>
        </motion.div>

        {/* Interactive 3D Circular Carousel */}
        <div
          className={`carousel-3d-viewport ${isDragging ? 'is-dragging' : ''}`}
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured 3D Projects Carousel"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onPointerEnter={handlePointerEnter}
          onPointerLeave={handlePointerLeave}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          onWheel={handleWheel}
        >
          <div className="carousel-3d-stage">
            {PROJECTS.map((project, index) => {
              const isFront = index === activeIndex;

              return (
                <article
                  key={project.id}
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  className={`carousel-card cosmic-glass ${
                    isFront ? 'carousel-card--front' : 'carousel-card--recessed'
                  }`}
                  onClick={(e) => {
                    if (dragMovedRef.current) return;
                    if (
                      (e.target as HTMLElement).closest(
                        '.carousel-card-actions, a, button',
                      )
                    ) {
                      return;
                    }
                    if (!isFront) goToIndex(index);
                  }}
                >
                  <div className="carousel-card-glow" aria-hidden="true" />

                  <ProjectPreviewVisual
                    theme={project.visualTheme}
                    isActive={isFront}
                  />

                  <div className="carousel-card-body">
                    <span className="carousel-card-category">
                      {project.category}
                    </span>

                    <h3 className="carousel-card-title">{project.title}</h3>

                    <div
                      className="carousel-card-actions"
                      onPointerDown={(e) => {
                        e.stopPropagation();
                        dragMovedRef.current = false;
                        if (e.pointerType === 'touch') {
                          touchHoldRef.current = true;
                          if (touchResumeTimerRef.current !== null) {
                            window.clearTimeout(touchResumeTimerRef.current);
                          }
                          touchResumeTimerRef.current = window.setTimeout(() => {
                            touchHoldRef.current = false;
                            touchResumeTimerRef.current = null;
                            if (
                              modeRef.current === 'idle' &&
                              isPlayingRef.current &&
                              !isHoveredRef.current &&
                              !reducedMotion
                            ) {
                              ensureLoop();
                            }
                          }, 1200);
                        }
                      }}
                      onMouseDown={(e) => e.stopPropagation()}
                      onTouchStart={(e) => e.stopPropagation()}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <CrystalButton
                        variant="project"
                        tone="primary"
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        ariaLabel={`Open Live Demo for ${project.title} in a new tab`}
                      >
                        <ExternalLink size={14} />
                        <span>Live Demo</span>
                      </CrystalButton>

                      <CrystalButton
                        variant="project"
                        tone="secondary"
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        ariaLabel={`Open GitHub repository for ${project.title} in a new tab`}
                      >
                        <Github size={14} />
                        <span>GitHub</span>
                      </CrystalButton>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Carousel Controls, Dots & Play/Pause Control */}
        <div className="carousel-controls">
          <CrystalButton
            variant="social"
            tone="secondary"
            onClick={() => stepBy(-1)}
            ariaLabel="Previous project"
          >
            <ChevronLeft size={20} />
          </CrystalButton>

          <div className="carousel-dots" role="tablist" aria-label="Select project">
            {PROJECTS.map((project, index) => (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                aria-label={`View ${project.title}`}
                className={`carousel-dot ${
                  index === activeIndex ? 'carousel-dot--active' : ''
                }`}
                onClick={() => goToIndex(index)}
              />
            ))}
          </div>

          <CrystalButton
            variant="social"
            tone="secondary"
            onClick={() => stepBy(1)}
            ariaLabel="Next project"
          >
            <ChevronRight size={20} />
          </CrystalButton>

          <button
            type="button"
            className={`carousel-play-btn ${
              isPlaying && !isHovered ? 'is-playing' : 'is-paused'
            }`}
            onClick={togglePlayPause}
            aria-pressed={!isPlaying}
            aria-label={
              isPlaying
                ? 'Pause automatic carousel rotation'
                : 'Resume automatic carousel rotation'
            }
            title={orbitStatusLabel}
          >
            <span className="carousel-play-dot" aria-hidden="true" />
            {isPlaying ? <Pause size={13} /> : <Play size={13} />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>
        </div>

        <p className="carousel-hint">
          <MoveHorizontal size={14} aria-hidden="true" />
          <span>
            {orbitStatusLabel} · Hover to pause, drag or swipe to explore freely
          </span>
        </p>
      </div>
    </section>
  );
};
