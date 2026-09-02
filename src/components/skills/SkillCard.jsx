import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import SkillLogo from './SkillLogo';

export default function SkillCard({ skill, progressRef, isMobile }) {
  const cardRef = useRef();
  const htmlWrapperRef = useRef();
  const smoothedProgressRef = useRef(0);
  const [isHovered, setIsHovered] = useState(false);

  // Target position based on screen type
  const targetPos = isMobile ? skill.mobilePos : skill.desktopPos;

  useFrame((state, delta) => {
    if (!cardRef.current) return;

    const targetProgress = progressRef.current || 0;
    // Frame-rate independent physics damping synchronized with Lenis
    smoothedProgressRef.current = THREE.MathUtils.damp(
      smoothedProgressRef.current,
      targetProgress,
      12,
      delta
    );

    const progress = smoothedProgressRef.current;
    // Staggered start offset: On mobile, delay factor is scaled so cards pop in one by one in sequence
    const startOffset = isMobile ? Math.min(0.65, skill.delay * 1.3) : skill.delay * 0.35;
    const rawProgress = Math.max(0, Math.min(1, (progress - startOffset) / (1 - startOffset)));
    
    // Smooth cubic easing for emergence animation
    const easedProgress = rawProgress < 0.5
      ? 4 * rawProgress * rawProgress * rawProgress
      : 1 - Math.pow(-2 * rawProgress + 2, 3) / 2;

    const time = state.clock.getElapsedTime() * skill.floatSpeed;
    const floatY = Math.sin(time + skill.delay * 10) * (isMobile ? 0.05 : 0.12) * easedProgress;
    const floatX = Math.cos(time * 0.8 + skill.delay * 5) * (isMobile ? 0.03 : 0.06) * easedProgress;

    // Bring card significantly forward on Z-axis when hovered (+1.25 world units)
    const hoverZOffset = isHovered ? 1.25 : 0;

    const targetX = targetPos[0] * easedProgress + (isHovered ? 0 : floatX);
    const targetY = targetPos[1] * easedProgress + (isHovered ? 0 : floatY);
    const targetZ = targetPos[2] * easedProgress + hoverZOffset;

    // Smoothly damp 3D position & rotation for 100% fluid animation
    cardRef.current.position.x = THREE.MathUtils.damp(cardRef.current.position.x, targetX, 14, delta);
    cardRef.current.position.y = THREE.MathUtils.damp(cardRef.current.position.y, targetY, 14, delta);
    cardRef.current.position.z = THREE.MathUtils.damp(cardRef.current.position.z, targetZ, 14, delta);

    const targetRotX = isHovered ? 0 : skill.rotation[0];
    const targetRotY = isHovered ? 0 : skill.rotation[1];
    const targetRotZ = isHovered ? 0 : skill.rotation[2];

    cardRef.current.rotation.x = THREE.MathUtils.damp(cardRef.current.rotation.x, targetRotX, 14, delta);
    cardRef.current.rotation.y = THREE.MathUtils.damp(cardRef.current.rotation.y, targetRotY, 14, delta);
    cardRef.current.rotation.z = THREE.MathUtils.damp(cardRef.current.rotation.z, targetRotZ, 14, delta);

    // Scale & opacity
    const baseScale = 0.05 + easedProgress * 0.95;
    const hoverScaleFactor = isHovered ? 1.28 : 1.0;
    const currentScale = baseScale * hoverScaleFactor;
    const opacity = Math.min(1, easedProgress * 1.5);

    if (htmlWrapperRef.current) {
      htmlWrapperRef.current.style.opacity = opacity;
      htmlWrapperRef.current.style.transform = `scale(${currentScale})`;
      htmlWrapperRef.current.style.pointerEvents = opacity > 0.3 ? 'auto' : 'none';
      htmlWrapperRef.current.style.zIndex = isHovered ? '9999' : '1';
    }
  });

  return (
    <group ref={cardRef}>
      <Html
        transform
        center
        distanceFactor={isMobile ? 6.5 : 9}
        zIndexRange={isHovered ? [9999, 5000] : [100, 0]}
      >
        <div
          ref={htmlWrapperRef}
          onMouseEnter={() => !isMobile && setIsHovered(true)}
          onMouseLeave={() => !isMobile && setIsHovered(false)}
          className={`relative group cursor-pointer select-none rounded-xl sm:rounded-2xl p-2.5 sm:p-5 flex items-center gap-2 sm:gap-4 border transition-all duration-300 ${
            isHovered
              ? 'bg-[#181829]/98 border-[#8B5CF6] scale-110 shadow-[0_0_40px_rgba(139,92,246,0.7)]'
              : 'bg-[#12121B]/95 border-[#252535] hover:border-[#8B5CF6]/50 shadow-[0_10px_25px_rgba(0,0,0,0.5)]'
          }`}
          style={{
            minWidth: isMobile ? '120px' : '175px',
            borderColor: isHovered ? skill.color : undefined,
            boxShadow: isHovered
              ? `0 0 45px ${skill.glowColor}, 0 0 15px ${skill.color}`
              : `0 10px 25px rgba(0,0,0,0.5), inset 0 0 15px rgba(255,255,255,0.02)`,
            opacity: 0,
            transform: 'scale(0.05)',
            zIndex: isHovered ? 9999 : 1,
          }}
        >
          {/* Ambient Card Corner Glow */}
          <div
            className={`absolute top-0 right-0 w-20 h-20 rounded-full blur-2xl pointer-events-none transition-opacity duration-300 ${
              isHovered ? 'opacity-90' : 'opacity-30 group-hover:opacity-70'
            }`}
            style={{ backgroundColor: skill.color }}
          />

          {/* Technology Icon Container */}
          <div
            className={`p-2.5 sm:p-3 rounded-xl bg-[#08080D]/90 border flex items-center justify-center shrink-0 transition-transform duration-300 ${
              isHovered ? 'scale-115 border-[#8B5CF6]' : 'border-[#252535] group-hover:scale-110'
            }`}
            style={{
              borderColor: isHovered ? skill.color : '#252535',
            }}
          >
            <SkillLogo id={skill.id} size={isMobile ? 24 : 32} />
          </div>

          {/* Technology Name & Category */}
          <div className="flex flex-col text-left">
            <span
              className="text-[10px] font-bold uppercase tracking-wider block"
              style={{ color: skill.color }}
            >
              {skill.category}
            </span>
            <h4
              className={`text-xs sm:text-sm font-extrabold tracking-tight transition-colors duration-200 ${
                isHovered ? 'text-[#FFFFFF]' : 'text-[#F5F3FF] group-hover:text-[#A78BFA]'
              }`}
            >
              {skill.name}
            </h4>
          </div>
        </div>
      </Html>
    </group>
  );
}
