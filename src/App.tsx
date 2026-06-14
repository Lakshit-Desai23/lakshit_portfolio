import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import ThemeCustomizer from './components/ThemeCustomizer';
import ResumeModal from './components/ResumeModal';
import { useTheme } from './context/ThemeContext';
import { personalInfo } from './data';
import { Terminal, Shield, ArrowUp, Briefcase, Mail, Phone, Heart } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const { isDarkMode, colors } = useTheme();

  // Monitor scroll behavior to set active navigation states and slide/show core back-to-top button
  useEffect(() => {
    const handleScroll = () => {
      // Back to top appearance
      setShowScrollTop(window.scrollY > 400);

      const sections = ['hero', 'skills', 'experience', 'projects', 'contact'];
      let currentSection = 'hero';

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          // If elements top is near top viewport, mark active
          if (rect.top <= 140 && rect.bottom >= 140) {
            currentSection = sectionId;
            break;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      const topOffset = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: topOffset,
        behavior: 'smooth'
      });
      setActiveSection(sectionId);
    }
  };

  return (
    <div 
      id="portfolio-app" 
      className={`min-h-screen transition-colors duration-500 flex flex-col font-sans transition-all selection:bg-slate-500/20 ${
        isDarkMode 
          ? 'bg-[#060910] text-slate-100' 
          : 'bg-[#fafbfe] text-slate-800'
      }`}
    >
      
      {/* Background radial overlays */}
      <div className={`absolute top-[20%] left-0 w-[500px] h-[500px] rounded-full blur-[140px] pointer-events-none transition-opacity duration-500 ${
        isDarkMode ? 'bg-purple-500/5 opacity-100' : 'bg-purple-400/3 opacity-30'
      }`} />
      <div className={`absolute top-[50%] right-0 w-[600px] h-[600px] rounded-full blur-[160px] pointer-events-none transition-opacity duration-500 ${
        isDarkMode ? 'bg-indigo-500/5 opacity-100' : 'bg-indigo-400/3 opacity-30'
      }`} />

      {/* Primary Sticky Header */}
      <Navbar 
        onScrollToSection={handleScrollToSection} 
        activeSection={activeSection} 
        onOpenResume={() => setIsResumeOpen(true)}
      />

      {/* Main Core Elements */}
      <main className="flex-grow">
        
        {/* HERO SECTION */}
        <Hero 
          onScrollToSection={handleScrollToSection} 
          onOpenResume={() => setIsResumeOpen(true)}
        />

        {/* INTERACTIVE SKILLS SECTION */}
        <Skills />

        {/* TIMELINE SECTION */}
        <Experience />

        {/* PROJECT SLIDERS SECTION */}
        <Projects />

        {/* CONTACT SECTION */}
        <Contact />

      </main>

      {/* Theme Adjuster Toolbar Panel */}
      <ThemeCustomizer />

      {/* Dynamic interactive resume print dashboard */}
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />

      {/* Professional Footer */}
      <footer className={`transition-colors duration-500 py-12 relative overflow-hidden border-t ${
        isDarkMode 
          ? 'bg-[#04060b] border-slate-900/60 text-slate-500' 
          : 'bg-white border-slate-200 text-slate-600'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-xs">
          
          <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 items-center pb-10 border-b ${
            isDarkMode ? 'border-slate-900/60' : 'border-slate-200'
          }`}>
            {/* Logo/title name */}
            <div className="space-y-2 text-center md:text-left">
              <span className={`font-display font-black text-sm tracking-tight block ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                {personalInfo.name}
              </span>
              <span className={`font-mono block uppercase tracking-wider text-[10px] ${colors.text}`}>
                {personalInfo.subtitle}
              </span>
            </div>

            {/* Quick Summary tags links */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] font-mono">
              <button onClick={() => handleScrollToSection('skills')} className="hover:opacity-85 transition-opacity">
                Skills Engine
              </button>
              <button onClick={() => handleScrollToSection('experience')} className="hover:opacity-85 transition-opacity">
                Timelines
              </button>
              <button onClick={() => handleScrollToSection('projects')} className="hover:opacity-85 transition-opacity">
                Project Sandbox
              </button>
              <button onClick={() => handleScrollToSection('contact')} className="hover:opacity-85 transition-opacity">
                Quick Connect
              </button>
            </div>

            {/* Credentials note */}
            <div className="text-center md:text-right space-y-1">
              <p className="font-mono text-[9px] opacity-70">
                Built with React + Tailwind v4 + Motion
              </p>
              <p className="font-mono text-[9px] opacity-75 flex items-center justify-center md:justify-end">
                <Shield className={`w-3.5 h-3.5 mr-1 ${colors.text}`} />
                SSL Certified & Recruiter Ready
              </p>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-center sm:text-left text-[11px]">
              &copy; {new Date().getFullYear()} Lakshit Desai. All rights reserved. Registered software engineer portfolio workspace.
            </p>
            <div className="flex items-center space-x-1">
              <span>Made with</span>
              <Heart className="w-3 h-3 text-red-500 fill-red-500 animate-pulse" />
              <span>for recruiters everywhere.</span>
            </div>
          </div>

        </div>
      </footer>

      {/* Floating Dynamic Back to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className={`fixed bottom-6 right-6 z-40 p-3 h-11 w-11 rounded-full flex items-center justify-center transition-all shadow-lg cursor-pointer ${
              isDarkMode 
                ? `${colors.bg} text-slate-950 border border-white/10` 
                : `${colors.bg} text-white border border-black/10`
            }`}
            title="Back to top"
          >
            <ArrowUp className="w-5 h-5 font-bold" />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
