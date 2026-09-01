import SectionTitle from '../../components/common/SectionTitle';
import FadeIn from '../../components/animations/FadeIn';
import Button from '../../components/common/Button';
import { Mail, Send } from 'lucide-react';
import { personalData } from '../../data/personalData';

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#10101A] relative border-t border-[#252535]">
      <div className="max-w-4xl mx-auto text-center">
        <SectionTitle
          badge="GET IN TOUCH"
          title="Let's build something awesome."
          subtitle="Have a project in mind or looking for a MERN stack developer? Send a message and let's connect."
        />

        <FadeIn className="p-8 sm:p-12 rounded-3xl bg-[#12121B] border border-[#252535] shadow-[0_0_50px_rgba(139,92,246,0.1)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-[#8B5CF6]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a
              href={personalData.socials.email}
              className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-[#08080D] border border-[#252535] hover:border-[#8B5CF6]/60 text-[#F5F3FF] font-semibold text-sm transition-all hover:shadow-[0_0_25px_rgba(139,92,246,0.25)]"
            >
              <Mail className="text-[#8B5CF6]" size={20} />
              <span>{personalData.socials.email.replace('mailto:', '')}</span>
            </a>

            <Button variant="primary" href={personalData.socials.email} icon={<Send size={16} />}>
              Send Direct Email
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
