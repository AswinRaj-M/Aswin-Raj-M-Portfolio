import FadeIn from '../animations/FadeIn';

export default function SectionTitle({ title, subtitle, badge }) {
  return (
    <FadeIn className="text-center max-w-3xl mx-auto mb-16 px-4">
      {badge && (
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#8B5CF6]/10 border border-[#8B5CF6]/30 text-[#A78BFA] text-xs font-semibold uppercase tracking-wider mb-4 shadow-[0_0_15px_rgba(139,92,246,0.15)]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6] animate-pulse"></span>
          {badge}
        </span>
      )}
      {title && (
        <h2 className="text-3xl md:text-5xl font-extrabold text-[#F5F3FF] tracking-tight mb-4">
          {title}
        </h2>
      )}
      {subtitle && (
        <p className="text-[#9CA3AF] text-base md:text-lg leading-relaxed max-w-xl mx-auto">
          {subtitle}
        </p>
      )}
    </FadeIn>
  );
}
