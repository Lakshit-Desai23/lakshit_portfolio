import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useTheme } from '../context/ThemeContext';
import { personalInfo, skillsData, experiencesData } from '../data';
import { 
  X, 
  Printer, 
  Download, 
  FileText, 
  Layers, 
  Smartphone, 
  Cpu, 
  Sparkles,
  Award,
  CheckCircle,
  Building,
  Calendar,
  MapPin,
  Mail,
  Phone,
  Bookmark,
  AlertCircle
} from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type ResumeRole = 'mobile' | 'scraping' | 'fullstack';

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [role, setRole] = useState<ResumeRole>('mobile');
  const { isDarkMode, colors } = useTheme();

  if (!isOpen) return null;

  // Custom tailored objectives and titles
  const roleObjectives: Record<ResumeRole, { title: string; objective: string }> = {
    mobile: {
      title: 'Mobile Application Specialist',
      objective: 'Performance-driven Mobile Application Developer with 3+ years of professional expertise engineering and launching reactive cross-platform iOS & Android mobile apps. Specialized in React Native, Flutter, and native integration layers. Expert in bundle size optimizations, push alert telemetry using Firebase Cloud Messaging (FCM), Axios secure caching, and seamless end-to-end publishing on the Google Play Store and Apple App Store.'
    },
    scraping: {
      title: 'Data Automation & Scraping Specialist',
      objective: 'Data-driven Software Developer with extensive experience designing resilient python crawlers, automated web harvest loops, and robust ETL pipelines. Masterful at bypassing page-rate limiters using Scrapy and Selenium, extracting nested AJAX directories using BeautifulSoup, and scrubbing millions of dirty raw records into pristine, structured CSV/SQL matrices using Pandas and NumPy.'
    },
    fullstack: {
      title: 'Full-Stack Software Developer',
      objective: 'Versatile and client-centric Software Developer combining robust React Native mobile expertise with advanced automated python scraping pipelines and database structures. Proven history mapping secure external ledger REST APIs with state stores, building lightweight Android Java/Kotlin utilities, and structuring robust e-commerce applications with Django ORM systems.'
    }
  };

  const handlePrint = () => {
    window.print();
  };

  // Filter skills based on current resume template to make it highly relevant
  const getTailoredSkills = () => {
    if (role === 'mobile') {
      return skillsData.filter(s => s.category === 'mobile' || s.category === 'language' || s.category === 'backend-db').slice(0, 10);
    } else if (role === 'scraping') {
      return skillsData.filter(s => s.category === 'scraping-data' || s.category === 'language' || s.category === 'tools-dev').slice(0, 10);
    } else {
      return skillsData.slice(0, 12);
    }
  };

  // Filter experiences description text emphasis based on role
  const getTailoredExperiences = () => {
    if (role === 'mobile') {
      // Focus on tech and mobile
      return experiencesData;
    } else if (role === 'scraping') {
      // Move twocompo and scraping-focused roles or bullet highlights up
      return [...experiencesData].sort((a, b) => {
        if (a.role.toLowerCase().includes('scrap') || a.role.toLowerCase().includes('engineer')) return -1;
        return 1;
      });
    } else {
      return experiencesData;
    }
  };

  const currentObjective = roleObjectives[role];
  const tailoredSkills = getTailoredSkills();
  const tailoredExps = getTailoredExperiences();

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Dark backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#02050c]/80 backdrop-blur-sm cursor-pointer"
        />

        {/* Modal Window Sheet */}
        <motion.div
          initial={{ scale: 0.95, y: 15, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.95, y: 15, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 220 }}
          className={`relative w-full max-w-4xl h-[90vh] rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row transition-colors duration-300 ${
            isDarkMode ? 'bg-[#0b101c]/95 border border-slate-800' : 'bg-[#f4f7fa] border border-slate-200'
          }`}
        >
          {/* Print specific CSS styles to format card perfectly on white background */}
          <style dangerouslySetInnerHTML={{ __html: `
            @media print {
              /* hide all other page elements */
              body * {
                visibility: hidden !important;
              }
              #portfolio-app, #main-nav, #hero, #skills, #experience, #projects, #contact, #theme-sidebar-panel, #theme-launcher-btn, #theme-backdrop {
                display: none !important;
                height: 0 !important;
                margin: 0 !important;
                padding: 0 !important;
                visibility: hidden !important;
              }
              /* force display on print container */
              #printable-resume-card, #printable-resume-card * {
                visibility: visible !important;
                display: block !important;
              }
              #printable-resume-card {
                position: absolute !important;
                left: 0 !important;
                top: 0 !important;
                width: 100% !important;
                background: white !important;
                color: black !important;
                padding: 30px !important;
                margin: 0 !important;
                border: none !important;
                box-shadow: none !important;
                font-family: Arial, sans-serif !important;
              }
              #printable-resume-card .badge-skill {
                border: 1px solid #ddd !important;
                color: black !important;
                background: #fcfcfc !important;
              }
              #printable-resume-card .text-accent {
                color: #0d9488 !important; /* emerald green print default */
              }
              #printable-resume-card .print-border-b {
                border-bottom: 2px solid #aaa !important;
              }
              #printable-resume-card h1, #printable-resume-card h2, #printable-resume-card h3 {
                color: black !important;
              }
            }
          `}} />

          {/* Left Column: Interactive Tailoring Controls */}
          <div className={`md:w-80 p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r ${
            isDarkMode ? 'bg-slate-950/40 border-slate-800/80' : 'bg-white border-slate-200'
          }`}>
            <div className="space-y-6 text-left">
              <div className="flex items-center space-x-2">
                <Bookmark className={`w-5 h-5 ${colors.text}`} />
                <h3 className={`font-display font-black text-sm uppercase tracking-wider ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Résumé Builder
                </h3>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-mono text-slate-500 uppercase font-black block">Tailor objective & skills</span>
                <p className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  Choose a direct template matching your job role parameters to on-the-fly customize Lakshit's resume preview.
                </p>
              </div>

              {/* Template Buttons */}
              <div className="space-y-2">
                <button
                  onClick={() => setRole('mobile')}
                  className={`w-full p-3 rounded-xl border flex items-center space-x-3 text-left cursor-pointer transition-all ${
                    role === 'mobile'
                      ? `${colors.bgMuted} ${colors.border} ${colors.text} font-bold`
                      : `${isDarkMode ? 'bg-transparent border-slate-850 text-slate-400 hover:bg-slate-900/30' : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'}`
                  }`}
                >
                  <Smartphone className="w-4 h-4 flex-shrink-0" />
                  <div className="flex-1">
                    <span className="text-xs block font-bold leading-tight">Mobile Engineer CV</span>
                  </div>
                </button>

                <button
                  onClick={() => setRole('scraping')}
                  className={`w-full p-3 rounded-xl border flex items-center space-x-3 text-left cursor-pointer transition-all ${
                    role === 'scraping'
                      ? `${colors.bgMuted} ${colors.border} ${colors.text} font-bold`
                      : `${isDarkMode ? 'bg-transparent border-slate-850 text-slate-400 hover:bg-slate-900/30' : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'}`
                  }`}
                >
                  <Cpu className="w-4 h-4 flex-shrink-0" />
                  <div className="flex-1">
                    <span className="text-xs block font-bold leading-tight">Data Harvester CV</span>
                  </div>
                </button>

                <button
                  onClick={() => setRole('fullstack')}
                  className={`w-full p-3 rounded-xl border flex items-center space-x-3 text-left cursor-pointer transition-all ${
                    role === 'fullstack'
                      ? `${colors.bgMuted} ${colors.border} ${colors.text} font-bold`
                      : `${isDarkMode ? 'bg-transparent border-slate-850 text-slate-400 hover:bg-slate-900/30' : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'}`
                  }`}
                >
                  <Layers className="w-4 h-4 flex-shrink-0" />
                  <div className="flex-1">
                    <span className="text-xs block font-bold leading-tight">Full-Stack Dev CV</span>
                  </div>
                </button>
              </div>

              {/* print instruction note */}
              <div className={`p-4 rounded-xl border ${colors.borderLight} bg-slate-550/5 text-left`}>
                <div className="flex items-start space-x-2">
                  <AlertCircle className={`w-4 h-4 ${colors.text} flex-shrink-0 mt-0.5`} />
                  <p className="text-[11px] text-slate-500 leading-normal">
                    Click the Print button to open native system prints. It automatically filters, resets color, and formats for standard 1-page paper printer outputs!
                  </p>
                </div>
              </div>
            </div>

            {/* Print action button */}
            <div className="pt-6 border-t border-slate-500/10 space-y-2">
              <button
                onClick={handlePrint}
                className={`w-full py-3 px-4 rounded-xl text-white font-semibold font-display text-xs cursor-pointer flex items-center justify-center space-x-2 shadow-lg ${colors.bg}`}
              >
                <Printer className="w-4 h-4" />
                <span>Print or Save PDF</span>
              </button>
              
              <button
                onClick={onClose}
                className={`w-full py-2.5 px-4 rounded-xl border text-xs font-semibold cursor-pointer hover:bg-slate-500/10 transition-colors ${
                  isDarkMode ? 'border-slate-800 text-slate-400 hover:text-white' : 'border-slate-350 text-slate-600 hover:text-slate-900'
                }`}
              >
                Return to Portfolio
              </button>
            </div>
          </div>

          {/* Right Column: High Fidelity Document Resume Preview */}
          <div className={`flex-1 flex flex-col justify-between overflow-y-auto ${
            isDarkMode ? 'bg-[#080d19]' : 'bg-[#fafbfd]'
          }`}>
            {/* Real Scrollable Paper Canvas */}
            <div className="p-8 flex-1">
              <div 
                id="printable-resume-card"
                className={`w-full max-w-2xl mx-auto p-8 border rounded-2xl bg-white text-slate-900 transition-shadow ${
                  isDarkMode ? 'shadow-inner' : 'shadow-lg'
                }`}
                style={{ fontFamily: '"Inter", sans-serif' }}
              >
                {/* Document Header Section */}
                <div className="border-b-2 border-slate-800 pb-5 mb-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-left select-text print-border-b">
                  <div>
                    <h1 className="text-3xl font-black tracking-tight text-slate-900 uppercase">
                      {personalInfo.name}
                    </h1>
                    <span className={`text-sm font-semibold font-mono tracking-wider text-accent uppercase block mt-1 ${colors.textPrimary}`}>
                      {currentObjective.title}
                    </span>
                  </div>
                  
                  {/* Contact details */}
                  <div className="space-y-1 font-mono text-xs text-slate-650">
                    <div className="flex items-center space-x-1 sm:justify-end">
                      <Mail className="w-3.5 h-3.5 text-accent text-slate-400" />
                      <span>{personalInfo.email}</span>
                    </div>
                    <div className="flex items-center space-x-1 sm:justify-end">
                      <Phone className="w-3.5 h-3.5 text-accent text-slate-400" />
                      <span>{personalInfo.phone}</span>
                    </div>
                    <div className="flex items-center space-x-1 sm:justify-end">
                      <MapPin className="w-3.5 h-3.5 text-accent text-slate-400" />
                      <span>{personalInfo.location.split(',')[0] + ', Gujarat'}</span>
                    </div>
                  </div>
                </div>

                {/* Objective Statement BLOCK */}
                <div className="mb-5 text-left select-text">
                  <h2 className="text-xs font-mono font-black uppercase tracking-widest text-[#000000] mb-2">
                    Professional Objective
                  </h2>
                  <p className="text-xs sm:text-xs leading-relaxed text-slate-700">
                    {currentObjective.objective}
                  </p>
                </div>

                {/* Professional History timeline */}
                <div className="mb-5 text-left select-text">
                  <h2 className="text-xs font-mono font-black uppercase tracking-widest text-[#000000] mb-3 pb-1 border-b border-slate-150">
                    Employment Record
                  </h2>
                  <div className="space-y-4">
                    {tailoredExps.slice(0, 3).map((exp) => (
                      <div key={exp.id} className="space-y-1">
                        <div className="flex justify-between items-start font-sans text-xs">
                          <div>
                            <strong className="text-slate-900 font-extrabold">{exp.role}</strong>
                            <span className="text-slate-500 font-bold"> @ {exp.company}</span>
                          </div>
                          <span className="font-mono text-[11px] text-slate-500 whitespace-nowrap">{exp.period}</span>
                        </div>
                        <ul className="list-disc list-inside space-y-1 font-sans text-slate-650 text-[11px]">
                          {exp.description.slice(0, 3).map((bullet, bIdx) => (
                            <li key={bIdx} className="text-left pl-1">
                              <span className="relative left-[-4px] text-slate-600">{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Skills Matrices section */}
                <div className="mb-5 text-left select-text">
                  <h2 className="text-xs font-mono font-black uppercase tracking-widest text-[#000000] mb-3 pb-1 border-b border-slate-150">
                    Tailored Core Stack
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {tailoredSkills.map((skill) => (
                      <span 
                        key={skill.name}
                        className="badge-skill px-2.5 py-1 rounded bg-slate-100 text-slate-800 text-[10px] font-mono font-bold uppercase tracking-wide border border-slate-200"
                      >
                        {skill.name} ({skill.level}%)
                      </span>
                    ))}
                  </div>
                </div>

                {/* Education Section */}
                <div className="text-left select-text">
                  <h2 className="text-xs font-mono font-black uppercase tracking-widest text-[#000000] mb-2.5 pb-1 border-b border-slate-150">
                    Academic Background
                  </h2>
                  <div className="flex justify-between items-center text-xs font-sans">
                    <div>
                      <strong className="text-slate-900 font-black">{personalInfo.education.degree}</strong>
                      <span className="text-slate-500"> — {personalInfo.education.college}</span>
                    </div>
                    <span className="font-mono text-slate-500 whitespace-nowrap">{personalInfo.education.period}</span>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-slate-550 block mt-0.5">
                    Graduated with First Class / Distinction Level Credentials
                  </span>
                </div>

              </div>
            </div>
            
            {/* Top Bar for close/exit in preview shell */}
            <div className={`p-4 border-t flex items-center justify-between z-10 px-6 ${
              isDarkMode ? 'bg-[#060911]/90 border-slate-800/80' : 'bg-slate-50 border-slate-200'
            }`}>
              <div className="flex items-center space-x-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-mono text-slate-500">Verified Recruiter PDF Simulator Ready</span>
              </div>
              <button 
                onClick={onClose}
                className={`text-xs font-mono font-bold px-3 py-1.5 rounded-lg border cursor-pointer hover:bg-slate-500/10 transition-colors ${
                  isDarkMode ? 'border-slate-800 text-slate-400 hover:text-white' : 'border-slate-250 text-slate-650 hover:text-slate-900'
                }`}
              >
                Close Preview
              </button>
            </div>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
