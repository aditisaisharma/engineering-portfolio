import React, { useState } from 'react';
import { SAI_CONTRIBUTIONS, PERSONAL_INFO } from '../data/portfolioData';
import { 
  GitPullRequest, 
  ExternalLink, 
  ShieldCheck, 
  AlertCircle, 
  CheckCircle, 
  Code2, 
  GitCommit, 
  History, 
  HelpCircle,
  FileCheck2,
  ChevronRight,
  Filter
} from 'lucide-react';

export const ContributionsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [expandedTask, setExpandedTask] = useState<string | null>(SAI_CONTRIBUTIONS[0].taskId);

  const categories = [
    'All',
    'Metadata & Tooling',
    'Testing & Mutation',
    'Algorithms & Complexity',
    'Contracts & Invariants'
  ];

  const filteredTasks = activeCategory === 'All'
    ? SAI_CONTRIBUTIONS
    : SAI_CONTRIBUTIONS.filter(t => t.category === activeCategory);

  return (
    <section id="contributions" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      
      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#5AA9FF]/15 border border-[#5AA9FF]/40 text-xs font-mono text-[#5AA9FF] mb-3 shadow-[0_0_15px_rgba(90,169,255,0.2)]">
          <GitPullRequest className="w-3.5 h-3.5 text-[#5AA9FF]" />
          <span>03 // SECTION: S&AI OPEN-SOURCE CONTRIBUTIONS (3 MARKS)</span>
        </div>
        <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
          S&AI Course Curriculum Contributions
        </h2>
        <p className="font-body text-[#AAB8CC] text-sm sm:text-base max-w-3xl mt-3">
          10 technical tasks completed across the official <code className="text-[#5AA9FF] font-mono">S-AI-Projects/exercism-java</code> curriculum repository, advancing canonical metadata parity, mutation testing boundaries, algorithmic benchmarking, and isolated test execution.
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-[#5AA9FF] via-[#B7B8FF] to-[#5AA9FF] rounded-full mt-4"></div>
      </div>

      {/* MANDATORY AUTHORSHIP AND VERIFICATION NOTICE */}
      <div className="mb-12 bg-gradient-to-r from-[#0B1F3A]/90 via-[#071426]/90 to-[#0B1F3A]/90 rounded-2xl p-6 sm:p-8 border-2 border-[#5AA9FF]/40 shadow-[0_0_35px_rgba(90,169,255,0.15)] relative overflow-hidden">
        
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#5AA9FF]/20 border border-[#5AA9FF]/40 flex items-center justify-center shrink-0 text-[#5AA9FF]">
            <ShieldCheck className="w-6 h-6" />
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#5AA9FF] bg-[#5AA9FF]/15 px-2.5 py-0.5 rounded border border-[#5AA9FF]/30">
                Official Authorship & Verification Notice
              </span>
              <span className="text-xs text-emerald-400 font-mono flex items-center gap-1 font-semibold">
                <CheckCircle className="w-3.5 h-3.5" /> Direct Verification Available
              </span>
            </div>

            {/* Exact required text from rubric prompt */}
            <blockquote className="font-serif italic text-base sm:text-lg text-white leading-relaxed border-l-2 border-[#5AA9FF] pl-4 my-2">
              "All contributions are linked directly to the official course repository and GitHub pull requests. Instructors are welcome to inspect the repository history, commits, changed files, verification scripts, and pull request records to independently verify my authorship and contributions."
            </blockquote>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono pt-2 text-[#AAB8CC]">
              <div>
                <span className="text-white font-medium mr-1.5">Official Course Repository:</span>
                <a 
                  href={PERSONAL_INFO.courseRepoUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#5AA9FF] hover:underline inline-flex items-center gap-1"
                >
                  S-AI-Projects/exercism-java <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <span className="text-white/20 hidden sm:inline">|</span>
              <div>
                <span className="text-white font-medium mr-1.5">Author Profile:</span>
                <a 
                  href={PERSONAL_INFO.githubUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#5AA9FF] hover:underline inline-flex items-center gap-1"
                >
                  github.com/{PERSONAL_INFO.githubUsername} <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <span className="text-white/20 hidden sm:inline">|</span>
              <div className="text-amber-300 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>Current PRs #62–71 are Open; Earlier PRs #51–60 are Closed History.</span>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono text-[#AAB8CC] flex items-center gap-1.5 mr-2">
            <Filter className="w-3.5 h-3.5 text-[#5AA9FF]" /> Filter Domain:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                activeCategory === cat
                  ? "bg-[#5AA9FF] text-[#050711] font-semibold"
                  : "bg-[#071426] text-[#AAB8CC] border border-white/10 hover:text-white hover:border-[#5AA9FF]/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="text-xs font-mono text-[#AAB8CC]">
          Displaying <span className="text-white font-bold">{filteredTasks.length}</span> of 10 tasks
        </div>
      </div>

      {/* 10 Tasks Interactive Accordion & Timeline */}
      <div className="space-y-4">
        {filteredTasks.map((task) => {
          const isExpanded = expandedTask === task.taskId;

          return (
            <div
              key={task.taskId}
              className={`celestial-glass rounded-2xl border transition-all duration-300 overflow-hidden ${
                isExpanded
                  ? "border-[#5AA9FF]/60 shadow-[0_0_25px_rgba(90,169,255,0.18)] bg-[#0B1F3A]/60"
                  : "border-[#5AA9FF]/15 hover:border-[#5AA9FF]/40"
              }`}
            >
              {/* Task Summary Header (Click to toggle) */}
              <div
                onClick={() => setExpandedTask(isExpanded ? null : task.taskId)}
                className="p-5 sm:p-6 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4 select-none"
              >
                <div className="flex items-start sm:items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#071426] border border-[#5AA9FF]/30 flex items-center justify-center shrink-0 font-mono text-xs font-bold text-[#5AA9FF]">
                    {task.taskId.replace('R58-', '')}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="font-mono text-xs font-semibold text-[#5AA9FF]">
                        {task.taskId}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[#AAB8CC]">
                        {task.category}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-medium">
                        Current PR #{task.currentPrNumber} (Open)
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-base sm:text-lg text-white">
                      {task.title}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-end md:self-center">
                  <span className="text-xs font-mono text-[#AAB8CC] hidden lg:inline">
                    {task.impact}
                  </span>
                  <div className={`w-7 h-7 rounded-full bg-white/5 flex items-center justify-center text-[#5AA9FF] transition-transform duration-200 ${
                    isExpanded ? "rotate-90 bg-[#5AA9FF]/20" : ""
                  }`}>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Task Deep Details (Expanded View) */}
              {isExpanded && (
                <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-white/10 space-y-5 animate-fadeIn">
                  
                  {/* Grid of 4 Core Pillars: Technical Problem, My Changes, Why It Matters, Verification Evidence */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    
                    {/* Technical Problem */}
                    <div className="bg-[#050711]/70 rounded-xl p-4 border border-white/5">
                      <div className="flex items-center gap-2 text-xs font-mono text-amber-300 font-semibold mb-2">
                        <HelpCircle className="w-3.5 h-3.5" />
                        <span>TECHNICAL PROBLEM</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#F3F8FF]/90 leading-relaxed">
                        {task.technicalProblem}
                      </p>
                    </div>

                    {/* My Changes */}
                    <div className="bg-[#050711]/70 rounded-xl p-4 border border-[#5AA9FF]/20">
                      <div className="flex items-center gap-2 text-xs font-mono text-[#5AA9FF] font-semibold mb-2">
                        <Code2 className="w-3.5 h-3.5" />
                        <span>MY SPECIFIC CHANGES</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#F3F8FF]/90 leading-relaxed">
                        {task.myChanges}
                      </p>
                    </div>

                    {/* Why It Matters */}
                    <div className="bg-[#050711]/70 rounded-xl p-4 border border-white/5">
                      <div className="flex items-center gap-2 text-xs font-mono text-[#B7B8FF] font-semibold mb-2">
                        <GitCommit className="w-3.5 h-3.5" />
                        <span>ENGINEERING IMPACT & VALUE</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#F3F8FF]/90 leading-relaxed">
                        {task.whyItMatters}
                      </p>
                    </div>

                    {/* Verification Evidence */}
                    <div className="bg-[#050711]/70 rounded-xl p-4 border border-emerald-500/20">
                      <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 font-semibold mb-2">
                        <FileCheck2 className="w-3.5 h-3.5" />
                        <span>VERIFICATION & TESTING EVIDENCE</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#F3F8FF]/90 leading-relaxed">
                        {task.verificationEvidence}
                      </p>
                    </div>

                  </div>

                  {/* Pull Request Action Row */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
                    <div className="flex flex-wrap items-center gap-2">
                      {/* Current PR Link */}
                      <a
                        href={task.currentPrUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#5AA9FF] text-[#050711] hover:shadow-[0_0_15px_rgba(90,169,255,0.4)] transition-all flex items-center gap-1.5"
                      >
                        <GitPullRequest className="w-3.5 h-3.5" />
                        <span>Inspect Current Pull Request #{task.currentPrNumber} (Open)</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>

                      {/* Earlier Submission PR Link */}
                      <a
                        href={task.earlierPrUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-2 rounded-xl text-xs font-mono text-[#AAB8CC] hover:text-white bg-[#071426] border border-white/10 hover:border-[#5AA9FF]/30 transition-all flex items-center gap-1.5"
                      >
                        <History className="w-3.5 h-3.5 text-[#B7B8FF]" />
                        <span>Earlier Submission PR #{task.earlierPrNumber} (Closed Iteration)</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>

                    <div className="text-[11px] font-mono text-[#AAB8CC]">
                      Task ID: <code className="text-[#5AA9FF]">{task.taskId}</code>
                    </div>
                  </div>

                </div>
              )}
            </div>
          );
        })}
      </div>

    </section>
  );
};
