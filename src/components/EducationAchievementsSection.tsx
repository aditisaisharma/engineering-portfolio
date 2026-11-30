import React from 'react';
import { 
  EDUCATION_DATA, 
  FEATURED_ACHIEVEMENT, 
  OTHER_ACHIEVEMENTS, 
  PERSONAL_INFO 
} from '../data/portfolioData';
import { 
  GraduationCap, 
  Award, 
  Trophy, 
  FileText, 
  ExternalLink, 
  PieChart, 
  ShieldCheck
} from 'lucide-react';

export const EducationAchievementsSection: React.FC = () => {
  return (
    <section id="education" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      
      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#5AA9FF]/10 border border-[#5AA9FF]/30 text-xs font-mono text-[#5AA9FF] mb-3">
          <GraduationCap className="w-3.5 h-3.5 text-[#5AA9FF]" />
          <span>05 // SECTION: EDUCATION, ACHIEVEMENTS & CERTIFICATIONS (1 MARK)</span>
        </div>
        <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
          Academic Foundation & Honors
        </h2>
        <p className="font-body text-[#AAB8CC] text-sm sm:text-base max-w-2xl mt-3">
          Verified academic trajectory, competitive honors, and verifiable institutional credentials.
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-[#5AA9FF] via-[#B7B8FF] to-[#5AA9FF] rounded-full mt-4"></div>
      </div>

      {/* PART 1: FEATURED SPOTLIGHT: KLYTH MONEY CHAMPION 2026 */}
      <div className="mb-20">
        <div className="celestial-glass rounded-3xl p-6 sm:p-10 border-2 border-[#5AA9FF]/50 relative overflow-hidden shadow-[0_0_40px_rgba(90,169,255,0.2)] bg-gradient-to-r from-[#071426]/95 via-[#0B1F3A]/95 to-[#071426]/95">
          
          {/* Luminous Glow Orbs */}
          <div className="absolute -top-16 -right-16 w-60 h-60 bg-[#5AA9FF]/20 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -bottom-16 -left-16 w-60 h-60 bg-[#B7B8FF]/15 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left: Trophy Emblem Card */}
            <div className="lg:col-span-4 flex flex-col items-center text-center bg-[#050711]/70 p-6 sm:p-8 rounded-2xl border border-[#5AA9FF]/30">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-[#123F65] via-[#5AA9FF] to-[#B7B8FF] p-[2px] mb-4 shadow-[0_0_25px_rgba(90,169,255,0.4)]">
                <div className="w-full h-full bg-[#071426] rounded-2xl flex items-center justify-center">
                  <Trophy className="w-10 h-10 text-amber-300 animate-pulse-slow" />
                </div>
              </div>

              <span className="font-mono text-xs uppercase tracking-widest text-[#5AA9FF] font-bold">
                COMPETITIVE EXCELLENCE
              </span>
              <h3 className="font-display font-black text-2xl text-white mt-1">
                2ND PLACE WINNER
              </h3>
              <p className="font-mono text-sm text-emerald-400 font-semibold mt-1">
                Score: 94 / 100 • Rank 2
              </p>
              <div className="text-xs text-[#AAB8CC] mt-1 font-mono">
                Field: 300+ Collegiate Participants
              </div>

              {/* Personality Tier Pill */}
              <div className="mt-4 px-3.5 py-1.5 rounded-full bg-[#123F65]/50 border border-[#5AA9FF]/40 text-xs font-mono text-[#5AA9FF] flex items-center gap-1.5">
                <PieChart className="w-3.5 h-3.5" />
                <span>Tier: "Investor" (85–100 Bracket)</span>
              </div>
            </div>

            {/* Right: Detailed Context & Verifiable Certificate */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-[#5AA9FF]/15 text-[#5AA9FF] border border-[#5AA9FF]/30 font-semibold">
                  {FEATURED_ACHIEVEMENT.title}
                </span>
                <span className="text-xs font-mono text-[#AAB8CC]">
                  {FEATURED_ACHIEVEMENT.organization}
                </span>
              </div>

              <h4 className="font-display font-bold text-xl sm:text-2xl text-white">
                Financial Decision-Making & Quantitative Risk Assessment
              </h4>

              <p className="font-body text-xs sm:text-sm text-[#F3F8FF]/90 leading-relaxed">
                {FEATURED_ACHIEVEMENT.details}
              </p>

              {/* Competition Mechanics Breakdown */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
                <div className="bg-[#050711]/60 p-3 rounded-xl border border-white/5">
                  <span className="text-[#5AA9FF] font-mono block font-semibold mb-0.5">Format</span>
                  <span className="text-[#AAB8CC]">10 on-the-spot real-life financial dilemmas</span>
                </div>
                <div className="bg-[#050711]/60 p-3 rounded-xl border border-white/5">
                  <span className="text-[#B7B8FF] font-mono block font-semibold mb-0.5">Evaluation</span>
                  <span className="text-[#AAB8CC]">Decision patterns across saving, investing & risk</span>
                </div>
                <div className="bg-[#050711]/60 p-3 rounded-xl border border-white/5">
                  <span className="text-emerald-400 font-mono block font-semibold mb-0.5">Validation</span>
                  <span className="text-[#AAB8CC]">Certified by Klyth & NST Startup Ecosystem</span>
                </div>
              </div>

              {/* Direct Certificate Link */}
              <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/10">
                <a
                  href={PERSONAL_INFO.certificationsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-[#5AA9FF] text-[#050711] hover:shadow-[0_0_20px_rgba(90,169,255,0.4)] transition-all"
                >
                  <Award className="w-4 h-4" />
                  <span>Inspect Official Certificate of Achievement</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <span className="text-[11px] font-mono text-[#AAB8CC] flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Document Link Verified</span>
                </span>
              </div>

            </div>

          </div>

        </div>
      </div>

      {/* PART 2: EDUCATION TIMELINE & OTHER HONORS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
        
        {/* Education Timeline (Left 7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center gap-2 mb-4">
            <GraduationCap className="w-5 h-5 text-[#5AA9FF]" />
            <h3 className="font-display font-bold text-xl text-white">
              Academic Education
            </h3>
          </div>

          <div className="space-y-4">
            {EDUCATION_DATA.map((edu, idx) => (
              <div
                key={idx}
                className="celestial-glass rounded-2xl p-6 border border-[#5AA9FF]/20 relative overflow-hidden"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="font-display font-bold text-base sm:text-lg text-white">
                    {edu.institution}
                  </span>
                  {edu.period && (
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#5AA9FF]/15 text-[#5AA9FF] border border-[#5AA9FF]/30">
                      {edu.period}
                    </span>
                  )}
                  {edu.score && (
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-semibold">
                      {edu.score}
                    </span>
                  )}
                </div>

                <div className="text-xs font-mono text-[#B7B8FF] mb-3">
                  {edu.credential} {edu.specialization ? `• ${edu.specialization}` : ''}
                </div>

                <ul className="space-y-1.5 text-xs text-[#AAB8CC]">
                  {edu.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#5AA9FF] shrink-0 mt-1.5"></span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Other Verified Achievements (Right 5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="flex items-center gap-2 mb-4">
            <Award className="w-5 h-5 text-[#B7B8FF]" />
            <h3 className="font-display font-bold text-xl text-white">
              Leadership & Academic Honors
            </h3>
          </div>

          <div className="space-y-3.5">
            {OTHER_ACHIEVEMENTS.map((ach, idx) => (
              <div
                key={idx}
                className="celestial-glass rounded-xl p-4 border border-white/10 hover:border-[#5AA9FF]/30 transition-all text-xs"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <h4 className="font-display font-bold text-white text-sm">
                    {ach.title}
                  </h4>
                  <span className="font-mono text-[10px] uppercase text-[#5AA9FF] bg-[#5AA9FF]/10 px-2 py-0.5 rounded">
                    {ach.category}
                  </span>
                </div>
                <div className="font-mono text-[11px] text-amber-300 font-medium mb-1">
                  {ach.roleOrRank} • {ach.organization}
                </div>
                <p className="text-[#AAB8CC] leading-relaxed">
                  {ach.details}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* PART 3: VERIFIED EVIDENCE VAULT: CV & CERTIFICATIONS */}
      <div className="bg-[#071426]/80 rounded-2xl p-6 sm:p-8 border border-[#5AA9FF]/30 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_0_25px_rgba(90,169,255,0.1)]">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-[#5AA9FF] font-semibold block mb-1">
            Official Academic Credentials Vault
          </span>
          <h4 className="font-display font-bold text-lg sm:text-xl text-white">
            Primary Documentation & Curriculum Vitae
          </h4>
          <p className="text-xs text-[#AAB8CC] mt-1 max-w-xl">
            Direct authenticated access to verified transcripts, certificate records, and Aditi Sai Sharma's formal curriculum vitae.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={PERSONAL_INFO.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#5AA9FF] to-[#B7B8FF] text-[#050711] hover:shadow-[0_0_20px_rgba(90,169,255,0.5)] transition-all flex items-center gap-2"
          >
            <FileText className="w-4 h-4" />
            <span>View Verified CV</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <a
            href={PERSONAL_INFO.certificationsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl text-xs font-medium bg-[#0B1F3A] text-white border border-[#5AA9FF]/30 hover:border-[#5AA9FF] transition-all flex items-center gap-2"
          >
            <Award className="w-4 h-4 text-[#5AA9FF]" />
            <span>View Certifications Drive</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

    </section>
  );
};
