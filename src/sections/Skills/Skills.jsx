import SectionTitle from '../../components/common/SectionTitle';
import FadeIn from '../../components/animations/FadeIn';

const skillsList = [
  { name: "React.js", category: "Frontend", level: "Advanced" },
  { name: "JavaScript (ES6+)", category: "Language", level: "Advanced" },
  { name: "Node.js", category: "Backend", level: "Intermediate" },
  { name: "MongoDB", category: "Database", level: "Intermediate" },
  { name: "Express.js", category: "Backend", level: "Intermediate" },
  { name: "Tailwind CSS", category: "Styling", level: "Advanced" },
  { name: "Framer Motion", category: "Animation", level: "Intermediate" },
  { name: "Git & GitHub", category: "Tools", level: "Advanced" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#08080D] relative border-t border-[#252535]">
      <div className="max-w-5xl mx-auto">
        <SectionTitle
          badge="TECH STACK"
          title="Skills & Technologies."
          subtitle="Tools and frameworks I use to bring ideas to life."
        />

        <FadeIn className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {skillsList.map((skill) => (
            <div
              key={skill.name}
              className="p-5 rounded-2xl bg-[#12121B] border border-[#252535] hover:border-[#8B5CF6]/50 hover:shadow-[0_0_20px_rgba(139,92,246,0.2)] transition-all group"
            >
              <span className="text-xs font-semibold text-[#8B5CF6] uppercase tracking-wider block mb-1">
                {skill.category}
              </span>
              <h4 className="text-base font-bold text-[#F5F3FF] group-hover:text-[#A78BFA] transition-colors">
                {skill.name}
              </h4>
            </div>
          ))}
        </FadeIn>
      </div>
    </section>
  );
}
