import React, { useState, useEffect } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Menu, X, ExternalLink, Sparkles, Terminal } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "S&AI Contributions", href: "#contributions", highlight: true },
    { name: "Projects", href: "#projects" },
    { name: "Education & Awards", href: "#education" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? "bg-[#050711]/85 backdrop-blur-md border-b border-[#5AA9FF]/20 py-3 shadow-[0_4px_30px_rgba(7,20,38,0.7)]" 
        : "bg-transparent py-5"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand / Logo */}
        <a 
          href="#" 
          className="group flex items-center gap-3 transition-transform hover:scale-102"
        >
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#123F65] via-[#5AA9FF] to-[#B7B8FF] p-[1.5px] flex items-center justify-center shadow-[0_0_15px_rgba(90,169,255,0.4)]">
            <div className="w-full h-full bg-[#071426] rounded-full flex items-center justify-center group-hover:bg-[#0B1F3A] transition-colors">
              <Sparkles className="w-4 h-4 text-[#5AA9FF] group-hover:rotate-12 transition-transform" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-sm tracking-wide text-white group-hover:text-[#5AA9FF] transition-colors flex items-center gap-1.5">
              {PERSONAL_INFO.name}
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#5AA9FF] animate-pulse"></span>
            </span>
            <span className="text-[10px] font-mono text-[#AAB8CC] tracking-wider uppercase">
              NST ADYPU • First-Year UG
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`px-3 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all duration-200 flex items-center gap-1.5 ${
                link.highlight
                  ? "bg-[#5AA9FF]/10 text-[#5AA9FF] border border-[#5AA9FF]/30 hover:bg-[#5AA9FF]/20 hover:border-[#5AA9FF]/60 shadow-[0_0_12px_rgba(90,169,255,0.2)]"
                  : "text-[#AAB8CC] hover:text-white hover:bg-white/5"
              }`}
            >
              {link.highlight && <Terminal className="w-3 h-3 text-[#5AA9FF]" />}
              {link.name}
            </a>
          ))}

          {/* Quick CV Action */}
          <a
            href={PERSONAL_INFO.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-[#5AA9FF] to-[#B7B8FF] text-[#050711] hover:shadow-[0_0_20px_rgba(90,169,255,0.6)] transition-all flex items-center gap-1"
          >
            <span>CV</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-[#AAB8CC] hover:text-white hover:bg-white/5 transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden celestial-glass border-b border-[#5AA9FF]/20 px-6 pt-3 pb-6 mt-3 space-y-2 animate-fadeIn">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                link.highlight
                  ? "bg-[#5AA9FF]/15 text-[#5AA9FF] border border-[#5AA9FF]/30"
                  : "text-[#AAB8CC] hover:text-white hover:bg-white/5"
              }`}
            >
              {link.name}
            </a>
          ))}
          <div className="pt-2">
            <a
              href={PERSONAL_INFO.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center px-4 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#5AA9FF] to-[#B7B8FF] text-[#050711]"
            >
              View Verified CV
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
