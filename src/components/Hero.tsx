import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { 
  ArrowRight, 
  Terminal, 
  Mail, 
  FileText, 
  ChevronDown, 
  Orbit, 
  Cpu
} from 'lucide-react';
import { GithubIcon } from './Icons';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      
      {/* Decorative Celestial Radial Rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] sm:w-[850px] sm:h-[850px] rounded-full border border-[#5AA9FF]/10 pointer-events-none animate-pulse-slow"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] sm:w-[600px] sm:h-[600px] rounded-full border border-[#B7B8FF]/10 pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] h-[240px] sm:w-[350px] sm:h-[350px] rounded-full border border-[#123F65]/30 pointer-events-none"></div>

      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
        
        {/* Academic Status & Institution Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#071426]/90 border border-[#5AA9FF]/30 text-xs text-[#5AA9FF] font-mono tracking-wide mb-6 shadow-[0_0_15px_rgba(90,169,255,0.2)]">
          <span className="w-2 h-2 rounded-full bg-[#5AA9FF] animate-ping"></span>
          <span>{PERSONAL_INFO.institution}</span>
          <span className="text-[#AAB8CC]">•</span>
          <span className="text-[#F3F8FF]">{PERSONAL_INFO.academicStatus}</span>
        </div>

        {/* Large Editorial Heading */}
        <h1 className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-white mb-4">
          <span className="text-gradient-celestial">{PERSONAL_INFO.name}</span>
        </h1>

        {/* Professional Positioning */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-sm sm:text-base md:text-lg font-medium text-[#AAB8CC] mb-6 max-w-3xl">
          <span className="flex items-center gap-1.5 text-white">
            <Cpu className="w-4 h-4 text-[#5AA9FF]" />
            Computer Science & AI
          </span>
          <span className="text-[#5AA9FF]/60">•</span>
          <span>Software Engineering</span>
          <span className="text-[#5AA9FF]/60">•</span>
          <span>Artificial Intelligence</span>
          <span className="text-[#5AA9FF]/60">•</span>
          <span className="text-[#B7B8FF]">Building Interactive Systems</span>
        </div>

        {/* Original Tagline */}
        <p className="font-body text-base sm:text-lg md:text-xl text-[#F3F8FF]/90 max-w-3xl mb-10 leading-relaxed font-normal">
          "{PERSONAL_INFO.tagline}"
        </p>

        {/* Interactive Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4 mb-14">
          
          {/* Explore Projects */}
          <a
            href="#projects"
            className="px-6 py-3 rounded-full text-sm font-semibold bg-gradient-to-r from-[#5AA9FF] to-[#B7B8FF] text-[#050711] hover:shadow-[0_0_30px_rgba(90,169,255,0.5)] transition-all flex items-center gap-2 group"
          >
            <Orbit className="w-4 h-4 text-[#050711] group-hover:rotate-45 transition-transform" />
            <span>Explore My Work</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>

          {/* S&AI Contributions (Rubric Critical) */}
          <a
            href="#contributions"
            className="px-5 py-3 rounded-full text-sm font-semibold celestial-glass text-white border border-[#5AA9FF]/40 hover:border-[#5AA9FF] hover:bg-[#5AA9FF]/15 transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(90,169,255,0.15)]"
          >
            <Terminal className="w-4 h-4 text-[#5AA9FF]" />
            <span>Open-Source Contributions (10 Tasks)</span>
          </a>

          {/* GitHub Profile */}
          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-3 rounded-full text-sm font-medium bg-[#071426] text-[#AAB8CC] hover:text-white border border-white/10 hover:border-[#5AA9FF]/40 transition-all flex items-center gap-2"
          >
            <GithubIcon className="w-4 h-4 text-[#AAB8CC]" />
            <span>GitHub</span>
          </a>

          {/* Contact Me */}
          <a
            href="#contact"
            className="px-4 py-3 rounded-full text-sm font-medium bg-[#071426] text-[#AAB8CC] hover:text-white border border-white/10 hover:border-[#5AA9FF]/40 transition-all flex items-center gap-2"
          >
            <Mail className="w-4 h-4" />
            <span>Contact</span>
          </a>

          {/* CV Link */}
          <a
            href={PERSONAL_INFO.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-3 rounded-full text-sm font-medium bg-[#071426] text-[#B7B8FF] hover:text-white border border-[#B7B8FF]/20 hover:border-[#B7B8FF]/60 transition-all flex items-center gap-2"
          >
            <FileText className="w-4 h-4" />
            <span>CV</span>
          </a>
        </div>

        {/* Scroll Indicator */}
        <a
          href="#about"
          className="inline-flex flex-col items-center gap-2 text-xs font-mono text-[#AAB8CC] hover:text-[#5AA9FF] transition-colors"
          aria-label="Scroll to About Me section"
        >
          <span className="tracking-widest uppercase text-[10px]">Descend to Observatory</span>
          <ChevronDown className="w-4 h-4 animate-bounce text-[#5AA9FF]" />
        </a>

      </div>
    </section>
  );
};
