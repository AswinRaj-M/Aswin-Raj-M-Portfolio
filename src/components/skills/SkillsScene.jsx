import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { skills } from './skillData';
import SkillCard from './SkillCard';

function generateParticles(count) {
  const pos = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  const violet = new THREE.Color('#8B5CF6');
  const cyan = new THREE.Color('#61DAFB');

  for (let i = 0; i < count; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 20;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 16;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 12 - 2;

    const mixedColor = Math.random() > 0.5 ? violet : cyan;
    col[i * 3] = mixedColor.r;
    col[i * 3 + 1] = mixedColor.g;
    col[i * 3 + 2] = mixedColor.b;
  }
  return [pos, col];
}

// Subtle Floating Ambient Background Particles
function BackgroundParticles({ isMobile }) {
  const pointsRef = useRef();
  const particleCount = isMobile ? 60 : 140;

  const [positions, colors] = useMemo(() => generateParticles(particleCount), [particleCount]);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.02;
      pointsRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.015) * 0.04;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={isMobile ? 0.05 : 0.07}
        vertexColors
        transparent
        opacity={0.5}
        sizeAttenuation
      />
    </points>
  );
}

// Camera Rig controller for smooth camera zoom back on scroll
function CameraRig({ progressRef }) {
  useFrame(({ camera }) => {
    const progress = progressRef.current || 0;
    const targetZ = 6.8 + progress * 1.4;
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.08);
    camera.lookAt(0, 0, 0);
  });

  return null;
}

// Central "ASWIN RAJ" Title Component that shrinks & recedes into space on scroll
function CentralNameTitle({ progressRef, isMobile }) {
  const titleGroupRef = useRef();
  const titleDivRef = useRef();
  const subtitleRef = useRef();
  const glowRef = useRef();

  useFrame((state) => {
    const progress = progressRef.current || 0;
    const floatY = Math.sin(state.clock.getElapsedTime() * 1.2) * 0.05;
    const titleZ = -progress * 1.6;

    if (titleGroupRef.current) {
      titleGroupRef.current.position.y = floatY;
      titleGroupRef.current.position.z = titleZ;
    }

    const titleScale = Math.max(0.38, 1.0 - progress * 0.58);
    if (titleDivRef.current) {
      titleDivRef.current.style.transform = `scale(${titleScale})`;
    }

    if (subtitleRef.current) {
      subtitleRef.current.style.opacity = Math.max(0, 1 - progress * 1.5);
    }

    if (glowRef.current) {
      glowRef.current.style.opacity = Math.max(0.2, 0.7 - progress * 0.3);
    }
  });

  return (
    <group ref={titleGroupRef}>
      <Html
        transform
        center
        distanceFactor={isMobile ? 7 : 8.5}
        zIndexRange={[80, 0]}
      >
        <div
          ref={titleDivRef}
          className="relative text-center select-none flex flex-col items-center justify-center transition-transform duration-75"
          style={{ transform: 'scale(1)' }}
        >
          {/* Ambient Glow Aura behind Title */}
          <div
            ref={glowRef}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[500px] h-[150px] sm:h-[220px] bg-[#8B5CF6] rounded-full blur-[100px] pointer-events-none transition-opacity duration-200"
            style={{ opacity: 0.7 }}
          />

          {/* Subtitle / Eyebrow */}
          <span className="text-xs sm:text-sm font-semibold tracking-[0.25em] text-[#A78BFA] uppercase mb-2 block drop-shadow-md">
            MY SKILLS UNIVERSE
          </span>

          {/* Large Centered "ASWIN RAJ" Heading */}
          <h2 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tight text-[#F5F3FF] leading-none whitespace-nowrap drop-shadow-[0_0_35px_rgba(139,92,246,0.5)]">
            <span className="text-gradient block bg-clip-text text-transparent bg-gradient-to-r from-[#F5F3FF] via-[#A78BFA] to-[#8B5CF6]">
              ASWIN RAJ
            </span>
          </h2>

          {/* Secondary Subtitle */}
          <p
            ref={subtitleRef}
            className="text-xs sm:text-base font-medium text-[#9CA3AF] mt-3 tracking-wider transition-opacity duration-150"
            style={{ opacity: 1 }}
          >
            Scroll to explore my tech stack
          </p>
        </div>
      </Html>
    </group>
  );
}

export default function SkillsScene({ progressRef, isMobile }) {
  return (
    <div className="w-full h-full relative">
      <Canvas
        camera={{ position: [0, 0, 6.8], fov: isMobile ? 55 : 50 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, 1.5]}
      >
        {/* Ambient Lighting */}
        <ambientLight intensity={0.7} />
        <pointLight position={[10, 10, 10]} intensity={1.2} color="#8B5CF6" />
        <pointLight position={[-10, -10, -5]} intensity={0.8} color="#61DAFB" />

        {/* Camera Scroll Rig */}
        <CameraRig progressRef={progressRef} />

        {/* Background Particles */}
        <BackgroundParticles isMobile={isMobile} />

        {/* Central Shrinking ASWIN RAJ Title */}
        <CentralNameTitle progressRef={progressRef} isMobile={isMobile} />

        {/* 10 Emergent Skill Cards */}
        {skills.map((skill) => (
          <SkillCard
            key={skill.id}
            skill={skill}
            progressRef={progressRef}
            isMobile={isMobile}
          />
        ))}
      </Canvas>
    </div>
  );
}
