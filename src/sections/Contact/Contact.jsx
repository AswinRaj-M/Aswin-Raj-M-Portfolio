import React from 'react';
import SectionTitle from '../../components/common/SectionTitle';
import FadeIn from '../../components/animations/FadeIn';
import Button from '../../components/common/Button';
import { Mail, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon } from '../../components/common/Icons';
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

        <FadeIn className="p-8 sm:p-12 rounded-3xl bg-[#12121B] border border-[#252535] shadow-[0_0_50px_rgba(139,92,246,0.1)] relative overflow-hidden flex flex-col items-center">
          <div className="absolute top-0 right-0 w-48 h-48 bg-[#8B5CF6]/10 rounded-full blur-3xl pointer-events-none" />

          {/* Email Address Pill & Direct Send Email Button */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8 w-full max-w-lg">
            <a
              href={personalData.socials.email}
              className="inline-flex items-center gap-3 px-6 py-3.5 rounded-2xl bg-[#08080D] border border-[#252535] hover:border-[#8B5CF6]/60 text-[#F5F3FF] font-semibold text-sm transition-all hover:shadow-[0_0_25px_rgba(139,92,246,0.25)] flex-1 justify-center"
            >
              <Mail className="text-[#8B5CF6]" size={18} />
              <span>aswinlalu645@gmail.com</span>
            </a>

            <Button variant="primary" href={personalData.socials.email} icon={<Send size={16} />}>
              Send Direct Email
            </Button>
          </div>

          {/* Social Profiles Grid */}
          <div className="flex items-center justify-center gap-4 pt-6 border-t border-[#252535] w-full">
            <a
              href={personalData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#08080D] border border-[#252535] text-xs font-semibold text-[#9CA3AF] hover:text-[#F5F3FF] hover:border-[#8B5CF6]/50 hover:bg-[#8B5CF6]/10 transition-all"
            >
              <GithubIcon size={16} />
              <span>GitHub</span>
            </a>
            <a
              href={personalData.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#08080D] border border-[#252535] text-xs font-semibold text-[#9CA3AF] hover:text-[#F5F3FF] hover:border-[#8B5CF6]/50 hover:bg-[#8B5CF6]/10 transition-all"
            >
              <LinkedinIcon size={16} />
              <span>LinkedIn</span>
            </a>
            <a
              href={personalData.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#08080D] border border-[#252535] text-xs font-semibold text-[#9CA3AF] hover:text-[#F5F3FF] hover:border-[#8B5CF6]/50 hover:bg-[#8B5CF6]/10 transition-all"
            >
              <InstagramIcon size={16} className="text-[#E1306C]" />
              <span>Instagram</span>
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
