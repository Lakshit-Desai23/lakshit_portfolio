import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { personalInfo } from '../data';
import { useTheme } from '../context/ThemeContext';
import { Phone, Mail, MapPin, Linkedin, Github, Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('React Native Position');
  const [message, setMessage] = useState('');
  const [messageSent, setMessageSent] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const { isDarkMode, colors } = useTheme();

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      return;
    }

    setIsSending(true);
    setSendError(null);

    try {
      // 1. Submit proposal to our backend API securely via SMTP
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || 'Server rejected proposal delivery.');
      }

      // 2. Capture the submission and save it (local session state for instant Workspace Inboxes display)
      const savedMsgs = localStorage.getItem('lakshit_portfolio_msgs') || '[]';
      try {
        const parsed = JSON.parse(savedMsgs);
        const newMsg = {
          id: Date.now().toString(),
          name,
          email,
          subject,
          message,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        localStorage.setItem('lakshit_portfolio_msgs', JSON.stringify([newMsg, ...parsed]));
      } catch (err) {}

      setMessageSent(true);
    } catch (err: any) {
      console.error("Failed to email proposal:", err);
      setSendError(err.message || "Unable to send. Please check your network connection or try again later.");
    } finally {
      setIsSending(false);
    }
  };

  const handleResetForm = () => {
    setName('');
    setEmail('');
    setMessage('');
    setMessageSent(false);
  };

  const messagePresets = [
    { label: 'Schedule Chat 🕒', text: "Hi Lakshit, I would love to schedule a quick 15-minute call to discuss open roles in our mobile applications team." },
    { label: 'React Native Dev 📱', text: "We have an active requirement for a mobile specialist to optimize our React Native bundles and handle Store uploads." },
    { label: 'Scraping Project ⚙', text: "Hi Lakshit, we have an automated extraction project requiring advanced Python, BeautifulSoup, and Pandas. Let's coordinate." },
    { label: 'General Networking 🤝', text: "Great portfolio! Let's connect on LinkedIn to keep in touch for prospective mobile development roles." }
  ];

  return (
    <section 
      id="contact" 
      className={`py-20 transition-colors duration-500 relative border-t ${
        isDarkMode 
          ? 'bg-[#080c14]/95 border-slate-900/60' 
          : 'bg-[#f1f5f9] border-slate-200/60'
      }`}
    >
      <div className={`absolute bottom-0 right-0 left-0 h-[240px] pointer-events-none transition-all duration-500 bg-gradient-to-t ${
        isDarkMode ? 'from-emerald-950/20 to-transparent' : 'from-slate-200/40 to-transparent'
      }`} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 font-sans">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-mono border transition-colors duration-500 ${colors.bgMuted} ${colors.border} ${colors.text}`}>
            <Mail className="w-3.5 h-3.5" />
            <span>CONNECT DIRECTLY</span>
          </div>
          <h2 className={`font-display font-bold text-3xl sm:text-4xl tracking-tight transition-colors duration-500 ${
            isDarkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Get In Touch
          </h2>
          <p className={`text-sm sm:text-base transition-colors duration-500 ${
            isDarkMode ? 'text-slate-400' : 'text-slate-650'
          }`}>
            Reach out directly via direct contact channels or drop an official inquiry below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Direct Connection Channels */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-8">
            <div className="space-y-6 text-left">
              <div className="space-y-2">
                <h3 className={`font-display font-semibold text-lg transition-colors duration-500 ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>
                  Direct Channels
                </h3>
                <p className={`text-xs sm:text-sm transition-colors duration-500 ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  Always open for permanent full-time mobile development positions, technical alliances, or freelance projects.
                </p>
              </div>

              {/* Direct Details lists */}
              <div className="space-y-3">
                
                {/* Cellphone card */}
                <a 
                  href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                  className={`flex items-center space-x-4 p-4 rounded-xl border transition-all duration-300 group cursor-pointer ${
                    isDarkMode 
                      ? 'bg-slate-900/40 border-slate-800/80 hover:bg-slate-900/80 hover:border-slate-700/60' 
                      : 'bg-white border-slate-200 hover:bg-slate-50 hover:border-slate-300 shadow-sm'
                  }`}
                >
                  <div className={`w-10 h-10 border rounded-lg flex items-center justify-center transition-colors ${colors.bgMuted} ${colors.border} ${colors.text}`}>
                    <Phone className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <span className={`block text-[10px] font-mono uppercase tracking-wider font-bold ${isDarkMode ? 'text-slate-500' : 'text-slate-450'}`}>
                      Direct Cellular Line
                    </span>
                    <span className={`font-display text-sm font-semibold transition-colors ${
                      isDarkMode ? 'text-slate-200 group-hover:text-emerald-400' : 'text-slate-800 group-hover:text-emerald-600'
                    }`}>
                      {personalInfo.phone}
                    </span>
                  </div>
                </a>

                {/* Email card */}
                <a 
                  href={`mailto:${personalInfo.email}`}
                  className={`flex items-center space-x-4 p-4 rounded-xl border transition-all duration-300 group cursor-pointer ${
                    isDarkMode 
                      ? 'bg-slate-900/40 border-slate-800/80 hover:bg-slate-900/80 hover:border-slate-700/60' 
                      : 'bg-white border-slate-200 hover:bg-slate-50 hover:border-slate-300 shadow-sm'
                  }`}
                >
                  <div className={`w-10 h-10 border rounded-lg flex items-center justify-center transition-colors ${colors.bgMuted} ${colors.border} ${colors.text}`}>
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className={`block text-[10px] font-mono uppercase tracking-wider font-bold ${isDarkMode ? 'text-slate-500' : 'text-slate-450'}`}>
                      Professional Inbox
                    </span>
                    <span className={`font-display text-sm font-semibold transition-colors truncate max-w-[190px] block ${
                      isDarkMode ? 'text-slate-200 group-hover:text-emerald-400' : 'text-slate-800 group-hover:text-emerald-600'
                    }`}>
                      {personalInfo.email}
                    </span>
                  </div>
                </a>

                {/* Location card */}
                <div className={`flex items-center space-x-4 p-4 rounded-xl border transition-all duration-300 ${
                  isDarkMode 
                    ? 'bg-slate-900/40 border-slate-800/80' 
                    : 'bg-white border-slate-200 shadow-sm'
                }`}>
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center border ${
                    isDarkMode ? 'bg-slate-950 border-slate-800/60 text-slate-400' : 'bg-slate-100 border-slate-200 text-slate-500'
                  }`}>
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className={`block text-[10px] font-mono uppercase tracking-wider font-bold ${isDarkMode ? 'text-slate-500' : 'text-slate-450'}`}>
                      Geographic Base
                    </span>
                    <span className={`font-display text-sm font-semibold ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                      {personalInfo.location}
                    </span>
                  </div>
                </div>

              </div>
            </div>

            {/* Social credentials Links */}
            <div className={`pt-6 border-t space-y-4 text-left ${isDarkMode ? 'border-slate-900' : 'border-slate-200'}`}>
              <span className={`block text-[10px] font-mono uppercase tracking-wider font-bold ${isDarkMode ? 'text-slate-500' : 'text-slate-450'}`}>
                Professional Networks
              </span>
              <div className="flex flex-wrap gap-3">
                <a 
                  href={personalInfo.linkedin} 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center space-x-2 px-4 py-2.5 rounded-lg bg-[#0077b5]/10 hover:bg-[#0077b5]/20 border border-[#0077b5]/20 text-[#0077b5] text-xs font-semibold font-display transition-colors cursor-pointer"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn Connections</span>
                </a>

                <a 
                  href={personalInfo.github} 
                  target="_blank" 
                  rel="noreferrer"
                  className={`flex items-center space-x-2 px-4 py-2.5 rounded-lg border text-xs font-semibold font-display transition-colors cursor-pointer ${
                    isDarkMode 
                      ? 'bg-slate-950 hover:bg-slate-900 border-slate-850 text-slate-205' 
                      : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub Repository</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Custom Message Constructor with Preset Inputs */}
          <div className="lg:col-span-8">
            <div className={`rounded-3xl p-6 sm:p-8 relative overflow-hidden h-full flex flex-col justify-center border transition-all duration-500 ${
              isDarkMode 
                ? 'bg-[#090d16]/95 border-slate-800/80 shadow-2xl' 
                : 'bg-white border-slate-200/80 shadow-lg'
            }`}>
              
              <AnimatePresence mode="wait">
                {!messageSent ? (
                  <motion.div
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6 text-left"
                  >
                    <div>
                      <h3 className={`font-display font-medium text-lg ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>
                        Deliver a Direct Proposal
                      </h3>
                      <p className={`text-xs sm:text-sm mt-1 ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                        Use a context preset below to cleanly draft standard coordinates, or write a bespoke proposal of your choice.
                      </p>
                    </div>

                    {/* Presets Grid */}
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block font-bold">
                        Draft From Preset Templates:
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {messagePresets.map((preset, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => {
                              setMessage(preset.text);
                              if (preset.label.includes('React')) setSubject('React Native Position');
                              if (preset.label.includes('Scraping')) setSubject('Automation & Scraping Role');
                              if (preset.label.includes('Chat')) setSubject('Introductory Google Meet');
                            }}
                            className={`text-left border p-2.5 rounded-xl text-xs transition-all cursor-pointer flex items-center space-x-2 focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
                              isDarkMode 
                                ? 'bg-slate-950 hover:bg-slate-900 border-slate-850 text-slate-300 hover:text-slate-100' 
                                : 'bg-slate-100/60 hover:bg-slate-100 border-slate-200 text-slate-605 hover:text-slate-900'
                            }`}
                          >
                            <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${colors.bg}`} />
                            <span className="font-semibold">{preset.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Real Input Form */}
                    <form onSubmit={handleSendMessage} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 col-sans">
                        <div className="space-y-1.5">
                          <label className={`text-[10px] font-mono block uppercase ${isDarkMode ? 'text-slate-400' : 'text-slate-505'}`}>
                            Your Name (or Enterprise)
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Lakshit Desai"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className={`w-full rounded-xl py-2.5 px-3.5 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 font-mono border ${
                              isDarkMode 
                                ? 'bg-[#04070e] border-slate-850 text-white placeholder-slate-700' 
                                : 'bg-white border-slate-200 text-slate-800 placeholder-slate-400'
                            }`}
                          />
                        </div>

                        <div className="space-y-1.5 font-mono">
                          <label className={`text-[10px] font-mono block uppercase ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                            Inquiry Email
                          </label>
                          <input
                            type="email"
                            required
                            placeholder="recruiter@enterprise.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className={`w-full rounded-xl py-2.5 px-3.5 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 font-mono border ${
                              isDarkMode 
                                ? 'bg-[#04070e] border-slate-850 text-white placeholder-slate-700' 
                                : 'bg-white border-slate-200 text-slate-800 placeholder-slate-400'
                            }`}
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className={`text-[10px] font-mono block uppercase ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                          Position Specifics
                        </label>
                        <select
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          className={`w-full rounded-xl py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 font-mono border ${
                            isDarkMode 
                              ? 'bg-[#04070e] border-slate-850 text-white' 
                              : 'bg-white border-slate-200 text-slate-800'
                          }`}
                        >
                          <option>React Native Position</option>
                          <option>Flutter Mobile Developer</option>
                          <option>Automation & Scraping Role</option>
                          <option>Introductory Google Meet</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className={`text-[10px] font-mono block uppercase ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                          Message Body
                        </label>
                        <textarea
                          rows={4}
                          required
                          placeholder="Your message specifications..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          className={`w-full rounded-xl py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 font-sans leading-relaxed border ${
                            isDarkMode 
                              ? 'bg-[#04070e] border-slate-850 text-white placeholder-slate-700' 
                              : 'bg-white border-slate-200 text-slate-800 placeholder-slate-400'
                          }`}
                        />
                      </div>

                      {sendError && (
                        <div className="p-3 text-xs bg-rose-500/10 border border-rose-500/20 text-rose-500 rounded-xl font-mono text-left">
                          ❌ {sendError}
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={isSending}
                        className={`w-full text-white font-display font-semibold text-xs tracking-wider uppercase py-3 rounded-xl transition-all shadow-md flex items-center justify-center space-x-2 ${
                          isSending ? 'bg-slate-500 cursor-not-allowed opacity-60' : `${colors.bg} cursor-pointer`
                        }`}
                      >
                        {isSending ? (
                          <>
                            <span className="animate-spin rounded-full h-3 w-3 border-2 border-white border-t-transparent inline-block mr-1"></span>
                            <span>Sending Proposal...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-3.5 h-3.5" />
                            <span>Deliver Proposal</span>
                          </>
                        )}
                      </button>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="sent-response"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6 text-center py-8"
                  >
                    <div className={`w-12 h-12 rounded-full mx-auto flex items-center justify-center border ${colors.bgMuted} ${colors.border} ${colors.text}`}>
                      <CheckCircle2 className="w-6 h-6" />
                    </div>

                    <div className="space-y-2">
                      <h3 className={`font-display font-semibold text-xl ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>
                        Proposal Delivered Cleanly
                      </h3>
                      <p className={`text-xs max-w-sm mx-auto leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-650'}`}>
                        Thank you for reaching out. Lakshit Desai has been notified of your credentials and will respond directly to <strong>{email}</strong> shortly.
                      </p>
                    </div>

                    <button
                      onClick={handleResetForm}
                      className={`font-mono text-xs px-4 py-2 rounded-lg transition-colors border cursor-pointer ${
                        isDarkMode 
                          ? 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200' 
                          : 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700'
                      }`}
                    >
                      Write Another Note
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
