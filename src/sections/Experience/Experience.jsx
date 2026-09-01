import SectionTitle from '../../components/common/SectionTitle';
import FadeIn from '../../components/animations/FadeIn';

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#10101A] relative border-t border-[#252535]">
      <div className="max-w-4xl mx-auto">
        <SectionTitle
          badge="TIMELINE"
          title="Work Experience."
          subtitle="My professional journey and development background."
        />

        <FadeIn className="relative border-l-2 border-[#252535] ml-4 sm:ml-8 pl-6 sm:pl-8 space-y-12">
          <div className="relative group">
            <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-[#8B5CF6] shadow-[0_0_15px_#8B5CF6]" />
            <span className="text-xs font-semibold text-[#8B5CF6] uppercase tracking-wider">
              2024 — Present
            </span>
            <h3 className="text-xl font-bold text-[#F5F3FF] mt-1">Full Stack Developer</h3>
            <p className="text-sm font-medium text-[#A78BFA] mb-3">Independent / Freelance</p>
            <p className="text-sm text-[#9CA3AF] leading-relaxed">
              Designing and developing custom web applications for clients, emphasizing modern React user interfaces, performant APIs, and clean scalable code.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
