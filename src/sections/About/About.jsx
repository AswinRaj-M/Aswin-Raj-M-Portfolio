import SectionTitle from '../../components/common/SectionTitle';
import FadeIn from '../../components/animations/FadeIn';

export default function About() {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#10101A] relative border-t border-[#252535]">
      <div className="max-w-5xl mx-auto">
        <SectionTitle
          badge="ABOUT ME"
          title="Crafting modern web experiences."
          subtitle="Passionate software developer dedicated to building responsive, intuitive, and performant web applications."
        />

        <FadeIn className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-[#12121B] border border-[#252535] hover:border-[#8B5CF6]/40 transition-all">
            <h3 className="text-xl font-bold text-[#F5F3FF] mb-2">Frontend Mastery</h3>
            <p className="text-sm text-[#9CA3AF] leading-relaxed">
              Specialized in React, Next.js, and modern CSS frameworks like Tailwind to build dynamic, animated interfaces.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-[#12121B] border border-[#252535] hover:border-[#8B5CF6]/40 transition-all">
            <h3 className="text-xl font-bold text-[#F5F3FF] mb-2">Backend Architecture</h3>
            <p className="text-sm text-[#9CA3AF] leading-relaxed">
              Experience constructing RESTful APIs, server side logic, and database schemas with Node.js, Express, and MongoDB.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-[#12121B] border border-[#252535] hover:border-[#8B5CF6]/40 transition-all">
            <h3 className="text-xl font-bold text-[#F5F3FF] mb-2">Clean Code & UI</h3>
            <p className="text-sm text-[#9CA3AF] leading-relaxed">
              Focusing on scalable component structures, responsive layouts, performance optimization, and delightful micro-interactions.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
