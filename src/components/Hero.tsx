import React, { useState } from 'react';
import { motion } from 'motion/react';
import { personalInfo } from '../data';
import { useTheme } from '../context/ThemeContext';
import { Smartphone, Download, ArrowRight, Code, Database, Globe, Layers, Cpu, CheckCircle } from 'lucide-react';

interface HeroProps {
  onScrollToSection: (sectionId: string) => void;
  onOpenResume?: () => void;
}

export default function Hero({ onScrollToSection, onOpenResume }: HeroProps) {
  const [activeWorkspaceTab, setActiveWorkspaceTab] = useState<'mobile' | 'automation'>('mobile');
  const { isDarkMode, colors, glassClass, glassBorder } = useTheme();

  const stats = [
    { value: '3+', label: 'Years Experience' },
    { value: '5+', label: 'Core Deployments' },
    { value: '100k+', label: 'Scraped Data Rows' },
    { value: '99.9%', label: 'API Session Uptime' }
  ];

  return (
    <section 
      id="hero" 
      className={`relative pt-32 pb-24 overflow-hidden min-h-screen flex items-center transition-colors duration-500 ${
        isDarkMode ? 'bg-[#060910]' : 'bg-[#fafbfe]'
      }`}
    >
      {/* Editorial Gradient Background */}
      <div className={`absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full blur-[140px] pointer-events-none transition-all duration-500 ${
        isDarkMode ? 'bg-purple-500/5 opacity-80' : 'bg-purple-400/2 opacity-30'
      }`} />
      <div className={`absolute bottom-10 right-10 w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none transition-all duration-500 ${
        isDarkMode ? 'bg-indigo-500/5 opacity-80' : 'bg-indigo-400/2 opacity-30'
      }`} />
      
      {/* Subtle Structural Grid Overlay */}
      <div className={`absolute inset-0 bg-[linear-gradient(to_right,#1e293b0a_1px,transparent_1px),linear-gradient(to_bottom,#1e293b0a_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none ${
        isDarkMode ? 'opacity-30' : 'opacity-[0.06]'
      }`} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Column 1: Serious Editorial Introduction */}
          <div className="lg:col-span-6 space-y-10 text-left">
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full border transition-colors duration-500 ${colors.bgMuted} ${colors.border}`}
              >
                <div className={`w-1.5 h-1.5 rounded-full ${colors.bg} animate-pulse`} />
                <span className={`text-[11px] font-mono font-bold tracking-wider uppercase ${colors.text}`}>
                  Available for Senior Mobile Roles
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className={`font-display font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-none ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}
              >
                Hi, I'm <span className={`text-transparent bg-clip-text bg-gradient-to-r ${colors.gradientFrom} ${colors.gradientTo}`}>{personalInfo.name}</span>
              </motion.h1>

              <motion.h2
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className={`font-display text-lg sm:text-xl font-light leading-relaxed ${
                  isDarkMode ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                {personalInfo.title} — specializing in <span className={`font-semibold underline decoration-2 underline-offset-4 ${isDarkMode ? 'text-white' : 'text-slate-900'} ${colors.text.replace('text-', 'decoration-')}`}>{personalInfo.subtitle}</span>.
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className={`text-sm sm:text-base leading-relaxed max-w-xl font-sans transition-colors duration-500 ${
                  isDarkMode ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                {personalInfo.summary}
              </motion.p>
            </div>

            {/* Actions Panel */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
            >
              <button
                onClick={() => onScrollToSection('projects')}
                className={`flex items-center justify-center space-x-2 bg-gradient-to-r ${colors.gradientFrom} ${colors.gradientTo} ${
                  isDarkMode ? 'text-slate-950 font-semibold' : 'text-white font-semibold'
                } font-display text-sm px-7 py-3 rounded-xl hover:opacity-95 transition-all cursor-pointer shadow-lg ${colors.shadow} group active:scale-[0.98]`}
              >
                <span>Explore Portfolio</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform animate-pulse" />
              </button>

              <button
                onClick={onOpenResume}
                className={`flex items-center justify-center space-x-2 border text-sm px-6 py-3 rounded-xl transition-all cursor-pointer font-display font-semibold ${
                  isDarkMode 
                    ? 'border-slate-800 hover:border-slate-700 hover:bg-slate-900/40 text-slate-200' 
                    : 'border-slate-250 hover:border-slate-350 hover:bg-slate-50 text-slate-700'
                }`}
              >
                <Download className="w-4 h-4 text-emerald-500" />
                <span>Tailor & Print CV</span>
              </button>
            </motion.div>

            {/* Clean Stats Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className={`grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t ${
                isDarkMode ? 'border-slate-900' : 'border-slate-150'
              }`}
            >
              {stats.map((stat, idx) => (
                <div key={idx} className="space-y-1">
                  <div className={`text-2xl sm:text-3xl font-display font-bold tracking-tight ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}>
                    {stat.value}
                  </div>
                  <div className={`text-[10px] uppercase tracking-widest font-mono font-medium ${
                    isDarkMode ? 'text-slate-500' : 'text-slate-600'
                  }`}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Column 2: Refined, Non-Gimmicky Interactive Engineering Blueprint */}
          <div className="lg:col-span-6 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={`w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl relative ${glassClass} ${glassBorder}`}
            >
              {/* Header Tab System representing a realistic developer workbench */}
              <div className={`border-b px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                isDarkMode ? 'bg-[#080b13]/40 border-slate-800/60' : 'bg-slate-50/60 border-slate-200/60'
              }`}>
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-1.5">
                    <span className={`w-2 h-2 rounded-full ${isDarkMode ? 'bg-slate-800' : 'bg-slate-200'}`} />
                    <span className={`w-2 h-2 rounded-full ${isDarkMode ? 'bg-slate-800' : 'bg-slate-200'}`} />
                    <span className={`w-2 h-2 rounded-full ${isDarkMode ? 'bg-slate-800' : 'bg-slate-200'}`} />
                  </div>
                  <span className={`text-[11px] font-mono pl-2 uppercase tracking-wider font-semibold border-l ${
                    isDarkMode ? 'text-slate-400 border-slate-800/80' : 'text-slate-600 border-slate-250'
                  }`}>
                    Technical Stack Overview
                  </span>
                </div>
                
                {/* Clean Segmented Control */}
                <div className={`flex p-1 border rounded-lg ${
                  isDarkMode ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-100 border-slate-200'
                }`}>
                  <button
                    onClick={() => setActiveWorkspaceTab('mobile')}
                    className={`flex items-center space-x-1 px-3 py-1 rounded text-[11px] font-mono transition-colors cursor-pointer ${
                      activeWorkspaceTab === 'mobile'
                        ? `${isDarkMode ? 'bg-slate-900 border-slate-800/80' : 'bg-white border-slate-200'} ${colors.text} border font-semibold`
                        : `${isDarkMode ? 'text-slate-400' : 'text-slate-600'} hover:text-opacity-80`
                    }`}
                  >
                    <Smartphone className={`w-3 h-3 ${colors.text}`} />
                    <span>Mobile Dev</span>
                  </button>
                  <button
                    onClick={() => setActiveWorkspaceTab('automation')}
                    className={`flex items-center space-x-1 px-3 py-1 rounded text-[11px] font-mono transition-colors cursor-pointer ${
                      activeWorkspaceTab === 'automation'
                        ? `${isDarkMode ? 'bg-slate-900 border-slate-800/80' : 'bg-white border-slate-200'} ${colors.text} border font-semibold`
                        : `${isDarkMode ? 'text-slate-400' : 'text-slate-600'} hover:text-opacity-80`
                    }`}
                  >
                    <Code className={`w-3 h-3 ${colors.text}`} />
                    <span>Scraping Tools</span>
                  </button>
                </div>
              </div>

              {/* Dynamic Interactive Presentation Panel */}
              <div className="p-6 sm:p-8 min-h-[300px] flex flex-col justify-between">
                <div>
                  {activeWorkspaceTab === 'mobile' ? (
                    <motion.div
                      key="mobile-panel"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6 text-left"
                    >
                      <div className="space-y-2">
                        <span className={`text-[10px] font-mono uppercase tracking-widest font-semibold block ${colors.text}`}>
                          Architectural Principle
                        </span>
                        <h3 className={`font-display font-semibold text-lg ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          Robust Cross-Platform Systems
                        </h3>
                        <p className={`text-xs sm:text-sm leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                          Building enterprise-ready architectures using React Native, TypeScript, and native modules. Focused on layout performance, secure state synchronizations, and bulletproof offline-first balance caching.
                        </p>
                      </div>

                      {/* Architecture Blueprint Mock Graphic */}
                      <div className={`p-4 rounded-xl space-y-3 font-mono text-xs ${
                        isDarkMode ? 'bg-slate-950/80 border border-slate-850' : 'bg-slate-50 border border-slate-200/80'
                      }`}>
                        <div className={`flex justify-between items-center text-[10px] border-b pb-1.5 ${
                          isDarkMode ? 'text-slate-500 border-slate-900' : 'text-slate-500 border-slate-150'
                        }`}>
                          <span>Module Path Hierarchy</span>
                          <span className={`font-semibold ${colors.text}`}>Active State</span>
                        </div>
                        
                        <div className="space-y-2 text-[11px]">
                          <div className="flex items-center space-x-2">
                            <span className="text-slate-500">Client Node:</span>
                            <span className={isDarkMode ? 'text-slate-300' : 'text-slate-700'}>UX Layer (Vite & Tailwind)</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-slate-500">State Bridge:</span>
                            <span className={isDarkMode ? 'text-slate-300' : 'text-slate-700'}>Redux Toolkit / Context Ledger</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-slate-500">API Gateway:</span>
                            <span className={isDarkMode ? 'text-slate-300' : 'text-slate-700'}>Axios interceptors + Secured TLS</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="automation-panel"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6 text-left"
                    >
                      <div className="space-y-2">
                        <span className={`text-[10px] font-mono uppercase tracking-widest font-semibold block ${colors.text}`}>
                          Data Aggregation System
                        </span>
                        <h3 className={`font-display font-semibold text-lg ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>
                          Clean Automation Pipelines
                        </h3>
                        <p className={`text-xs sm:text-sm leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                          Developing secure, fault-tolerant Python crawlers with Scrapy and BeautifulSoup. Aggregates data streams, purges duplicates using Pandas/NumPy, and resolves rate limiting patterns natively.
                        </p>
                      </div>

                      {/* Scraper Flow Mock Graphic */}
                      <div className={`p-4 rounded-xl space-y-3 font-mono text-xs ${
                        isDarkMode ? 'bg-slate-950/80 border border-slate-850' : 'bg-slate-50 border border-slate-200/80'
                      }`}>
                        <div className={`flex justify-between items-center text-[10px] border-b pb-1.5 ${
                          isDarkMode ? 'text-slate-500 border-slate-900' : 'text-slate-500 border-slate-150'
                        }`}>
                          <span>Scraper Activity Ledger</span>
                          <span className={`font-semibold ${colors.text}`}>Active System</span>
                        </div>
                        
                        <div className="space-y-2 text-[11px]">
                          <div className="flex items-center space-x-2">
                            <span className="text-slate-500">Input URL:</span>
                            <span className={`italic ${colors.text}`}>Dynamic request targets</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-slate-500">Scheduler:</span>
                            <span className={isDarkMode ? 'text-slate-300' : 'text-slate-700'}>Auto proxy rotations & limits</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-slate-500">Store Unit:</span>
                            <span className={isDarkMode ? 'text-slate-300' : 'text-slate-700'}>Pandas DataFrames to Clean CSV</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>

                <div className={`mt-8 pt-4 flex flex-wrap gap-2 items-center justify-between border-t ${
                  isDarkMode ? 'border-slate-900' : 'border-slate-150'
                }`}>
                  <div className="flex flex-wrap gap-1.5">
                    {activeWorkspaceTab === 'mobile' ? (
                      ['React Native', 'TypeScript', 'Redux', 'iOS/Android'].map((tag) => (
                        <span key={tag} className={`px-2 py-0.5 border text-[10px] font-mono rounded ${
                          isDarkMode ? 'bg-slate-950/60 border-slate-850 text-slate-400' : 'bg-white border-slate-200 text-slate-600'
                        }`}>
                          {tag}
                        </span>
                      ))
                    ) : (
                      ['Python', 'Scrapy', 'BeautifulSoup', 'Pandas'].map((tag) => (
                        <span key={tag} className={`px-2 py-0.5 border text-[10px] font-mono rounded ${
                          isDarkMode ? 'bg-slate-950/60 border-slate-850 text-slate-400' : 'bg-white border-slate-200 text-slate-600'
                        }`}>
                          {tag}
                        </span>
                      ))
                    )}
                  </div>

                  <span className={`text-[10px] font-mono ${isDarkMode ? 'text-slate-500' : 'text-slate-500'}`}>
                    Press tab to toggle
                  </span>
                </div>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
