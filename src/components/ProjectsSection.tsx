import React, { useState } from 'react';
import { FLAGSHIP_PROJECTS, SECONDARY_PROJECTS } from '../data/portfolioData';
import { Project } from '../types/portfolio';
import { ProjectModal } from './ProjectModal';
import { 
  Orbit, 
  ExternalLink, 
  Sparkles, 
  ArrowRight,
  Presentation
} from 'lucide-react';
import { GithubIcon } from './Icons';

export const ProjectsSection: React.FC = () => {
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      
      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#5AA9FF]/10 border border-[#5AA9FF]/30 text-xs font-mono text-[#5AA9FF] mb-3">
          <Orbit className="w-3.5 h-3.5 text-[#5AA9FF]" />
          <span>04 // SECTION: PROJECTS (2.5 MARKS)</span>
        </div>
        <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
          Flagship Case Studies & Hackathon Gallery
        </h2>
        <p className="font-body text-[#AAB8CC] text-sm sm:text-base max-w-3xl mt-3">
          Detailed architectural breakdowns of individually authored LLM systems, followed by collaborative collegiate hackathon platforms. Click any project for its comprehensive case study.
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-[#5AA9FF] via-[#B7B8FF] to-[#5AA9FF] rounded-full mt-4"></div>
      </div>

      {/* PART 1: TWO FLAGSHIP CASE STUDIES */}
      <div className="space-y-12 mb-20">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-[#5AA9FF] animate-ping"></div>
          <h3 className="font-display font-bold text-xl sm:text-2xl text-white tracking-tight">
            Flagship Engineering Projects (Individually Owned Repositories)
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {FLAGSHIP_PROJECTS.map((proj) => (
            <div
              key={proj.id}
              className="celestial-glass rounded-3xl p-6 sm:p-8 border-2 border-[#5AA9FF]/30 hover:border-[#5AA9FF]/70 transition-all celestial-glass-hover flex flex-col justify-between group relative overflow-hidden shadow-[0_0_30px_rgba(7,20,38,0.6)]"
            >
              {/* Luminous Orb Background */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-[#5AA9FF]/15 via-[#B7B8FF]/5 to-transparent rounded-full blur-3xl pointer-events-none group-hover:scale-110 transition-transform"></div>

              <div>
                {/* Header Pills */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#5AA9FF] bg-[#5AA9FF]/15 px-3 py-1 rounded-full border border-[#5AA9FF]/30 font-semibold">
                    {proj.badge}
                  </span>
                  <span className="text-xs font-mono text-[#AAB8CC]">
                    {proj.classification}
                  </span>
                </div>

                {/* Title & Tagline */}
                <h4 className="font-display font-extrabold text-2xl sm:text-3xl text-white group-hover:text-[#5AA9FF] transition-colors mb-2">
                  {proj.title}
                </h4>
                <p className="font-body text-sm text-[#AAB8CC] leading-relaxed mb-6">
                  {proj.tagline}
                </p>

                {/* Problem & Solution Mini Cards */}
                <div className="space-y-3 mb-6">
                  <div className="bg-[#050711]/70 rounded-xl p-3.5 border border-white/5">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-amber-300 font-bold block mb-1">
                      Problem Context
                    </span>
                    <p className="text-xs text-[#F3F8FF]/85 leading-relaxed line-clamp-2">
                      {proj.problem}
                    </p>
                  </div>

                  <div className="bg-[#050711]/70 rounded-xl p-3.5 border border-[#5AA9FF]/20">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#5AA9FF] font-bold block mb-1">
                      Architectural Solution
                    </span>
                    <p className="text-xs text-[#F3F8FF]/85 leading-relaxed line-clamp-2">
                      {proj.solution}
                    </p>
                  </div>
                </div>

                {/* Key Features Preview */}
                <div className="mb-6">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#AAB8CC] block mb-2 font-medium">
                    Core Technical Features
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {proj.features.slice(0, 4).map((f, i) => (
                      <span key={i} className="text-[11px] px-2.5 py-1 rounded-md bg-[#071426] text-[#F3F8FF]/90 border border-white/10">
                        {f}
                      </span>
                    ))}
                    {proj.features.length > 4 && (
                      <span className="text-[11px] px-2 py-1 rounded-md bg-[#5AA9FF]/10 text-[#5AA9FF] border border-[#5AA9FF]/20 font-mono">
                        +{proj.features.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Verified Tech Stack */}
                <div className="mb-6 flex flex-wrap gap-1.5">
                  {proj.technologies.map((t) => (
                    <span key={t} className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#123F65]/40 text-[#5AA9FF] border border-[#5AA9FF]/20">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons Row */}
              <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <button
                  onClick={() => setActiveModalProject(proj)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#5AA9FF] text-[#050711] hover:shadow-[0_0_20px_rgba(90,169,255,0.4)] transition-all flex items-center gap-1.5"
                >
                  <span>Open Full Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <div className="flex items-center gap-2">
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-[#071426] text-[#AAB8CC] hover:text-white border border-white/10 hover:border-[#5AA9FF]/40 transition-colors"
                      title="Live Deployment"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                  {proj.githubUrl && (
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-[#071426] text-[#AAB8CC] hover:text-white border border-white/10 hover:border-[#5AA9FF]/40 transition-colors"
                      title="GitHub Repository"
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* PART 2: SECONDARY HACKATHON & COMMUNITY GALLERY */}
      <div>
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Sparkles className="w-4 h-4 text-[#B7B8FF]" />
            <h3 className="font-display font-bold text-xl sm:text-2xl text-white tracking-tight">
              Collegiate Hackathon & Team Projects Gallery
            </h3>
          </div>
          <span className="text-xs font-mono text-[#AAB8CC] hidden sm:inline">
            Transparent Team & Role Disclosures
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SECONDARY_PROJECTS.map((proj) => (
            <div
              key={proj.id}
              className="celestial-glass rounded-2xl p-6 border border-[#5AA9FF]/20 hover:border-[#5AA9FF]/50 transition-all celestial-glass-hover flex flex-col justify-between group"
            >
              <div>
                {/* Badge & Classification */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#B7B8FF] bg-[#B7B8FF]/10 px-2.5 py-0.5 rounded border border-[#B7B8FF]/20">
                    {proj.badge}
                  </span>
                  <span className="text-[10px] font-mono text-[#AAB8CC]">
                    {proj.classification}
                  </span>
                </div>

                <h4 className="font-display font-bold text-xl text-white group-hover:text-[#5AA9FF] transition-colors mb-1.5">
                  {proj.title}
                </h4>
                <p className="text-xs sm:text-sm text-[#AAB8CC] leading-relaxed mb-4">
                  {proj.tagline}
                </p>

                {/* Individual Contribution Callout */}
                <div className="bg-[#050711]/60 rounded-xl p-3 border border-white/5 mb-4 text-xs">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#5AA9FF] block mb-0.5 font-semibold">
                    My Verified Role / Contribution
                  </span>
                  <p className="text-[#F3F8FF]/90">
                    {proj.individualContribution}
                  </p>
                </div>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1 mb-5">
                  {proj.technologies.map((t) => (
                    <span key={t} className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#071426] text-[#AAB8CC] border border-white/5">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                <button
                  onClick={() => setActiveModalProject(proj)}
                  className="text-xs font-mono font-medium text-[#5AA9FF] hover:text-white transition-colors flex items-center gap-1"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-3 h-3" />
                </button>

                <div className="flex items-center gap-2">
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#5AA9FF]/10 text-[#5AA9FF] border border-[#5AA9FF]/30 hover:bg-[#5AA9FF]/20 flex items-center gap-1"
                    >
                      <span>Demo</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  )}
                  {proj.githubUrl && (
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white/5 text-[#AAB8CC] hover:text-white border border-white/10 flex items-center gap-1"
                    >
                      <GithubIcon className="w-2.5 h-2.5" />
                      <span>Code</span>
                    </a>
                  )}
                  {proj.presentationUrl && (
                    <a
                      href={proj.presentationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#B7B8FF]/10 text-[#B7B8FF] border border-[#B7B8FF]/20 flex items-center gap-1"
                    >
                      <Presentation className="w-2.5 h-2.5" />
                      <span>Slides</span>
                    </a>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />

    </section>
  );
};
