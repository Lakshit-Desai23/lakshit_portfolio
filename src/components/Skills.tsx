import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { skillsData, experiencesData, projectsData } from '../data';
import { useTheme } from '../context/ThemeContext';
import { Award, CheckCircle2, Terminal, Info, SlidersHorizontal, BookOpen } from 'lucide-react';

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'mobile' | 'language' | 'backend-db' | 'scraping-data' | 'tools-dev'>('all');
  const [recruiterSkill, setRecruiterSkill] = useState<string | null>(null);
  const [skillSearch, setSkillSearch] = useState('');
  const { isDarkMode, colors, glassClass, glassBorder } = useTheme();

  const categories = [
    { id: 'all', name: 'All Skills' },
    { id: 'mobile', name: 'Mobile SDKs' },
    { id: 'language', name: 'Languages' },
    { id: 'backend-db', name: 'Backend & APIs' },
    { id: 'scraping-data', name: 'Scraping & Data' },
    { id: 'tools-dev', name: 'Tools' }
  ];

  const filteredSkills = skillsData.filter((skill) => {
    const matchesCategory = selectedCategory === 'all' || skill.category === selectedCategory;
    const matchesSearch = skill.name.toLowerCase().includes(skillSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Get matching projects and experiences for the Recruiter Matcher
  const getMatchingItems = (skillName: string) => {
    const matchedExps = experiencesData.filter(exp => 
      exp.skills.some(s => s.toLowerCase().includes(skillName.toLowerCase()) || skillName.toLowerCase().includes(s.toLowerCase()))
    );
    const matchedProjs = projectsData.filter(proj => 
      proj.technologies.some(t => t.toLowerCase().includes(skillName.toLowerCase()) || skillName.toLowerCase().includes(t.toLowerCase()))
    );
    return { matchedExps, matchedProjs };
  };

  const selectedMatches = recruiterSkill ? getMatchingItems(recruiterSkill) : { matchedExps: [], matchedProjs: [] };

  const matcherPresets = [
    'React Native', 'Flutter', 'Python', 'REST API Integration', 'BeautifulSoup', 'Firebase (Auth/Firestore)'
  ];

  return (
    <section 
      id="skills" 
      className={`py-20 transition-colors duration-500 border-t relative overflow-hidden ${
        isDarkMode 
          ? 'bg-[#060a12]/85 border-slate-900/60' 
          : 'bg-[#f4f6fa]/70 border-slate-202/60'
      }`}
    >
      <div className={`absolute top-1/2 left-0 w-[400px] h-[400px] rounded-full blur-[100px] pointer-events-none transition-all duration-500 ${
        isDarkMode ? 'bg-indigo-500/5 opacity-80' : 'bg-indigo-400/[0.02] opacity-30'
      }`} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 font-sans">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-mono border transition-colors duration-500 ${colors.bgMuted} ${colors.border} ${colors.text}`}>
            <Award className="w-3.5 h-3.5" />
            <span>EXPERT CAPABILITIES</span>
          </div>
          <h2 className={`font-display font-bold text-3xl sm:text-4xl tracking-tight transition-colors duration-500 ${
            isDarkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Specialized Skills Matrix
          </h2>
          <p className={`text-sm sm:text-base transition-colors duration-500 ${
            isDarkMode ? 'text-slate-400' : 'text-slate-600'
          }`}>
            Responsive cross-platform rendering, clean architectural data hydration, and rapid-harvest web scraping algorithms.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Interactive Skills Explorer */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-3 rounded-xl border transition-colors duration-500 ${
              isDarkMode 
                ? 'bg-slate-900/40 border-slate-800/80' 
                : 'bg-white border-slate-200'
            }`}>
              {/* Category selector */}
              <div className={`flex items-center space-x-2 font-mono text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-605'}`}>
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Filter matrix:</span>
              </div>
              <input
                type="text"
                placeholder="Search individual skill..."
                value={skillSearch}
                onChange={(e) => setSkillSearch(e.target.value)}
                className={`border rounded-lg py-1 px-3 text-xs w-full sm:w-48 font-mono placeholder:text-slate-500 focus:outline-none ${
                  isDarkMode 
                    ? 'bg-slate-950 border-slate-800 text-white focus:border-slate-500' 
                    : 'bg-slate-50 border-slate-200 text-slate-850 focus:border-slate-400'
                }`}
              />
            </div>

            {/* Desktop Category Navigation */}
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id as any)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-display font-medium transition-all cursor-pointer ${
                    selectedCategory === cat.id
                      ? `${colors.bg} ${isDarkMode ? 'text-slate-950 font-bold' : 'text-white font-bold'} shadow-md shadow-slate-500/15`
                      : `${isDarkMode ? 'text-slate-400 bg-slate-900/60 border border-slate-800' : 'text-slate-600 bg-white border border-slate-200'} hover:opacity-90`
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Skills Progress Indicator List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <AnimatePresence mode="popLayout">
                {filteredSkills.map((skill) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    key={skill.name}
                    onClick={() => setRecruiterSkill(skill.name)}
                    className={`border rounded-xl p-4 transition-all cursor-pointer group relative overflow-hidden ${
                      isDarkMode 
                        ? recruiterSkill === skill.name
                          ? `${colors.border} bg-slate-900 shadow-md`
                          : 'bg-slate-900/40 border-slate-800 hover:border-slate-700 hover:bg-slate-900/65'
                        : recruiterSkill === skill.name
                        ? `${colors.border} bg-white shadow-md`
                        : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-[#fafbfd]'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className={`font-display font-semibold text-xs sm:text-sm group-hover:opacity-100 transition-opacity ${
                        isDarkMode ? 'text-slate-200 group-hover:text-white' : 'text-slate-800 group-hover:text-slate-955'
                      }`}>
                        {skill.name}
                      </span>
                      <span className={`text-xs font-mono ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                        {skill.level}%
                      </span>
                    </div>

                    {/* Progress bar container */}
                    <div className={`w-full h-1.5 rounded-full overflow-hidden ${isDarkMode ? 'bg-slate-955' : 'bg-slate-100'}`}>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className={`h-full rounded-full bg-gradient-to-r ${colors.gradientFrom} ${colors.gradientTo}`}
                      />
                    </div>

                    <div className="flex justify-between items-center mt-2.5 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className={`text-[10px] font-mono flex items-center ${colors.text}`}>
                        <Terminal className="w-3 h-3 mr-1" />
                        View technology context
                      </span>
                      <span className={`text-[10px] px-1 py-0.2 rounded font-mono ${
                        isDarkMode ? 'bg-slate-800 text-slate-450' : 'bg-slate-100 text-slate-500 border border-slate-200'
                      }`}>
                        {skill.category}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: Dynamic Project Context Inspector */}
          <div className="lg:col-span-12 xl:col-span-5 w-full">
            <div className={`rounded-2xl p-5 sm:p-6 lg:sticky lg:top-24 space-y-6 ${glassClass} ${glassBorder}`}>
              
              <div className="space-y-2 text-left">
                <div className="flex items-center space-x-2">
                  <div className={`w-2 h-2 rounded-full ${colors.bg}`} />
                  <span className={`font-mono text-xs font-bold uppercase tracking-wider ${colors.text}`}>
                    Interactive Stack Inspector
                  </span>
                </div>
                <h3 className={`font-display font-semibold text-lg ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Capability Reference Map
                </h3>
                <p className={`text-xs font-sans leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  Select any technology from the skills matrix to instantly trace exactly how and where it was applied across Lakshit's professional timeline.
                </p>
              </div>

              {/* presets selection */}
              <div className="space-y-2 text-left">
                <span className={`text-[11px] font-mono uppercase tracking-widest block font-bold ${
                  isDarkMode ? 'text-slate-500' : 'text-slate-600'
                }`}>
                  Core Technologies:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {matcherPresets.map((preset) => (
                    <button
                      key={preset}
                      onClick={() => setRecruiterSkill(preset)}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-mono transition-all cursor-pointer ${
                        recruiterSkill === preset
                          ? `${colors.bgMuted} ${colors.text} border ${colors.border}`
                          : `${isDarkMode ? 'bg-slate-950 text-slate-400 border border-slate-800/80' : 'bg-slate-50 text-slate-600 border border-slate-200'} hover:opacity-90`
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              {/* Matching display */}
              <div className={`border rounded-xl p-4 min-h-[220px] flex flex-col justify-between text-left ${
                isDarkMode ? 'bg-slate-950/80 border-slate-800' : 'bg-white border-slate-200'
              }`}>
                <div>
                  <div className={`flex items-center justify-between border-b pb-2 mb-3 ${
                    isDarkMode ? 'border-slate-800' : 'border-slate-100'
                  }`}>
                    <span className={`text-[11px] font-mono block font-bold ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                      ACTIVE FILTER:
                    </span>
                    {recruiterSkill && (
                      <button
                        onClick={() => setRecruiterSkill(null)}
                        className={`text-[10px] cursor-pointer hover:underline font-mono ${colors.text}`}
                      >
                        Clear Filter
                      </button>
                    )}
                  </div>

                  {!recruiterSkill ? (
                    <div className="flex flex-col items-center justify-center text-center py-6 space-y-3">
                      <BookOpen className="w-8 h-8 text-slate-500" />
                      <p className="text-xs text-slate-550 font-normal leading-relaxed max-w-[240px]">
                        Select any capability tile on the left to verify active projects and work history.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4 animate-fade-in text-xs">
                      <div className="flex items-center justify-between">
                        <span className={`text-sm font-display font-bold ${colors.text}`}>
                          {recruiterSkill}
                        </span>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono border uppercase font-bold ${
                          isDarkMode 
                            ? 'bg-slate-900 text-indigo-300 border border-indigo-500/20' 
                            : 'bg-slate-50 text-slate-700 border border-slate-200'
                        }`}>
                          Verified Stack
                        </span>
                      </div>

                      {/* Matching Experiences */}
                      {selectedMatches.matchedExps.length > 0 && (
                        <div className="space-y-2">
                          <span className="text-[10px] font-mono text-slate-505 block uppercase font-bold">
                            Applied in Work Timeline ({selectedMatches.matchedExps.length})
                          </span>
                          <div className="space-y-1.5">
                            {selectedMatches.matchedExps.map(exp => (
                              <div key={exp.id} className={`p-2 rounded border flex items-start space-x-2 ${
                                isDarkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-150'
                              }`}>
                                <CheckCircle2 className={`w-3.5 h-3.5 flex-shrink-0 mt-0.5 ${colors.text}`} />
                                <div>
                                  <span className={`block font-bold ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>{exp.role}</span>
                                  <span className={`block text-[10px] ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{exp.company} | {exp.period.split('to')[0]}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Matching Projects */}
                      {selectedMatches.matchedProjs.length > 0 ? (
                        <div className="space-y-2">
                          <span className="text-[10px] font-mono text-slate-500 block uppercase font-bold">
                            Demonstrated Projects ({selectedMatches.matchedProjs.length})
                          </span>
                          <div className="space-y-1.5">
                            {selectedMatches.matchedProjs.map(proj => (
                              <div key={proj.id} className={`p-2 rounded border flex items-start space-x-2 ${
                                isDarkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-150'
                              }`}>
                                <CheckCircle2 className={`w-3.5 h-3.5 flex-shrink-0 mt-0.5 ${colors.text}`} />
                                <div>
                                  <span className={`block font-bold ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>{proj.title}</span>
                                  <span className={`block text-[10px] font-mono italic ${isDarkMode ? 'text-slate-500' : 'text-slate-600'}`}>{proj.platform}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : selectedMatches.matchedExps.length === 0 && (
                        <div className={`flex flex-col items-center justify-center text-center py-4 p-3 rounded border ${
                          isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-150'
                        }`}>
                          <Info className="w-4 h-4 text-slate-500 mb-1" />
                          <p className="text-[10px] text-slate-500 leading-relaxed font-mono">
                            Related cross-functional logic and system patterns in verified experience.
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className={`mt-4 pt-3 text-center border-t ${
                  isDarkMode ? 'border-slate-800' : 'border-slate-150'
                }`}>
                  <span className="text-[9px] font-mono text-slate-500 block">
                    Data verified from Lakshit Desai's professional timeline
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
