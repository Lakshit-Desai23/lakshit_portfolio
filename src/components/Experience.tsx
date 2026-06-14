import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { experiencesData } from '../data';
import { useTheme } from '../context/ThemeContext';
import { Briefcase, Calendar, MapPin, Building, ChevronDown, ChevronUp, Sparkles, CheckSquare } from 'lucide-react';

export default function Experience() {
  const [expandedId, setExpandedId] = useState<string | null>('exp1');
  const { isDarkMode, colors } = useTheme();

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section 
      id="experience" 
      className={`py-20 transition-colors duration-500 relative overflow-hidden border-t ${
        isDarkMode 
          ? 'bg-[#080c14] border-slate-900/60' 
          : 'bg-[#fafbfe] border-slate-200'
      }`}
    >
      <div className={`absolute top-1/3 right-0 w-[300px] h-[300px] rounded-full blur-[90px] pointer-events-none transition-opacity duration-500 ${
        isDarkMode ? 'bg-emerald-500/5 opacity-100' : 'bg-emerald-400/[0.02] opacity-30'
      }`} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 font-sans">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-mono border transition-colors duration-500 ${colors.bgMuted} ${colors.border} ${colors.text}`}>
            <Briefcase className="w-3.5 h-3.5" />
            <span>PROJECT TIMELINE</span>
          </div>
          <h2 className={`font-display font-black text-3xl sm:text-4xl tracking-tight transition-colors duration-500 ${
            isDarkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Professional Experience
          </h2>
          <p className={`text-sm sm:text-base transition-colors duration-500 ${
            isDarkMode ? 'text-slate-400' : 'text-slate-600'
          }`}>
            Tracing Lakshit's progressive growth across mobile development agencies and automation roles.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Timeline Center Line (Hidden on tiny mobile) */}
          <div className={`absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] pointer-events-none ${
            isDarkMode ? 'bg-slate-800' : 'bg-slate-200'
          }`} />

          <div className="space-y-12">
            {experiencesData.map((exp, index) => {
              const isEven = index % 2 === 0;
              const isExpanded = expandedId === exp.id;
              const isCurrent = exp.period.toLowerCase().includes('present');

              return (
                <div 
                  key={exp.id} 
                  className={`relative flex flex-col md:flex-row items-stretch ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Badge Point */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-[7px] md:-translate-x-1/2 top-1.5 z-20">
                    <div className={`w-4 h-4 rounded-full border-4 transition-colors ${
                      isCurrent 
                        ? `${colors.bg} ${isDarkMode ? 'border-slate-950/60' : 'border-white/60'}` 
                        : `${isDarkMode ? 'bg-[#060910] border-slate-700' : 'bg-slate-200 border-slate-400'}`
                    }`} />
                  </div>

                  {/* Content Card Side */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8 text-left">
                    <motion.div
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-100px' }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className={`border rounded-2xl p-5 hover:bg-opacity-95 transition-all shadow-lg ${
                        isDarkMode 
                          ? isCurrent 
                            ? `${colors.border} bg-slate-900/60 shadow-emerald-500/5` 
                            : 'bg-slate-900/30 border-slate-800 hover:bg-slate-900/50'
                          : isCurrent
                          ? `${colors.border} bg-white shadow-md shadow-slate-200/20`
                          : 'bg-white border-slate-200 hover:bg-[#fafbfd]'
                      }`}
                    >
                      {/* Company & Location Info */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <div className="flex items-center space-x-2">
                          <div className={`w-7 h-7 rounded-lg flex items-center justify-center p-1.5 ${
                            isCurrent ? `${colors.bgMuted} ${colors.text}` : 'bg-slate-500/10 text-slate-500'
                          }`}>
                            <Building className="w-4 h-4" />
                          </div>
                          <div>
                            <span className={`font-display font-black text-sm tracking-tight block ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                              {exp.company}
                            </span>
                            <span className={`text-[10px] font-mono flex items-center ${isDarkMode ? 'text-slate-500' : 'text-slate-600'}`}>
                              <MapPin className="w-3.5 h-3.5 mr-0.5 text-slate-500" />
                              {exp.location}
                            </span>
                          </div>
                        </div>

                        {/* Relative Tag */}
                        {isCurrent && (
                          <span className={`px-2 py-0.5 text-[9px] font-mono font-bold uppercase tracking-wider rounded border ${isDarkMode ? 'bg-slate-900/80' : 'bg-slate-50'} ${colors.text} ${colors.border}`}>
                            Active Role
                          </span>
                        )}
                      </div>

                      {/* Role Name */}
                      <h3 className={`font-display font-extrabold text-base sm:text-lg mt-2 ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                        {exp.role}
                      </h3>

                      {/* Work Period */}
                      <div className={`flex items-center space-x-1 font-mono text-xs mt-1 mb-4 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        <span>{exp.period}</span>
                      </div>

                      {/* Interactive Expander Button */}
                      <button
                        onClick={() => toggleExpand(exp.id)}
                        className={`w-full flex items-center justify-between text-left text-xs font-mono font-bold transition-all p-2.5 rounded-lg border cursor-pointer ${
                          isDarkMode 
                            ? 'text-slate-400 hover:text-white bg-slate-950/70 border-slate-800/80' 
                            : 'text-slate-600 hover:text-slate-900 bg-slate-50/55 border-slate-200'
                        }`}
                      >
                        <span className="flex items-center">
                          <Sparkles className={`w-3.5 h-3.5 mr-1.5 ${colors.text}`} />
                          {isExpanded ? 'Hide Task Bulletins' : 'View Role Bulletins'}
                        </span>
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>

                      {/* Expandable Bullet Points */}
                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className={`overflow-hidden mt-4 pt-4 border-t space-y-3.5 ${isDarkMode ? 'border-slate-800/80' : 'border-slate-100'}`}
                          >
                            <ul className={`space-y-3 text-xs sm:text-sm leading-relaxed list-none ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                              {exp.description.map((bullet, bIdx) => (
                                <li key={bIdx} className="flex items-start space-x-2.5">
                                  <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 mt-2 ${colors.bg}`} />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>

                            {/* Applied Core Skills Tags */}
                            <div className="pt-2">
                              <span className="text-[10px] font-mono text-slate-500 uppercase font-bold tracking-widest block mb-2">
                                Applied Stack:
                              </span>
                              <div className="flex flex-wrap gap-1.5 font-sans">
                                {exp.skills.map((sku) => (
                                  <span 
                                    key={sku}
                                    className={`px-2 py-0.5 rounded text-[10px] font-mono border ${
                                      isDarkMode 
                                        ? 'bg-slate-950 border-slate-800/80 text-slate-300' 
                                        : 'bg-slate-50 border-slate-200 text-slate-600'
                                    }`}
                                  >
                                    {sku}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  </div>

                  {/* Empty Center Fill side (Hidden on small screens) */}
                  <div className="hidden md:block w-1/2" />
                </div>
              );
            })}
          </div>

          {/* Education Block Accent Card */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`mt-16 border rounded-3xl p-6 md:p-8 max-w-2xl mx-auto flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6 relative overflow-hidden text-left ${
              isDarkMode ? 'bg-[#0d1223]/50 border-slate-800 shadow-xl' : 'bg-white border-slate-150 shadow-md'
            }`}
          >
            <div className={`absolute top-0 right-0 w-32 h-32 rounded-bl-full pointer-events-none transition-opacity ${
              isDarkMode ? 'bg-indigo-500/5 opacity-100' : 'bg-indigo-400/[0.03] opacity-30'
            }`} />
            <div className={`w-12 h-12 border rounded-2xl flex items-center justify-center flex-shrink-0 ${colors.bgMuted} ${colors.border} ${colors.text}`}>
              <CheckSquare className="w-6 h-6" />
            </div>
            <div className="space-y-3 flex-1">
              <span className={`text-[10px] sm:text-xs font-mono uppercase tracking-wider font-bold ${colors.text}`}>
                Academic Foundation
              </span>
              <h3 className={`font-display font-black text-xl ${isDarkMode ? 'text-white' : 'text-slate-905'}`}>
                PKM College - BCA Degree
              </h3>
              <p className={`text-xs sm:text-sm leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Completed the <strong className={isDarkMode ? 'text-slate-200' : 'text-slate-800'}>Bachelor of Computer Applications (2020 - 2023)</strong>, specializing in object-oriented logic modules, mobile architectures, computer databases, and software design principles.
              </p>
              <div className={`inline-flex items-center space-x-1.5 px-2.5 py-0.5 border text-[11px] font-mono rounded-md ${
                isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-450' : 'bg-slate-50 border-slate-200 text-slate-600'
              }`}>
                <span>Distinction/First Class Grade Verified</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
