import React from 'react';
import { CelestialCanvas } from './components/CelestialCanvas';
import { ButterflyCursor } from './components/ButterflyCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ContributionsSection } from './components/ContributionsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { EducationAchievementsSection } from './components/EducationAchievementsSection';
import { ContactSection } from './components/ContactSection';

export const App: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-[#050711] text-[#F3F8FF] font-body selection:bg-[#5AA9FF]/30 selection:text-white">
      {/* Background Interactive Celestial Canvas */}
      <CelestialCanvas />

      {/* Elegant Butterfly Particle Cursor Constellation */}
      <ButterflyCursor />

      {/* Sticky Celestial Navigation */}
      <Navbar />

      {/* Main Content Layout */}
      <main className="relative z-10 flex flex-col gap-8 sm:gap-16">
        {/* Hero Experience */}
        <Hero />

        {/* Section 01: About Me (1 Mark) */}
        <AboutSection />

        {/* Section 02: Technical Skills (1.5 Marks) */}
        <SkillsSection />

        {/* Section 03: S&AI Open-Source Contributions (3 Marks) */}
        <ContributionsSection />

        {/* Section 04: Projects Flagship & Hackathons (2.5 Marks) */}
        <ProjectsSection />

        {/* Section 05: Education, Achievements & Certifications (1 Mark) */}
        <EducationAchievementsSection />

        {/* Section 06: Contact & Socials (1 Mark) */}
        <ContactSection />
      </main>
    </div>
  );
};

export default App;
