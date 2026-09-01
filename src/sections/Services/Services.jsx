import SectionTitle from '../../components/common/SectionTitle';
import FadeIn from '../../components/animations/FadeIn';
import { Layout, Server, Zap } from 'lucide-react';

export default function Services() {
  return (
    <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#08080D] relative border-t border-[#252535]">
      <div className="max-w-5xl mx-auto">
        <SectionTitle
          badge="SERVICES"
          title="What I offer."
          subtitle="Tailored web development solutions built with modern technology stacks."
        />

        <FadeIn className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-[#12121B] border border-[#252535] hover:border-[#8B5CF6]/50 transition-all group">
            <div className="p-3 w-fit rounded-xl bg-[#8B5CF6]/10 text-[#8B5CF6] mb-4 group-hover:scale-110 transition-transform">
              <Layout size={24} />
            </div>
            <h3 className="text-lg font-bold text-[#F5F3FF] mb-2">Web Application Dev</h3>
            <p className="text-sm text-[#9CA3AF] leading-relaxed">
              Building interactive single-page applications using React.js and modern state management.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#12121B] border border-[#252535] hover:border-[#8B5CF6]/50 transition-all group">
            <div className="p-3 w-fit rounded-xl bg-[#8B5CF6]/10 text-[#8B5CF6] mb-4 group-hover:scale-110 transition-transform">
              <Server size={24} />
            </div>
            <h3 className="text-lg font-bold text-[#F5F3FF] mb-2">API & Backend Services</h3>
            <p className="text-sm text-[#9CA3AF] leading-relaxed">
              Designing robust RESTful endpoints and database integration with Node.js and Express.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#12121B] border border-[#252535] hover:border-[#8B5CF6]/50 transition-all group">
            <div className="p-3 w-fit rounded-xl bg-[#8B5CF6]/10 text-[#8B5CF6] mb-4 group-hover:scale-110 transition-transform">
              <Zap size={24} />
            </div>
            <h3 className="text-lg font-bold text-[#F5F3FF] mb-2">Performance & UI Refinement</h3>
            <p className="text-sm text-[#9CA3AF] leading-relaxed">
              Optimizing user experience with smooth Framer Motion animations and dark mode aesthetics.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
