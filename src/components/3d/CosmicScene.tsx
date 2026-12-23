import React, { memo, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useIsMobile, useReducedMotionSafe } from '../../hooks/useViewportAndMotion';
import { isWebGLAvailable, WebGLErrorBoundary } from './WebGLErrorBoundary';

interface CosmicFieldProps {
  particleCount: number;
  reducedMotion: boolean;
}

const CosmicField: React.FC<CosmicFieldProps> = ({
  particleCount,
  reducedMotion,
}) => {
  const pointsRef = useRef<THREE.Points>(null);
  const ringsRef = useRef<THREE.Group>(null);
  const crystalRef = useRef<THREE.Mesh>(null);
  const smoothScrollRef = useRef(0);

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const col = new Float32Array(particleCount * 3);
    const palette = [
      new THREE.Color('#9B5CFF'),
      new THREE.Color('#E9D5FF'),
      new THREE.Color('#22D3EE'),
      new THREE.Color('#5421A8'),
    ];

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const radius = 5.5 + Math.random() * 17;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      pos[i3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i3 + 1] = (Math.random() - 0.5) * 18;
      pos[i3 + 2] = radius * Math.sin(phi) * Math.sin(theta) - 4;

      const c = palette[i % palette.length];
      col[i3] = c.r;
      col[i3 + 1] = c.g;
      col[i3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, [particleCount]);

  useEffect(() => {
    const pts = pointsRef.current;
    return () => {
      if (pts) {
        pts.geometry.dispose();
        (pts.material as THREE.Material).dispose();
      }
    };
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion) return;

    const dt = Math.min(delta, 0.05);
    const damp = 1 - Math.exp(-dt * 5.5);

    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const rawProgress = docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0;
    smoothScrollRef.current = THREE.MathUtils.lerp(
      smoothScrollRef.current,
      rawProgress,
      damp,
    );
    const progress = smoothScrollRef.current;

    if (pointsRef.current) {
      pointsRef.current.rotation.y += dt * 0.028;
      pointsRef.current.rotation.x = THREE.MathUtils.lerp(
        pointsRef.current.rotation.x,
        progress * 0.42 + state.pointer.y * 0.07,
        damp,
      );
      pointsRef.current.rotation.z = THREE.MathUtils.lerp(
        pointsRef.current.rotation.z,
        state.pointer.x * 0.05,
        damp,
      );
    }

    if (ringsRef.current) {
      ringsRef.current.rotation.z += dt * 0.07;
      ringsRef.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.25) * 0.24 + progress * 1.25;
    }

    if (crystalRef.current) {
      crystalRef.current.rotation.x += dt * 0.14;
      crystalRef.current.rotation.y += dt * 0.2;
      crystalRef.current.position.y =
        Math.sin(state.clock.elapsedTime * 0.65) * 0.24 - progress * 1.4;
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} color="#e9d5ff" />
      <pointLight position={[5, 4, 5]} intensity={2.2} color="#9B5CFF" />
      <pointLight position={[-6, -3, 3]} intensity={1.6} color="#22D3EE" />

      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particleCount}
            array={positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={particleCount}
            array={colors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.07}
          vertexColors
          transparent
          opacity={0.78}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <group ref={ringsRef} position={[4.2, 1.1, -6]}>
        <mesh rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[2.5, 0.02, 14, 96]} />
          <meshBasicMaterial color="#9B5CFF" transparent opacity={0.28} />
        </mesh>
        <mesh rotation={[-Math.PI / 4, 0.4, 0]}>
          <torusGeometry args={[3.1, 0.015, 14, 96]} />
          <meshBasicMaterial color="#22D3EE" transparent opacity={0.2} />
        </mesh>
      </group>

      <mesh ref={crystalRef} position={[-4.8, -1.2, -5.5]}>
        <octahedronGeometry args={[0.75, 0]} />
        <meshPhysicalMaterial
          color="#9B5CFF"
          emissive="#5421A8"
          emissiveIntensity={0.35}
          roughness={0.12}
          metalness={0.15}
          transmission={0.75}
          thickness={0.8}
          transparent
          opacity={0.65}
        />
      </mesh>
    </>
  );
};

export const CosmicBackdrop: React.FC = memo(() => {
  const isMobile = useIsMobile(768);
  const reducedMotion = useReducedMotionSafe();
  const [webglOk, setWebglOk] = useState(false);

  useEffect(() => {
    setWebglOk(isWebGLAvailable());
  }, []);

  const particleCount = isMobile ? 160 : 400;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
      aria-hidden="true"
    >
      {/* GPU-composited scroll-linked ambient glow layers */}
      <div
        style={{
          position: 'absolute',
          top: '-15%',
          left: '-12%',
          width: '62vw',
          height: '62vw',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(84, 33, 168, 0.28) 0%, transparent 65%)',
          transform:
            'translate3d(calc(var(--scroll-progress, 0) * 32vw), calc(var(--scroll-progress, 0) * 26vh), 0)',
          willChange: 'transform',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '-15%',
          right: '-10%',
          width: '54vw',
          height: '54vw',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(34, 211, 238, 0.14) 0%, transparent 65%)',
          transform:
            'translate3d(calc(var(--scroll-progress, 0) * -28vw), calc(var(--scroll-progress, 0) * -24vh), 0)',
          willChange: 'transform',
        }}
      />

      {webglOk && (
        <WebGLErrorBoundary fallback={null}>
          <Canvas
            dpr={[1, isMobile ? 1.25 : 1.5]}
            camera={{ position: [0, 0, 7], fov: 50 }}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: 'high-performance',
            }}
            style={{ width: '100%', height: '100%' }}
          >
            <CosmicField
              particleCount={particleCount}
              reducedMotion={reducedMotion}
            />
          </Canvas>
        </WebGLErrorBoundary>
      )}
    </div>
  );
});

CosmicBackdrop.displayName = 'CosmicBackdrop';
