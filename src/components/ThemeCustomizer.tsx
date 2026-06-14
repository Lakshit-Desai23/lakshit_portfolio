import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useTheme, ThemePreset, GlassPreset } from '../context/ThemeContext';
import { 
  Palette, 
  Sun, 
  Moon, 
  Sparkles, 
  X, 
  Info, 
  Layers, 
  Check, 
  MessageSquare, 
  Trash2, 
  Calendar, 
  Sliders, 
  Inbox,
  AlertCircle
} from 'lucide-react';

interface LocalMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}

export default function ThemeCustomizer() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'settings' | 'inquiries'>('settings');
  const [messages, setMessages] = useState<LocalMessage[]>([]);
  
  const {
    isDarkMode,
    toggleDarkMode,
    accent,
    setAccent,
    glass,
    setGlass,
    colors,
    glassClass,
    glassBorder
  } = useTheme();

  // Load message queue from local storage whenever drawer opens or active tab shifts to inquiries
  useEffect(() => {
    if (isOpen) {
      const savedMsgs = localStorage.getItem('lakshit_portfolio_msgs') || '[]';
      try {
        setMessages(JSON.parse(savedMsgs));
      } catch (err) {
        setMessages([]);
      }
    }
  }, [isOpen, activeTab]);

  const handleDeleteMessage = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = messages.filter(m => m.id !== id);
    setMessages(updated);
    localStorage.setItem('lakshit_portfolio_msgs', JSON.stringify(updated));
  };

  const presets: { id: ThemePreset; name: string; color: string; desc: string }[] = [
    { id: 'emerald', name: 'Emerald Forest', color: 'bg-emerald-500', desc: 'Clean, professional UI accent' },
    { id: 'indigo', name: 'Aurora Indigo', color: 'bg-indigo-500', desc: 'Sleek, tech-focused design' },
    { id: 'cyan', name: 'Ocean Cyan', color: 'bg-cyan-500', desc: 'High-contrast creative workspace' },
    { id: 'rose', name: 'Sunset Rose', color: 'bg-rose-500', desc: 'Warm, elegant editorial palette' },
    { id: 'amber', name: 'Solar Amber', color: 'bg-amber-500', desc: 'High visibility energetic tone' },
    { id: 'purple', name: 'Digital Amethyst', color: 'bg-purple-500', desc: 'Deep cosmic cyberpunk accent' }
  ];

  const glassLevels: { id: GlassPreset; name: string; desc: string }[] = [
    { id: 'medium', name: 'Frosted Slik', desc: 'Standard transparency and blur' },
    { id: 'high', name: 'Saturated Ice', desc: 'Balanced density and dark overlay' },
    { id: 'ultra', name: 'Solid Velvet', desc: 'Low opacity, maximum visibility' }
  ];

  return (
    <>
      {/* Floating Sparkles Palette Launcher - Positioned Left Bottom */}
      <div className="fixed bottom-6 left-6 z-40">
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => setIsOpen(!isOpen)}
          className={`h-12 w-12 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 shadow-xl border ${colors.border} ${
            isDarkMode 
              ? 'bg-slate-950/90 text-white hover:bg-slate-900' 
              : 'bg-white/90 text-slate-900 hover:bg-slate-50'
          }`}
          title="Open Theme & Workspace Settings"
          id="theme-launcher-btn"
        >
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          >
            <Palette className={`w-5.5 h-5.5 ${colors.text}`} />
          </motion.div>
        </motion.button>
      </div>

      {/* Slide-out High-end Sidebar & Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Dark Blurred Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-[#020617]/60 backdrop-blur-xs z-40 cursor-pointer"
              id="theme-backdrop"
            />

            {/* Sidebar Shell */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className={`fixed top-0 right-0 bottom-0 z-50 w-full sm:w-[410px] shadow-2xl ${glassClass} ${glassBorder} border-y-0 border-r-0 flex flex-col`}
              id="theme-sidebar-panel"
            >
              {/* Top Title Section */}
              <div className={`p-6 border-b ${isDarkMode ? 'border-slate-800/60' : 'border-slate-205'} flex flex-col gap-4`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <div className="p-2 rounded-xl bg-slate-500/10 flex items-center justify-center">
                      <Sparkles className={`w-5 h-5 ${colors.textClass || colors.text}`} />
                    </div>
                    <div>
                      <h4 className={`text-sm font-display font-black uppercase tracking-wider ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        Workspace Hub
                      </h4>
                      <span className="text-[10px] font-mono text-slate-500 block">Personalize Portfolio Aesthetics</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => setIsOpen(false)}
                    className={`p-1.5 rounded-lg hover:bg-slate-500/10 transition-colors ${
                      isDarkMode ? 'text-slate-400 hover:text-white' : 'text-slate-550 hover:text-slate-900'
                    }`}
                    id="theme-close-btn"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Tab Controls */}
                <div className={`p-1 rounded-xl flex items-center border ${
                  isDarkMode ? 'bg-slate-950/80 border-slate-800/80' : 'bg-slate-100 border-slate-200'
                }`}>
                  <button
                    onClick={() => setActiveTab('settings')}
                    className={`flex-1 flex items-center justify-center space-x-2 py-2 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                      activeTab === 'settings'
                        ? isDarkMode
                          ? 'bg-slate-900 text-white border border-slate-800 shadow-sm'
                          : 'bg-white text-slate-950 border border-slate-200 shadow-sm'
                        : 'text-slate-500 hover:text-opacity-80'
                    }`}
                  >
                    <Sliders className="w-3.5 h-3.5" />
                    <span>Aesthetics</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('inquiries')}
                    className={`flex-1 flex items-center justify-center space-x-2 py-2 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer relative ${
                      activeTab === 'inquiries'
                        ? isDarkMode
                          ? 'bg-slate-900 text-white border border-slate-800 shadow-sm'
                          : 'bg-white text-slate-950 border border-slate-200 shadow-sm'
                        : 'text-slate-500 hover:text-opacity-80'
                    }`}
                  >
                    <Inbox className="w-3.5 h-3.5" />
                    <span>Inboxes</span>
                    {messages.length > 0 && (
                      <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-500 text-white text-[9px] font-bold flex items-center justify-center animate-bounce">
                        {messages.length}
                      </span>
                    )}
                  </button>
                </div>
              </div>

              {/* Scrollable Contents Section */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                <AnimatePresence mode="wait">
                  {activeTab === 'settings' ? (
                    <motion.div
                      key="settings-tab"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-6"
                    >
                      {/* Day & Night Views Settings */}
                      <div className="space-y-2.5">
                        <label className={`text-[11px] font-mono uppercase tracking-widest block font-bold ${
                          isDarkMode ? 'text-slate-400' : 'text-slate-600'
                        }`}>
                          Temporal Mode (Day & Night)
                        </label>
                        <div className={`p-1 rounded-xl flex items-center border ${
                          isDarkMode ? 'bg-[#05080f]/90 border-slate-800' : 'bg-slate-50 border-slate-200'
                        }`}>
                          {/* Day Button */}
                          <button
                            onClick={() => { if (isDarkMode) toggleDarkMode(); }}
                            className={`flex-1 flex items-center justify-center space-x-2 py-2 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                              !isDarkMode
                                ? `${colors.bg} text-white shadow-sm`
                                : `text-slate-500 hover:text-slate-300`
                            }`}
                          >
                            <Sun className="w-4 h-4" />
                            <span>Day View</span>
                          </button>
                          
                          {/* Night Button */}
                          <button
                            onClick={() => { if (!isDarkMode) toggleDarkMode(); }}
                            className={`flex-1 flex items-center justify-center space-x-2 py-2 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                              isDarkMode
                                ? `${colors.bg} text-slate-950 shadow-sm`
                                : `text-slate-500 hover:text-slate-700`
                            }`}
                          >
                            <Moon className="w-4 h-4" />
                            <span>Night View</span>
                          </button>
                        </div>
                      </div>

                      {/* Accent Palette Selection */}
                      <div className="space-y-2.5">
                        <label className={`text-[11px] font-mono uppercase tracking-widest block font-bold ${
                          isDarkMode ? 'text-slate-400' : 'text-slate-600'
                        }`}>
                          Accent Color Themes ({presets.length})
                        </label>
                        <div className="grid grid-cols-2 gap-2.5">
                          {presets.map((p) => {
                            const isSelected = accent === p.id;
                            return (
                              <button
                                key={p.id}
                                onClick={() => setAccent(p.id)}
                                className={`p-3 rounded-xl transition-all text-left flex flex-col justify-between items-start border cursor-pointer active:scale-95 ${
                                  isSelected
                                    ? `${isDarkMode ? 'bg-slate-800/40' : 'bg-slate-100'} ${colors.border}`
                                    : `${isDarkMode ? 'bg-[#121b2e]/20 border-slate-800/50 hover:bg-slate-800/25' : 'bg-slate-50/50 border-slate-150 hover:bg-slate-100'}`
                                }`}
                              >
                                <div className="flex justify-between items-center w-full">
                                  <span className={`w-4 h-4 rounded-full ${p.color} block shadow-inner border border-white/20`} />
                                  {isSelected && <Check className={`w-3.5 h-3.5 ${colors.textClass || colors.text}`} />}
                                </div>
                                <span className={`text-xs font-bold mt-2.5 tracking-tight ${isDarkMode ? 'text-slate-305' : 'text-slate-900'}`}>
                                  {p.name}
                                </span>
                                <span className="text-[10px] text-slate-500 mt-0.5 leading-tight">
                                  {p.desc}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Glassmorphic Settings */}
                      <div className="space-y-2.5">
                        <label className={`text-[11px] font-mono uppercase tracking-widest block font-bold ${
                          isDarkMode ? 'text-slate-400' : 'text-slate-600'
                        }`}>
                          Atmospheric Translucency
                        </label>
                        <div className="space-y-2">
                          {glassLevels.map((g) => {
                            const isSelected = glass === g.id;
                            return (
                              <button
                                key={g.id}
                                onClick={() => setGlass(g.id)}
                                className={`w-full p-3 rounded-xl transition-all flex items-center space-x-3.5 text-left border cursor-pointer ${
                                  isSelected
                                    ? `bg-slate-500/10 ${colors.border}`
                                    : `bg-transparent border-transparent hover:bg-slate-505/5`
                                }`}
                              >
                                <div className={`p-2 rounded-lg bg-slate-500/10 ${colors.text} flex items-center justify-center`}>
                                  <Layers className="w-4 h-4" />
                                </div>
                                <div className="flex-1">
                                  <span className={`text-xs font-bold block ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                    {g.name}
                                  </span>
                                  <span className="text-[10px] text-slate-500 block">
                                    {g.desc}
                                  </span>
                                </div>
                                <div className={`w-[18px] h-[18px] rounded-full border flex items-center justify-center ${isSelected ? colors.border : 'border-slate-500/20'}`}>
                                  {isSelected && <span className={`w-2.5 h-2.5 rounded-full ${colors.bg}`} />}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Description Helper text */}
                      <div className={`p-4 rounded-xl border ${colors.borderLight} bg-slate-500/5 text-left`}>
                        <div className="flex items-start space-x-2">
                          <Info className={`w-4 h-4 ${colors.textClass || colors.text} flex-shrink-0 mt-0.5`} />
                          <p className="text-[11px] leading-relaxed text-slate-500">
                            Selecting dynamic styles triggers active re-rendering across components seamlessly. Day View excels in higher luminosity environments, and Night View preserves device life.
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="inquiries-tab"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4"
                    >
                      <div className="flex items-center space-x-2 pb-2 text-left">
                        <MessageSquare className={`w-4 h-4 ${colors.text}`} />
                        <h5 className={`text-xs font-mono uppercase font-bold tracking-wider ${isDarkMode ? 'text-slate-300' : 'text-slate-800'}`}>
                          Submitted Client Proposals ({messages.length})
                        </h5>
                      </div>

                      {messages.length === 0 ? (
                        <div className="text-center py-12 px-4 space-y-3">
                          <div className="w-12 h-12 rounded-full bg-slate-500/10 flex items-center justify-center mx-auto opacity-60">
                            <Inbox className="w-6 h-6 text-slate-400" />
                          </div>
                          <div className="space-y-1">
                            <span className={`text-xs font-bold block ${isDarkMode ? 'text-slate-300' : 'text-slate-800'}`}>
                              No submissions found
                            </span>
                            <span className="text-[10px] text-slate-550 block max-w-[240px] mx-auto leading-normal">
                              Recruiter proposals submitted in the bottom Contact Section show up here instantly via local state.
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          <p className="text-[10px] text-slate-500 leading-tight block pb-1 border-b border-dashed border-slate-500/10 text-left">
                            *This view demonstrates complete full-stack event persistence within the portfolio framework.
                          </p>
                          {messages.map((msg) => (
                            <div 
                              key={msg.id}
                              className={`border p-4 rounded-xl relative transition-all text-left flex flex-col justify-between ${
                                isDarkMode ? 'bg-slate-950/80 border-slate-900 shadow-md' : 'bg-slate-50/70 border-slate-200'
                              }`}
                            >
                              <div className="mb-2">
                                <div className="flex items-start justify-between">
                                  <div>
                                    <span className={`font-display font-black text-xs block ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                      {msg.name}
                                    </span>
                                    <span className="text-[9px] font-mono text-slate-500 block truncate max-w-[220px]">
                                      {msg.email}
                                    </span>
                                  </div>
                                  <button
                                    onClick={(e) => handleDeleteMessage(msg.id, e)}
                                    className="p-1 rounded-md hover:bg-red-500/10 text-slate-500 hover:text-red-500 transition-colors cursor-pointer"
                                    title="Delete Submission"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                                <div className={`inline-block px-1.5 py-0.5 rounded text-[9px] font-mono font-bold mt-1.5 uppercase ${colors.bgMuted} ${colors.text}`}>
                                  Subject: {msg.subject}
                                </div>
                              </div>
                              <p className={`text-xs leading-relaxed italic p-2 rounded-lg ${
                                isDarkMode ? 'bg-slate-900/60 text-slate-300' : 'bg-white text-slate-750 font-normal shadow-xs border border-slate-100'
                              }`}>
                                "{msg.message}"
                              </p>
                              <div className="flex items-center space-x-1 mt-2.5 text-[9px] font-mono text-slate-500">
                                <Calendar className="w-3 h-3" />
                                <span>Sent at {msg.timestamp}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Drawer Bottom Footer */}
              <div className={`p-5 border-t ${
                isDarkMode ? 'bg-[#04060b] border-slate-800/60' : 'bg-slate-50 border-slate-205'
              } text-center`}>
                <span className="text-[9px] font-mono text-slate-500 block leading-tight">
                  State synced with Client Side Ledger Engine
                </span>
                <span className="text-[8px] font-mono text-slate-600 block mt-0.5">
                  Secure Recruiter Analytics &copy; {new Date().getFullYear()} Lakshit
                </span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
