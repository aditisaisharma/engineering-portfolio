import React, { useState } from 'react';
import { SKILLS_EVIDENCE } from '../data/portfolioData';
import { Cpu, ExternalLink, Filter, CheckCircle2, ArrowRight } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Programming',
    'AI & LLM Systems',
    'Software Engineering & Verification',
    'Web & Frontend',
  ];

  const filteredSkills = selectedCategory === 'All'
    ? SKILLS_EVIDENCE
    : SKILLS_EVIDENCE.filter(item => item.category === selectedCategory);

  return (
    <section id="skills" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      
      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#5AA9FF]/10 border border-[#5AA9FF]/30 text-xs font-mono text-[#5AA9FF] mb-3">
          <Cpu className="w-3.5 h-3.5" />
          <span>02 // SECTION: TECHNICAL SKILLS</span>
        </div>
        <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
          Evidence-Backed Skill Explorer
        </h2>
        <p className="font-body text-[#AAB8CC] text-sm sm:text-base max-w-2xl mt-3">
          Every skill listed is backed by verifiable code implementations, open-source pull requests, or deployed applications. No arbitrary percentages or unverified claims.
        </p>
        <div className="w-20 h-1 bg-gradient-to-r from-[#5AA9FF] to-[#B7B8FF] rounded-full mt-4"></div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
        <span className="text-xs font-mono text-[#AAB8CC] flex items-center gap-1.5 mr-2">
          <Filter className="w-3.5 h-3.5 text-[#5AA9FF]" /> Filter:
        </span>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
              selectedCategory === cat
                ? "bg-[#5AA9FF] text-[#050711] font-semibold shadow-[0_0_15px_rgba(90,169,255,0.4)]"
                : "bg-[#071426] text-[#AAB8CC] border border-white/10 hover:border-[#5AA9FF]/40 hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Skill Cards Grid (SKILL → PROJECT → IMPLEMENTATION → EVIDENCE) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredSkills.map((item, index) => (
          <div
            key={index}
            className="celestial-glass rounded-xl p-5 border border-[#5AA9FF]/20 hover:border-[#5AA9FF]/50 transition-all celestial-glass-hover flex flex-col justify-between group"
          >
            <div>
              {/* Category Pill & Skill Name */}
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#5AA9FF] bg-[#5AA9FF]/10 px-2 py-0.5 rounded border border-[#5AA9FF]/20">
                  {item.category}
                </span>
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              </div>

              <h3 className="font-display font-bold text-lg text-white group-hover:text-[#5AA9FF] transition-colors mb-3">
                {item.skill}
              </h3>

              {/* Demonstrated Project Link */}
              <div className="mb-3 text-xs bg-[#050711]/60 rounded-lg p-2.5 border border-white/5">
                <span className="text-[#AAB8CC] block text-[10px] uppercase font-mono tracking-wider mb-0.5">
                  Demonstrated In
                </span>
                <a
                  href={item.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#5AA9FF] hover:underline font-semibold flex items-center gap-1"
                >
                  <span>{item.projectDemonstrated}</span>
                  <ExternalLink className="w-3 h-3 inline-block" />
                </a>
              </div>

              {/* Concrete Implementation Detail */}
              <p className="text-xs text-[#AAB8CC] leading-relaxed mb-4">
                {item.concreteImplementation}
              </p>
            </div>

            {/* Direct Verification Link */}
            <div className="pt-3 border-t border-white/10">
              <a
                href={item.evidenceLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#B7B8FF] hover:text-white transition-colors group/link"
              >
                <span>{item.evidenceLabel}</span>
                <ArrowRight className="w-3 h-3 group-hover/link:translate-x-1 transition-transform" />
              </a>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
};
