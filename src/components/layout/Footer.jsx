import React from 'react';
import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon } from '../common/Icons';
import { personalData } from '../../data/personalData';

export default function Footer() {
  return (
    <footer className="py-12 px-4 border-t border-[#252535] bg-[#08080D] text-[#9CA3AF] text-sm">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Logo & Copyright */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <a href="#home" className="text-lg font-black text-[#F5F3FF] tracking-tight">
            ASWIN RAJ M<span className="text-[#8B5CF6]">.</span>
          </a>
          <span className="hidden sm:inline text-[#252535]">|</span>
          <p>© {new Date().getFullYear()} Aswin Raj M. All rights reserved.</p>
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-3">
          <a
            href={personalData.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-[#10101A] border border-[#252535] text-[#9CA3AF] hover:text-[#F5F3FF] hover:border-[#8B5CF6]/50 hover:bg-[#8B5CF6]/10 transition-all"
            aria-label="GitHub Profile"
          >
            <GithubIcon size={18} />
          </a>
          <a
            href={personalData.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-[#10101A] border border-[#252535] text-[#9CA3AF] hover:text-[#F5F3FF] hover:border-[#8B5CF6]/50 hover:bg-[#8B5CF6]/10 transition-all"
            aria-label="LinkedIn Profile"
          >
            <LinkedinIcon size={18} />
          </a>
          <a
            href={personalData.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-[#10101A] border border-[#252535] text-[#9CA3AF] hover:text-[#F5F3FF] hover:border-[#8B5CF6]/50 hover:bg-[#8B5CF6]/10 transition-all"
            aria-label="Instagram Profile"
          >
            <InstagramIcon size={18} />
          </a>
          <a
            href={personalData.socials.email}
            className="p-2.5 rounded-xl bg-[#10101A] border border-[#252535] text-[#9CA3AF] hover:text-[#F5F3FF] hover:border-[#8B5CF6]/50 hover:bg-[#8B5CF6]/10 transition-all"
            aria-label="Send Email"
          >
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
