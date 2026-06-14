import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { projectsData } from '../data';
import { useTheme } from '../context/ThemeContext';
import { Smartphone, Laptop, Sparkles, ArrowRight, Settings, Cpu } from 'lucide-react';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'Mobile App' | 'Full-Stack Web' | 'Automation Tool'>('all');
  const [selectedProjectId, setSelectedProjectId] = useState<string>('proj1');
  const { isDarkMode, colors, glassClass, glassBorder } = useTheme();

  const filteredProjects = projectsData.filter((proj) => 
    activeCategory === 'all' || proj.category === activeCategory
  );

  const selectedProj = projectsData.find(p => p.id === selectedProjectId) || projectsData[0];

  return (
    <section 
      id="projects" 
      className={`py-20 transition-colors duration-500 border-t relative overflow-hidden ${
        isDarkMode 
          ? 'bg-[#060a12]/85 border-slate-900/60' 
          : 'bg-[#f8fafc]/90 border-slate-202/60'
      }`}
    >
      <div className={`absolute top-[80%] left-[-10%] w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none transition-opacity duration-500 ${
        isDarkMode ? 'bg-emerald-500/5 opacity-100' : 'bg-emerald-400/[0.02] opacity-35'
      }`} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 font-sans">
        
        {/* Editorial Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-mono border transition-colors duration-500 ${colors.bgMuted} ${colors.border} ${colors.text}`}>
            <Smartphone className="w-3.5 h-3.5" />
            <span>PRODUCTION SHOWCASE</span>
          </div>
          <h2 className={`font-display font-medium text-3xl sm:text-4xl tracking-tight transition-colors duration-500 ${
            isDarkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Developer Projects Studio
          </h2>
          <p className={`text-sm sm:text-base transition-colors duration-500 ${
            isDarkMode ? 'text-slate-400' : 'text-slate-600'
          }`}>
            Select an application to see technical details and trace the secure architectural blueprints designed for integration.
          </p>
        </div>

        {/* Categories Toolbar */}
        <div className={`flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 p-3.5 rounded-2xl border transition-colors duration-500 max-w-4xl mx-auto ${
          isDarkMode 
            ? 'bg-slate-900/40 border-slate-800/80' 
            : 'bg-white border-slate-200'
        }`}>
          <div className={`flex items-center space-x-2 text-xs font-mono ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            <Settings className={`w-4 h-4 animate-spin-slow ${colors.text}`} />
            <span>Filter Deployments:</span>
          </div>
          <div className="flex flex-wrap gap-1.5 justify-center sm:justify-end">
            {(['all', 'Mobile App', 'Full-Stack Web', 'Automation Tool'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  const filtered = projectsData.filter(p => cat === 'all' || p.category === cat);
                  if (filtered.length > 0 && !filtered.some(p => p.id === selectedProjectId)) {
                    setSelectedProjectId(filtered[0].id);
                  }
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-display font-medium transition-all cursor-pointer ${
                  activeCategory === cat
                    ? `${colors.bg} ${isDarkMode ? 'text-slate-950 font-bold' : 'text-white font-bold'} shadow-md shadow-slate-500/15`
                    : `${isDarkMode ? 'text-slate-400 hover:text-slate-205 hover:bg-slate-800/50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}`
                }`}
              >
                {cat === 'all' ? 'All Systems' : cat + 's'}
              </button>
            ))}
          </div>
        </div>

        {/* Studio Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Grid: Project Cards selection */}
          <div className="lg:col-span-6 space-y-4">
            <AnimatePresence mode="popLayout font-sans">
              {filteredProjects.map((proj) => {
                const isSelected = selectedProjectId === proj.id;
                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.3 }}
                    key={proj.id}
                    onClick={() => setSelectedProjectId(proj.id)}
                    className={`p-5 rounded-2xl border transition-all cursor-pointer group relative overflow-hidden flex flex-col justify-between text-left ${
                      isSelected
                        ? isDarkMode
                          ? `${colors.border} bg-slate-900/80 shadow-lg`
                          : `${colors.border} bg-white shadow-lg`
                        : isDarkMode
                        ? 'bg-slate-900/30 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/50'
                        : 'bg-white border-slate-201 hover:border-slate-300 hover:bg-[#fafbfd]'
                    }`}
                  >
                    {isSelected && (
                      <div className={`absolute left-0 top-0 bottom-0 w-[4px] ${colors.bg}`} />
                    )}

                    <div>
                      {/* Platform Tags details */}
                      <div className="flex items-center justify-between mb-3 text-xs">
                        <span className={`font-mono text-[10px] tracking-widest uppercase font-semibold ${isDarkMode ? 'text-slate-500' : 'text-slate-450'}`}>
                          {proj.category}
                        </span>
                        <div className={`flex items-center space-x-1.5 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                          {proj.layout === 'mobile' ? (
                            <Smartphone className={`w-3.5 h-3.5 ${colors.text}`} />
                          ) : (
                            <Laptop className={`w-3.5 h-3.5 ${colors.text}`} />
                          )}
                          <span className="font-mono text-[10px]">
                            {proj.platform}
                          </span>
                        </div>
                      </div>

                      {/* Card Title */}
                      <h3 className={`font-display font-semibold text-sm sm:text-base transition-colors duration-200 ${
                        isSelected 
                          ? colors.text 
                          : isDarkMode 
                          ? 'text-slate-100 group-hover:text-slate-300' 
                          : 'text-slate-800 group-hover:text-slate-900'
                      }`}>
                        {proj.title}
                      </h3>

                      {/* Brief Bulletins */}
                      <ul className={`mt-3.5 space-y-2 text-xs sm:text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                        {proj.description.slice(0, 2).map((bullet, idx) => (
                          <li key={idx} className="flex items-start">
                            <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5 mr-2.5 ${colors.bg}`} />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Stacks Tags footer */}
                    <div className={`mt-6 flex flex-wrap items-center justify-between gap-3 pt-3 border-t ${isDarkMode ? 'border-slate-900' : 'border-slate-100'}`}>
                      <div className="flex flex-wrap gap-1">
                        {proj.technologies.slice(0, 3).map(tech => (
                          <span key={tech} className={`px-2 py-0.5 rounded text-[10px] font-mono border ${
                            isDarkMode 
                              ? 'bg-slate-950 border-slate-850 text-slate-400' 
                              : 'bg-slate-50 border-slate-200 text-slate-600'
                          }`}>
                            {tech}
                          </span>
                        ))}
                        {proj.technologies.length > 3 && (
                          <span className={`text-[10px] font-mono ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                            +{proj.technologies.length - 3} more
                          </span>
                        )}
                      </div>

                      <span className={`text-[11px] font-medium font-mono flex items-center group-hover:translate-x-0.5 transition-transform ${colors.text}`}>
                        Explore Blueprint
                        <ArrowRight className="w-3 h-3 ml-1" />
                      </span>
                    </div>

                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Right Grid: Exquisite Technical Architecture Blueprint Visualizer */}
          <div className="lg:col-span-6 w-full text-left">
            <div className={`border rounded-3xl overflow-hidden flex flex-col h-full shadow-2xl relative ${
              isDarkMode ? 'bg-[#0b0f19] border-slate-800/85' : 'bg-white border-slate-200'
            }`}>
              
              {/* Simulator Header Decorator */}
              <div className={`border-b px-6 py-4 flex items-center justify-between ${
                isDarkMode ? 'bg-[#060911] border-slate-850' : 'bg-slate-5-0/40 bg-slate-100/30 border-slate-200'
              }`}>
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-1.5">
                    <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-800" />
                    <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-800" />
                    <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-800" />
                  </div>
                  <span className={`font-mono text-[11px] pl-2 border-l uppercase tracking-wider font-semibold ${
                    isDarkMode ? 'text-slate-400 border-slate-800' : 'text-slate-600 border-slate-200'
                  }`}>
                    Integration Specifications
                  </span>
                </div>
                
                <div className={`flex items-center space-x-1 font-mono text-[10px] px-2.5 py-1 rounded border ${
                   isDarkMode ? 'bg-slate-950 text-slate-400 border-slate-850' : 'bg-white text-slate-655 border-slate-200'
                }`}>
                  <Cpu className={`w-3 h-3 ${colors.text}`} />
                  <span>Interactive Map</span>
                </div>
              </div>

              {/* Dynamic Project Specs Metadata */}
              <div className={`p-5 border-b text-left ${
                isDarkMode ? 'bg-slate-900/15 border-slate-850' : 'bg-slate-50/20 border-slate-200'
              }`}>
                <div className={`inline-flex items-center space-x-1.5 px-2 py-0.5 border rounded text-[10px] font-mono mb-2 ${
                  isDarkMode ? 'bg-slate-950 border-slate-850 text-emerald-450' : 'bg-white border-slate-200 text-emerald-600'
                }`}>
                  <Sparkles className="w-3 h-3" />
                  <span>STABLE RELEASE</span>
                </div>
                <h4 className={`font-display font-semibold text-base ${isDarkMode ? 'text-white' : 'text-slate-905'}`}>
                  {selectedProj.title}
                </h4>
                <p className={`font-mono text-[11px] mt-1 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  Architecture Class: {selectedProj.category.toUpperCase()} ({selectedProj.platform})
                </p>
              </div>

              {/* DYNAMIC SYSTEM FLOW DIAGRAM BLOCK */}
              <div className={`flex-1 p-6 flex flex-col justify-between items-stretch ${
                isDarkMode ? 'bg-[#04070e]' : 'bg-[#fafbfd]'
              }`}>
                
                <div className="space-y-6">
                  <span className="text-[10px] font-mono text-slate-500 block font-bold text-left uppercase tracking-wider">
                    Data Pipeline Flowchart
                  </span>

                  {/* Flow Map for proj1: EasyMIS Banking */}
                  {selectedProj.id === 'proj1' && (
                    <div className="space-y-4 animate-fade-in text-left">
                      {/* Step 1 */}
                      <div className={`border rounded-xl p-3 flex space-x-3 items-start ${
                        isDarkMode ? 'bg-slate-900/60 border-slate-850' : 'bg-white border-slate-200 shadow-sm'
                      }`}>
                        <div className={`p-2 rounded-lg text-xs font-mono font-bold ${colors.bgMuted} ${colors.text}`}>01</div>
                        <div>
                          <span className={`text-xs font-bold font-mono block ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>Mobile Client App (React Native UI)</span>
                          <span className={`text-[11px] ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>Stores balanced saving ledgers locally and handles session sessions securely.</span>
                        </div>
                      </div>
                      
                      {/* Arrow */}
                      <div className={`text-center font-bold font-mono text-xs py-0.5 ${colors.text} opacity-70`}>↓ TLS Secured Headers</div>

                      {/* Step 2 */}
                      <div className={`border rounded-xl p-3 flex space-x-3 items-start ${
                        isDarkMode ? 'bg-slate-900/60 border-slate-850' : 'bg-white border-slate-205 shadow-sm'
                      }`}>
                        <div className={`p-2 rounded-lg text-xs font-mono font-bold ${colors.bgMuted} ${colors.text}`}>02</div>
                        <div>
                          <span className={`text-xs font-bold font-mono block ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>Axios Interceptor Middleware Layer</span>
                          <span className={`text-[11px] ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>Intercepts headers, verifies auth tokens, maps RTGS dynamic balances.</span>
                        </div>
                      </div>

                      {/* Arrow */}
                      <div className={`text-center font-bold font-mono text-xs py-0.5 ${colors.text} opacity-70`}>↓ JSON Decoupling</div>

                      {/* Step 3 */}
                      <div className={`border rounded-xl p-3 flex space-x-3 items-start ${
                        isDarkMode ? 'bg-slate-900/60 border-slate-855' : 'bg-white border-slate-205 shadow-sm'
                      }`}>
                        <div className={`p-2 rounded-lg text-xs font-mono font-bold ${colors.bgMuted} ${colors.text}`}>03</div>
                        <div>
                          <span className={`text-xs font-bold font-mono block ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>Secure Banking Ledger DB</span>
                          <span className={`text-[11px] ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>Aggregates dynamic ledger feeds under real-time MIS reports.</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Flow Map for proj2: MobiPro Banking */}
                  {selectedProj.id === 'proj2' && (
                    <div className="space-y-4 animate-fade-in text-left">
                      {/* Step 1 */}
                      <div className={`border rounded-xl p-3 flex space-x-3 items-start ${
                        isDarkMode ? 'bg-slate-900/60 border-slate-855' : 'bg-white border-slate-205 shadow-sm'
                      }`}>
                        <div className={`p-2 rounded-lg text-xs font-mono font-bold ${colors.bgMuted} ${colors.text}`}>01</div>
                        <div>
                          <span className={`text-xs font-bold font-mono block ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>Native State Service (Java/Kotlin)</span>
                          <span className={`text-[11px] ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>Initializes OS Broadcast receivers, maps API feeds directly into high-fidelity screens.</span>
                        </div>
                      </div>

                      {/* Arrow */}
                      <div className={`text-center font-bold font-mono text-xs py-0.5 ${colors.text} opacity-70`}>↓ FCM Push Listeners</div>

                      {/* Step 2 */}
                      <div className={`border rounded-xl p-3 flex space-x-3 items-start ${
                        isDarkMode ? 'bg-slate-900/60 border-slate-855' : 'bg-white border-slate-205 shadow-sm'
                      }`}>
                        <div className={`p-2 rounded-lg text-xs font-mono font-bold ${colors.bgMuted} ${colors.text}`}>02</div>
                        <div>
                          <span className={`text-xs font-bold font-mono block ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>Firebase FCM Message Router</span>
                          <span className={`text-[11px] ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>Pushes immediate transaction notifications directly to the device payload.</span>
                        </div>
                      </div>

                      {/* Arrow */}
                      <div className={`text-center font-bold font-mono text-xs py-0.5 ${colors.text} opacity-70`}>↓ JSON Stream Parser</div>

                      {/* Step 3 */}
                      <div className={`border rounded-xl p-3 flex space-x-3 items-start ${
                        isDarkMode ? 'bg-slate-900/60 border-slate-855' : 'bg-white border-slate-205 shadow-sm'
                      }`}>
                        <div className={`p-2 rounded-lg text-xs font-mono font-bold ${colors.bgMuted} ${colors.text}`}>03</div>
                        <div>
                          <span className={`text-xs font-bold font-mono block ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>Core Network Credential Feed</span>
                          <span className={`text-[11px] ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>Parses stream endpoints securely to prevent local credential leaks.</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Flow Map for proj3: Restaurant Ordering */}
                  {selectedProj.id === 'proj3' && (
                    <div className="space-y-4 animate-fade-in text-left">
                      {/* Step 1 */}
                      <div className={`border rounded-xl p-3 flex space-x-3 items-start ${
                        isDarkMode ? 'bg-slate-900/60 border-slate-850' : 'bg-white border-slate-250 shadow-sm'
                      }`}>
                        <div className={`p-2 rounded-lg text-xs font-mono font-bold ${colors.bgMuted} ${colors.text}`}>01</div>
                        <div>
                          <span className={`text-xs font-bold font-mono block ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>Dart Stream Controllers</span>
                          <span className={`text-[11px] ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>Manages high-frequency shopping cart updates and items counter states in memory.</span>
                        </div>
                      </div>

                      {/* Arrow */}
                      <div className={`text-center font-bold font-mono text-xs py-0.5 ${colors.text} opacity-70`}>↓ JSON Decoders</div>

                      {/* Step 2 */}
                      <div className={`border rounded-xl p-3 flex space-x-3 items-start ${
                        isDarkMode ? 'bg-slate-900/60 border-slate-850' : 'bg-white border-slate-250 shadow-sm'
                      }`}>
                        <div className={`p-2 rounded-lg text-xs font-mono font-bold ${colors.bgMuted} ${colors.text}`}>02</div>
                        <div>
                          <span className={`text-xs font-bold font-mono block ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>Dynamic Catalog Deserializer Class</span>
                          <span className={`text-[11px] ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>Decodes unstructured nested Italian restaurant catalog feeds cleanly into type safe entities.</span>
                        </div>
                      </div>

                      {/* Arrow */}
                      <div className={`text-center font-bold font-mono text-xs py-0.5 ${colors.text} opacity-70`}>↓ Device Adaptations</div>

                      {/* Step 3 */}
                      <div className={`border rounded-xl p-3 flex space-x-3 items-start ${
                        isDarkMode ? 'bg-slate-900/60 border-slate-850' : 'bg-white border-slate-250 shadow-sm'
                      }`}>
                        <div className={`p-2 rounded-lg text-xs font-mono font-bold ${colors.bgMuted} ${colors.text}`}>03</div>
                        <div>
                          <span className={`text-xs font-bold font-mono block ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>Flutter Layout Engine Canvas</span>
                          <span className={`text-[11px] ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>Guarantees precise rendering adaptations across standard and legacy screens.</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Flow Map for proj4: E-Commerce Django */}
                  {selectedProj.id === 'proj4' && (
                    <div className="space-y-4 animate-fade-in text-left">
                      {/* Step 1 */}
                      <div className={`border rounded-xl p-3 flex space-x-3 items-start ${
                        isDarkMode ? 'bg-slate-900/60 border-slate-850' : 'bg-white border-slate-250 shadow-sm'
                      }`}>
                        <div className={`p-2 rounded-lg text-xs font-mono font-bold ${colors.bgMuted} ${colors.text}`}>01</div>
                        <div>
                          <span className={`text-xs font-bold font-mono block ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>User Transaction Session (Django Client)</span>
                          <span className={`text-[11px] ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>Validates active session cookies, guards against CSRF, and submits requests.</span>
                        </div>
                      </div>

                      {/* Arrow */}
                      <div className={`text-center font-bold font-mono text-xs py-0.5 ${colors.text} opacity-70`}>↓ Django ORM Schema</div>

                      {/* Step 2 */}
                      <div className={`border rounded-xl p-3 flex space-x-3 items-start ${
                        isDarkMode ? 'bg-slate-900/60 border-slate-850' : 'bg-white border-slate-250 shadow-sm'
                      }`}>
                        <div className={`p-2 rounded-lg text-xs font-mono font-bold ${colors.bgMuted} ${colors.text}`}>02</div>
                        <div>
                          <span className={`text-xs font-bold font-mono block ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>Model & Inventory Query Hub</span>
                          <span className={`text-[11px] ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>Queries database models directly, and locks inventory quantities to prevent racings.</span>
                        </div>
                      </div>

                      {/* Arrow */}
                      <div className={`text-center font-bold font-mono text-xs py-0.5 ${colors.text} opacity-70`}>↓ PostgreSQL Acid Commit</div>

                      {/* Step 3 */}
                      <div className={`border rounded-xl p-3 flex space-x-3 items-start ${
                        isDarkMode ? 'bg-slate-900/60 border-slate-850' : 'bg-white border-slate-250 shadow-sm'
                      }`}>
                        <div className={`p-2 rounded-lg text-xs font-mono font-bold ${colors.bgMuted} ${colors.text}`}>03</div>
                        <div>
                          <span className={`text-xs font-bold font-mono block ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>Relational PostgreSQL DB</span>
                          <span className={`text-[11px] ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>Locks thread and persists ACID transaction to verify purchase compliance.</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Flow Map for proj5: Python Auto Web Scraping */}
                  {selectedProj.id === 'proj5' && (
                    <div className="space-y-4 animate-fade-in text-left">
                      {/* Step 1 */}
                      <div className={`border rounded-xl p-3 flex space-x-3 items-start ${
                        isDarkMode ? 'bg-slate-900/60 border-slate-850' : 'bg-white border-slate-250 shadow-sm'
                      }`}>
                        <div className={`p-2 rounded-lg text-xs font-mono font-bold ${colors.bgMuted} ${colors.text}`}>01</div>
                        <div>
                          <span className={`text-xs font-bold font-mono block ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>Target DOM Locator Nodes</span>
                          <span className={`text-[11px] ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>Executes Selenium frames to bypass dynamic JS triggers and load raw tables.</span>
                        </div>
                      </div>

                      {/* Arrow */}
                      <div className={`text-center font-bold font-mono text-xs py-0.5 ${colors.text} opacity-70`}>↓ BeautifulSoup parsing</div>

                      {/* Step 2 */}
                      <div className={`border rounded-xl p-3 flex space-x-3 items-start ${
                        isDarkMode ? 'bg-slate-900/60 border-slate-850' : 'bg-white border-slate-250 shadow-sm'
                      }`}>
                        <div className={`p-2 rounded-lg text-xs font-mono font-bold ${colors.bgMuted} ${colors.text}`}>02</div>
                        <div>
                          <span className={`text-xs font-bold font-mono block ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>BeautifulSoup Data Aggregator</span>
                          <span className={`text-[11px] ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>Harvests tag structures, captures text layers, flags exceptions.</span>
                        </div>
                      </div>

                      {/* Arrow */}
                      <div className={`text-center font-bold font-mono text-xs py-0.5 ${colors.text} opacity-70`}>↓ Pandas DataFrame Matrices</div>

                      {/* Step 3 */}
                      <div className={`border rounded-xl p-3 flex space-x-3 items-start ${
                        isDarkMode ? 'bg-slate-900/60 border-slate-850' : 'bg-white border-slate-250 shadow-sm'
                      }`}>
                        <div className={`p-2 rounded-lg text-xs font-mono font-bold ${colors.bgMuted} ${colors.text}`}>03</div>
                        <div>
                          <span className={`text-xs font-bold font-mono block ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>Structured Output Export (CSV/JSON)</span>
                          <span className={`text-[11px] ${isDarkMode ? 'text-slate-450' : 'text-slate-600'}`}>Runs Pandas matrices cleanses, outputs highly aligned structured datasets.</span>
                        </div>
                      </div>
                    </div>
                  )}

                </div>

                {/* Bottom Architectural Summary */}
                <div className={`mt-8 pt-4 text-left border-t ${isDarkMode ? 'border-slate-900' : 'border-slate-100'}`}>
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block font-bold mb-1">
                    System Implementation Summary:
                  </span>
                  <p className={`text-xs leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-605'}`}>
                    This project was built with strict modularity rules, leveraging {selectedProj.technologies.join(', ')} to achieve responsive execution times and zero storage leakage.
                  </p>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
