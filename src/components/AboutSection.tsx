import React from 'react';
import { PERSONAL_INFO, ABOUT_TEXT } from '../data/portfolioData';
import { GraduationCap, MapPin, Compass, Search, ShieldCheck, Layers, GitPullRequest } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      
      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#5AA9FF]/10 border border-[#5AA9FF]/30 text-xs font-mono text-[#5AA9FF] mb-3">
          <Compass className="w-3.5 h-3.5" />
          <span>01 // SECTION: ABOUT ME</span>
        </div>
        <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
          Engineering Philosophy & Origins
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-[#5AA9FF] to-[#B7B8FF] rounded-full mt-4"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Academic & Origin Card */}
        <div className="lg:col-span-5 space-y-6">
          <div className="celestial-glass rounded-2xl p-6 sm:p-8 border border-[#5AA9FF]/20 relative overflow-hidden group">
            
            {/* Luminous Background Accent */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#5AA9FF]/10 rounded-full blur-3xl pointer-events-none group-hover:bg-[#5AA9FF]/20 transition-all"></div>

            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#0B1F3A] to-[#123F65] border border-[#5AA9FF]/40 flex items-center justify-center shadow-[0_0_20px_rgba(90,169,255,0.25)]">
                <GraduationCap className="w-7 h-7 text-[#5AA9FF]" />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-white">{PERSONAL_INFO.name}</h3>
                <p className="text-xs font-mono text-[#5AA9FF]">{PERSONAL_INFO.academicStatus}</p>
              </div>
            </div>

            <div className="space-y-4 text-sm text-[#AAB8CC] border-t border-white/10 pt-5">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#5AA9FF] shrink-0 mt-0.5" />
                <div>
                  <span className="text-white font-medium block">Institution</span>
                  <span>{PERSONAL_INFO.institution}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Layers className="w-4 h-4 text-[#B7B8FF] shrink-0 mt-0.5" />
                <div>
                  <span className="text-white font-medium block">Specialization</span>
                  <span>Computer Science & Artificial Intelligence</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <GitPullRequest className="w-4 h-4 text-[#5AA9FF] shrink-0 mt-0.5" />
                <div>
                  <span className="text-white font-medium block">Open-Source Track Record</span>
                  <span>10 Verified S&AI Curriculum Contributions in Java</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between text-xs font-mono text-[#AAB8CC]">
              <span>VERIFICATION STATUS</span>
              <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold">
                <ShieldCheck className="w-4 h-4" />
                ACADEMIC CREDENTIALS VERIFIED
              </span>
            </div>

          </div>
        </div>

        {/* Right Column: Narrative Biography & Core Directives */}
        <div className="lg:col-span-7 space-y-6">
          <div className="celestial-glass rounded-2xl p-6 sm:p-8 border border-[#5AA9FF]/20 relative">
            
            <h3 className="font-display font-semibold text-lg sm:text-xl text-white mb-4 flex items-center gap-2">
              <Search className="w-5 h-5 text-[#5AA9FF]" />
              Understanding Systems Through First-Principles Building
            </h3>

            {/* Exactly 3-5 Sentences Authentic Biography */}
            <p className="font-body text-[#F3F8FF]/95 text-base sm:text-lg leading-relaxed mb-6 font-normal">
              {ABOUT_TEXT}
            </p>

            {/* Engineering Triad */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/10">
              
              <div className="bg-[#071426]/70 rounded-xl p-4 border border-[#5AA9FF]/15">
                <div className="text-[#5AA9FF] font-mono text-xs font-semibold mb-1 uppercase tracking-wider">Pillar 01</div>
                <div className="font-display text-sm font-bold text-white mb-1">Visual Transparency</div>
                <p className="text-xs text-[#AAB8CC] leading-relaxed">
                  Translating mathematical mechanics into inspectable visual pipelines like MorphoLLM.
                </p>
              </div>

              <div className="bg-[#071426]/70 rounded-xl p-4 border border-[#5AA9FF]/15">
                <div className="text-[#B7B8FF] font-mono text-xs font-semibold mb-1 uppercase tracking-wider">Pillar 02</div>
                <div className="font-display text-sm font-bold text-white mb-1">Boundary Verification</div>
                <p className="text-xs text-[#AAB8CC] leading-relaxed">
                  Validating edge invariants through mutation suites and isolated reference checkers.
                </p>
              </div>

              <div className="bg-[#071426]/70 rounded-xl p-4 border border-[#5AA9FF]/15">
                <div className="text-emerald-400 font-mono text-xs font-semibold mb-1 uppercase tracking-wider">Pillar 03</div>
                <div className="font-display text-sm font-bold text-white mb-1">Empirical Telemetry</div>
                <p className="text-xs text-[#AAB8CC] leading-relaxed">
                  Real-time streaming token latency metrics and O(N) complexity benchmarking in Ochre.
                </p>
              </div>

            </div>

          </div>
        </div>

      </div>

    </section>
  );
};
