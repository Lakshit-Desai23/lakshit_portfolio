import React, { useState, useEffect } from 'react';
import { Menu, X, FileText, Code, Briefcase, UserPlus, Phone, Terminal } from 'lucide-react';
import { personalInfo } from '../data';
import { useTheme } from '../context/ThemeContext';

interface NavbarProps {
  onScrollToSection: (sectionId: string) => void;
  activeSection: string;
  onOpenResume?: () => void;
}

export default function Navbar({ onScrollToSection, activeSection, onOpenResume }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isDarkMode, colors, glassClass } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', name: 'Identity', icon: Terminal },
    { id: 'skills', name: 'Skills & Matcher', icon: Code },
    { id: 'experience', name: 'Experience', icon: Briefcase },
    { id: 'projects', name: 'Projects Studio', icon: FileText },
    { id: 'contact', name: 'Get In Touch', icon: Phone }
  ];

  const handleNavClick = (id: string) => {
    onScrollToSection(id);
    setIsOpen(false);
  };

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? `${glassClass} border-b ${isDarkMode ? 'border-slate-800/60' : 'border-slate-200/60'} py-3 shadow-lg`
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Title */}
          <div 
            onClick={() => handleNavClick('hero')}
            className="flex items-center space-x-2.5 cursor-pointer group"
          >
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${
              isDarkMode 
                ? `${colors.bgMuted} border ${colors.border}` 
                : 'bg-slate-100 border border-slate-200'
            }`}>
              <Terminal className={`w-5 h-5 ${colors.text} transition-transform group-hover:scale-105`} />
            </div>
            <div>
              <span className={`font-display font-bold tracking-tight transition-colors text-lg ${
                isDarkMode 
                  ? 'text-white' 
                  : 'text-slate-900'
              } group-hover:${colors.text}`}>
                {personalInfo.name}
              </span>
              <span className={`hidden sm:inline-block ml-2 px-1.5 py-0.5 text-[10px] font-mono tracking-wider rounded border uppercase ${
                isDarkMode 
                  ? 'text-slate-400 bg-slate-800/40 border-slate-705/30' 
                  : 'text-slate-600 bg-slate-100 border-slate-200'
              }`}>
                {personalInfo.title}
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg font-display text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? `${colors.bgMuted} ${colors.text} border ${colors.border} shadow-sm`
                      : `${isDarkMode ? 'text-slate-400 hover:text-slate-100' : 'text-slate-600 hover:text-slate-900'} hover:bg-slate-500/5 border border-transparent`
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </div>

          {/* Quick Connect / CTA Button */}
          <div className="hidden sm:flex items-center space-x-2">
            <button
              onClick={onOpenResume}
              className={`px-3 py-1.5 border rounded-lg text-xs font-semibold font-display transition-all cursor-pointer ${
                isDarkMode 
                  ? 'border-slate-800 hover:border-slate-700 text-slate-350 hover:text-white hover:bg-slate-900/40' 
                  : 'border-slate-250 hover:border-slate-350 text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              Get CV
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className={`relative inline-flex items-center justify-center p-0.5 overflow-hidden text-xs font-semibold rounded-lg group bg-gradient-to-br ${colors.gradientBg} cursor-pointer`}
            >
              <span className={`relative px-4 py-2 transition-all ease-in duration-75 rounded-md group-hover:bg-opacity-0 ${
                isDarkMode ? 'bg-[#060910] text-white' : 'bg-white text-slate-900'
              }`}>
                Hire Me
              </span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`inline-flex items-center justify-center p-2 rounded-md focus:outline-none transition-colors border ${
                isDarkMode 
                  ? 'text-slate-400 hover:text-slate-100 hover:bg-slate-800 border-slate-800' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 border-slate-200'
              }`}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className={`md:hidden border-b px-4 pt-2 pb-4 space-y-1 shadow-2xl relative z-40 ${
          isDarkMode 
            ? 'bg-[#060910]/95 border-slate-800/80 text-white' 
            : 'bg-white/95 border-slate-200/90 text-slate-800'
        }`}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`flex items-center space-x-3 w-full px-4 py-2.5 rounded-lg font-display text-sm font-medium transition-all ${
                  isActive
                    ? `${colors.bgMuted} ${colors.text} border ${colors.border}`
                    : `${isDarkMode ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}`
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.name}</span>
              </button>
            );
          })}
          <div className={`pt-2 border-t mt-2 flex flex-col gap-2 ${isDarkMode ? 'border-slate-800' : 'border-slate-100'}`}>
            <button
              onClick={() => {
                if (onOpenResume) onOpenResume();
                setIsOpen(false);
              }}
              className={`w-full flex justify-center items-center space-x-2 py-2 px-4 rounded-lg font-semibold font-display text-xs cursor-pointer tracking-wider uppercase transition-colors border ${
                isDarkMode 
                  ? 'border-slate-800 text-slate-300 hover:bg-slate-900' 
                  : 'border-slate-205 text-slate-650 hover:bg-slate-50'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Get Tailored CV</span>
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className={`w-full flex justify-center items-center space-x-2 py-2 px-4 rounded-lg font-semibold font-display text-xs cursor-pointer tracking-wider uppercase transition-colors ${
                isDarkMode 
                  ? `${colors.bg} text-slate-950 hover:bg-opacity-95` 
                  : `${colors.bg} text-white hover:bg-opacity-95`
              }`}
            >
              <UserPlus className="w-4 h-4" />
              <span>Contact Lakshit</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
