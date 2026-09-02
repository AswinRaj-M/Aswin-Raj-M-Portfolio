import React from 'react';
import SectionTitle from '../../components/common/SectionTitle';
import FadeIn from '../../components/animations/FadeIn';
import aswinImage from '../../assets/images/aswin.jpg';
import { personalData } from '../../data/personalData';
import { Code2, Cpu, Zap, Sparkles } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#10101A] relative border-t border-[#252535] overflow-hidden">
      {/* Ambient Background Glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-[#8B5CF6]/10 rounded-full blur-[140px] pointer-events-none" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <SectionTitle
          badge="ABOUT ME"
          title="Crafting modern web experiences."
          subtitle="Passionate MERN stack developer dedicated to building responsive, intuitive, and performant web applications."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mt-12">
          {/* Photo Column */}
          <FadeIn className="lg:col-span-5 flex justify-center">
            <div className="relative group max-w-sm w-full">
              {/* Outer Decorative Glow Frame */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-[#8B5CF6] via-[#61DAFB] to-[#8B5CF6] opacity-30 group-hover:opacity-75 blur-lg transition duration-500" />
              
              {/* Main Image Container */}
              <div className="relative rounded-2xl bg-[#12121B] border border-[#252535] overflow-hidden p-2 shadow-2xl">
                <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-[#08080D]">
                  <img
                    src={aswinImage}
                    alt={personalData.name}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#10101A] via-transparent to-transparent opacity-80" />
                  
                  {/* Floating Badge on Image */}
                  <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-[#10101A]/85 border border-[#8B5CF6]/40 backdrop-blur-md flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-[#F5F3FF]">{personalData.name}</h4>
                      <p className="text-[10px] font-semibold text-[#A78BFA]">{personalData.title}</p>
                    </div>
                    <span className="flex h-2.5 w-2.5 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8B5CF6] opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#8B5CF6]"></span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Details & Highlights Column */}
          <FadeIn className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#F5F3FF]">
                Hi, I'm <span className="text-gradient">{personalData.name}</span>
              </h3>
              <p className="text-[#9CA3AF] text-sm sm:text-base leading-relaxed">
                I am a full-stack MERN developer with a strong foundation in modern frontend architecture and real-time backend systems. From building event booking platforms with live notification systems to real-time chat applications powered by Socket.io, I focus on delivering seamless user experiences with clean, maintainable code.
              </p>
            </div>

            {/* Feature Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-[#12121B] border border-[#252535] hover:border-[#8B5CF6]/40 transition-all">
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="p-2 rounded-lg bg-[#8B5CF6]/10 text-[#A78BFA]">
                    <Code2 size={18} />
                  </div>
                  <h4 className="text-sm font-bold text-[#F5F3FF]">Frontend Mastery</h4>
                </div>
                <p className="text-xs text-[#9CA3AF] leading-relaxed">
                  React, JavaScript (ES6+), Tailwind CSS, Framer Motion, responsive UI/UX designs.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#12121B] border border-[#252535] hover:border-[#8B5CF6]/40 transition-all">
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="p-2 rounded-lg bg-[#61DAFB]/10 text-[#61DAFB]">
                    <Cpu size={18} />
                  </div>
                  <h4 className="text-sm font-bold text-[#F5F3FF]">Backend & APIs</h4>
                </div>
                <p className="text-xs text-[#9CA3AF] leading-relaxed">
                  Node.js, Express.js, MongoDB database schemas, RESTful API design & architecture.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#12121B] border border-[#252535] hover:border-[#8B5CF6]/40 transition-all">
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="p-2 rounded-lg bg-[#8B5CF6]/10 text-[#A78BFA]">
                    <Zap size={18} />
                  </div>
                  <h4 className="text-sm font-bold text-[#F5F3FF]">Real-Time WebSockets</h4>
                </div>
                <p className="text-xs text-[#9CA3AF] leading-relaxed">
                  Socket.io integration for instant messaging apps & real-time notification systems.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#12121B] border border-[#252535] hover:border-[#8B5CF6]/40 transition-all">
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="p-2 rounded-lg bg-[#61DAFB]/10 text-[#61DAFB]">
                    <Sparkles size={18} />
                  </div>
                  <h4 className="text-sm font-bold text-[#F5F3FF]">Clean Code & Quality</h4>
                </div>
                <p className="text-xs text-[#9CA3AF] leading-relaxed">
                  Scalable components, state management, performance optimization & best practices.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
