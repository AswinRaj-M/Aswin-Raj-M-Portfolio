import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import SkillLogo from './SkillLogo';

export default function SkillCard({ skill, progressRef, isMobile }) {
  const cardRef = useRef();
  const htmlWrapperRef = useRef();
  const [isHovered, setIsHovered] = useState(false);

  // Target position based on screen type
  const targetPos = isMobile ? skill.mobilePos : skill.desktopPos;

  useFrame((state) => {
    if (!cardRef.current) return;

    // Read smooth scroll progress directly without triggering React re-renders
    const progress = progressRef.current || 0;
    const startOffset = skill.delay * 0.35;
    const rawProgress = Math.max(0, Math.min(1, (progress - startOffset) / (1 - startOffset)));
    
    // Smooth cubic easing for emergence animation
    const easedProgress = rawProgress < 0.5
      ? 4 * rawProgress * rawProgress * rawProgress
      : 1 - Math.pow(-2 * rawProgress + 2, 3) / 2;

    const time = state.clock.getElapsedTime() * skill.floatSpeed;
    const floatY = Math.sin(time + skill.delay * 10) * 0.12 * easedProgress;
    const floatX = Math.cos(time * 0.8 + skill.delay * 5) * 0.06 * easedProgress;

    // Bring card significantly forward on Z-axis when hovered (+1.25 world units)
    const hoverZOffset = isHovered ? 1.25 : 0;

    // Current 3D position
    const currentX = targetPos[0] * easedProgress + (isHovered ? 0 : floatX);
    const currentY = targetPos[1] * easedProgress + (isHovered ? 0 : floatY);
    const currentZ = targetPos[2] * easedProgress + hoverZOffset;

    cardRef.current.position.set(currentX, currentY, currentZ);

    // Straighten rotation toward camera when hovered for 100% clarity
    cardRef.current.rotation.x = isHovered ? 0 : skill.rotation[0];
    cardRef.current.rotation.y = isHovered ? 0 : skill.rotation[1];
    cardRef.current.rotation.z = isHovered ? 0 : skill.rotation[2];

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
        distanceFactor={isMobile ? 7.5 : 9}
        zIndexRange={isHovered ? [9999, 5000] : [100, 0]}
      >
        <div
          ref={htmlWrapperRef}
          onMouseEnter={() => !isMobile && setIsHovered(true)}
          onMouseLeave={() => !isMobile && setIsHovered(false)}
          className={`relative group cursor-pointer select-none rounded-2xl p-4 sm:p-5 flex items-center gap-3 sm:gap-4 border backdrop-blur-xl transition-all duration-300 ${
            isHovered
              ? 'bg-[#181829]/98 border-[#8B5CF6] scale-110 shadow-[0_0_50px_rgba(139,92,246,0.7)]'
              : 'bg-[#12121B]/90 border-[#252535] hover:border-[#8B5CF6]/50 shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
          }`}
          style={{
            minWidth: isMobile ? '135px' : '175px',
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
