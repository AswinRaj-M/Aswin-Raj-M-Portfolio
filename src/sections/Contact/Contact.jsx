import { useEffect, useState } from 'react';
import SectionTitle from '../../components/common/SectionTitle';
import FadeIn from '../../components/animations/FadeIn';
import Button from '../../components/common/Button';
import { Copy, ExternalLink, Mail, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon } from '../../components/common/Icons';
import { personalData } from '../../data/personalData';

export default function Contact() {
  const [copyState, setCopyState] = useState('idle');

  useEffect(() => {
    if (copyState !== 'copied') return;
    const timer = setTimeout(() => setCopyState('idle'), 2500);
    return () => clearTimeout(timer);
  }, [copyState]);

  async function copyEmail() {
    setCopyState('copying');
    try {
      await navigator.clipboard.writeText(personalData.email);
      setCopyState('copied');
    } catch {
      setCopyState('failed');
    }
  }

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

          <div className="relative mb-8 flex w-full flex-col items-center gap-5">
            <div className="flex max-w-full flex-wrap items-center justify-center gap-x-4 gap-y-1 rounded-2xl border border-[#252535] bg-[#08080D] px-4 py-2">
              <span className="inline-flex min-w-0 items-center gap-2 text-sm font-semibold text-[#F5F3FF]">
                <Mail className="shrink-0 text-[#8B5CF6]" size={17} aria-hidden="true" />
                <span className="select-text break-all">{personalData.email}</span>
              </span>
              <button type="button" onClick={copyEmail} disabled={copyState === 'copying'}
                className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg px-2 text-xs font-semibold text-[#C4B5FD] hover:bg-[#8B5CF6]/10 focus-visible:outline-2 focus-visible:outline-[#A78BFA]">
                <Copy size={14} aria-hidden="true" />
                <span aria-live="polite">{copyState === 'copied' ? 'Copied' : 'Copy email'}</span>
              </button>
            </div>
            {copyState === 'failed' && <p role="status" className="text-sm text-[#C4B5FD]">Select the address above to copy it manually.</p>}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button variant="primary" href={personalData.socials.email} icon={<Send size={16} />}>
                Send Direct Email
              </Button>
              <Button variant="secondary" href={personalData.gmailComposeUrl} target="_blank" rel="noopener noreferrer" icon={<ExternalLink size={16} />}>
                Open in Gmail
              </Button>
            </div>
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
