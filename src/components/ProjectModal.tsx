import React, { useEffect } from 'react';
import { Project } from '../types/portfolio';
import { 
  X, 
  ExternalLink, 
  Layers, 
  CheckCircle2, 
  Cpu, 
  User, 
  Presentation,
  ShieldAlert
} from 'lucide-react';
import { GithubIcon } from './Icons';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn">
      
      {/* Modal Container */}
      <div 
        className="celestial-glass bg-[#071426]/95 border-2 border-[#5AA9FF]/40 rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 relative shadow-[0_0_50px_rgba(90,169,255,0.25)]"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-[#AAB8CC] hover:text-white transition-colors"
          aria-label="Close Case Study"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Details */}
        <div className="mb-6 pr-8">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="font-mono text-xs uppercase tracking-wider text-[#5AA9FF] bg-[#5AA9FF]/15 px-3 py-1 rounded-full border border-[#5AA9FF]/30">
              {project.badge || project.classification}
            </span>
            <span className="text-xs font-mono text-[#AAB8CC]">
              {project.evidenceType}
            </span>
          </div>

          <h2 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl text-white">
            {project.title}
          </h2>
          <p className="font-body text-[#AAB8CC] text-sm sm:text-base mt-2">
            {project.tagline}
          </p>
        </div>

        {/* Links Action Row */}
        <div className="flex flex-wrap items-center gap-3 mb-8 pb-6 border-b border-white/10">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#5AA9FF] to-[#B7B8FF] text-[#050711] hover:shadow-[0_0_20px_rgba(90,169,255,0.5)] transition-all flex items-center gap-1.5"
            >
              <span>Launch Live Deployment</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl text-xs font-medium bg-[#0B1F3A] text-white border border-[#5AA9FF]/30 hover:border-[#5AA9FF] transition-all flex items-center gap-1.5"
            >
              <GithubIcon className="w-3.5 h-3.5 text-[#5AA9FF]" />
              <span>Inspect Source Repository</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
          {project.presentationUrl && (
            <a
              href={project.presentationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl text-xs font-medium bg-[#0B1F3A] text-[#B7B8FF] border border-[#B7B8FF]/30 hover:border-[#B7B8FF] transition-all flex items-center gap-1.5"
            >
              <Presentation className="w-3.5 h-3.5" />
              <span>View Presentation Slides</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        {/* Deep Case Study Body */}
        <div className="space-y-6 text-sm text-[#F3F8FF]/90">
          
          {/* Problem & Motivation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#050711]/60 rounded-xl p-4 border border-white/5">
              <h4 className="font-mono text-xs uppercase tracking-wider text-amber-300 font-semibold mb-2">
                The Engineering Problem
              </h4>
              <p className="text-xs sm:text-sm text-[#AAB8CC] leading-relaxed">
                {project.problem}
              </p>
            </div>
            <div className="bg-[#050711]/60 rounded-xl p-4 border border-white/5">
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#5AA9FF] font-semibold mb-2">
                Motivation & Hypothesis
              </h4>
              <p className="text-xs sm:text-sm text-[#AAB8CC] leading-relaxed">
                {project.motivation}
              </p>
            </div>
          </div>

          {/* Solution & Pipeline Architecture */}
          <div className="bg-[#050711]/60 rounded-xl p-5 border border-[#5AA9FF]/20">
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#5AA9FF] font-semibold mb-3 flex items-center gap-2">
              <Layers className="w-4 h-4" />
              <span>Architectural Pipeline Breakdown</span>
            </h4>
            <div className="space-y-2.5">
              {project.architecture.map((stage, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#AAB8CC]">
                  <span className="w-5 h-5 rounded-full bg-[#123F65] text-[#5AA9FF] font-mono text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{stage}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Features Checklist */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-white font-semibold mb-3 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-[#5AA9FF]" />
              <span>Documented Implementation Features</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {project.features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-[#AAB8CC] bg-[#071426]/50 p-2.5 rounded-lg border border-white/5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Individual Contribution */}
          <div className="bg-[#0B1F3A]/40 rounded-xl p-4 border border-[#5AA9FF]/30">
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#5AA9FF] font-semibold mb-1.5 flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>My Individual Contribution</span>
            </h4>
            <p className="text-xs sm:text-sm text-[#F3F8FF]/90 leading-relaxed">
              {project.individualContribution}
            </p>
          </div>

          {/* Technologies Stack */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#AAB8CC] font-semibold mb-2">
              Verified Technology Stack
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#071426] text-[#5AA9FF] border border-[#5AA9FF]/20"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Limitations & Transparent Boundary Notice */}
          <div className="bg-amber-500/10 rounded-xl p-4 border border-amber-500/30 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-amber-300 font-bold mb-1">
                Engineering Limitations & Transparency Disclosure
              </h4>
              <p className="text-xs text-[#F3F8FF]/85 leading-relaxed">
                {project.limitations}
              </p>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="mt-8 pt-5 border-t border-white/10 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            Close Deep Dive
          </button>
        </div>

      </div>

    </div>
  );
};
