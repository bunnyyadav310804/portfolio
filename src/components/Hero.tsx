import React, { useState, useEffect } from 'react';
import { Mail, Phone, Linkedin, MapPin, ChevronRight, Download, Award, ShieldAlert, Sparkles, Terminal } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PERSONAL_INFO } from '../data';

interface HeroProps {
  onOpenResume?: () => void;
}

export default function Hero({ onOpenResume }: HeroProps) {
  const [activeTab, setActiveTab] = useState<'bio' | 'terminal' | 'patent'>('bio');
  const [terminalLine, setTerminalLine] = useState(0);
  
  // 3D tilt tracking for premium Resume Action
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5; // -0.5 to 0.5
    setCoords({ x, y });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setCoords({ x: 0, y: 0 });
  };
  
  const terminalLines = [
    'Initializing portfolio workspace...',
    'Loading developer identity: Kolakani Bunny',
    'Specialization loaded: Data Science & Full-Stack Engineering',
    'Spring Boot MVC environment configured.',
    'Supabase security policy rules standard verified.',
    'System status code: 200 OK.',
    'Ready for contact queries...',
  ];

  useEffect(() => {
    if (activeTab === 'terminal') {
      setTerminalLine(0);
      const interval = setInterval(() => {
        setTerminalLine((prev) => {
          if (prev < terminalLines.length - 1) {
            return prev + 1;
          } else {
            clearInterval(interval);
            return prev;
          }
        });
      }, 700);
      return () => clearInterval(interval);
    }
  }, [activeTab]);

  return (
    <section id="home" className="relative pt-24 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-slate-950">
      {/* Decorative background grid/spotlight effects */}
      <div className="absolute inset-x-0 top-0 -z-10 h-[500px] bg-gradient-to-b from-indigo-950/20 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-20 right-10 -z-10 w-72 h-72 bg-indigo-900/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-5 -z-10 w-96 h-96 bg-purple-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text/Intro Panel */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              id="hero-badge"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 px-3 py-1 bg-indigo-950/60 border border-indigo-500/25 rounded-full text-indigo-300 text-xs sm:text-sm font-semibold"
            >
              <Sparkles size={14} className="animate-pulse text-indigo-400" />
              <span>Full-Stack Developer &amp; Data Scientist</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-3"
            >
              <h1 id="hero-title" className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
                Hi, I'm <span className="text-indigo-400 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">{PERSONAL_INFO.name}</span>
              </h1>
              <p id="hero-subtitle" className="text-lg sm:text-xl font-medium text-slate-300">
                {PERSONAL_INFO.specialization} &bull; <span className="text-indigo-400 font-semibold">Anurag University</span>
              </p>
            </motion.div>

            <motion.p
              id="hero-summary"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-slate-400 leading-relaxed max-w-xl text-base sm:text-lg"
            >
              {PERSONAL_INFO.summary}
            </motion.p>

            {/* Quick Contact Chips */}
            <motion.div
              id="hero-contact-chips"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 items-center"
            >
              <div className="flex items-center text-slate-300 text-sm bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800">
                <MapPin size={14} className="text-slate-500 mr-1.5" />
                {PERSONAL_INFO.location}
              </div>
              <a
                id="hero-email-chip"
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center text-slate-300 hover:text-indigo-400 hover:border-indigo-500/30 text-sm bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800 transition-colors"
              >
                <Mail size={14} className="text-slate-500 mr-2 group-hover:text-indigo-400" />
                {PERSONAL_INFO.email}
              </a>
              <a
                id="hero-phone-chip"
                href={`tel:${PERSONAL_INFO.phone}`}
                className="flex items-center text-slate-300 hover:text-indigo-400 hover:border-indigo-500/30 text-sm bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800 transition-colors"
              >
                <Phone size={14} className="text-slate-500 mr-2" />
                {PERSONAL_INFO.phone}
              </a>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              id="hero-cta-buttons"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row flex-wrap gap-4 pt-4"
            >
              {/* 3D Interactive Download Resume Button */}
              <div className="relative shrink-0" style={{ perspective: '1000px' }}>
                <button
                  id="hero-3d-resume-btn"
                  onClick={onOpenResume}
                  onMouseMove={handleMouseMove}
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={handleMouseLeave}
                  style={{
                    transform: `rotateX(${isHovered ? coords.y * -25 : 0}deg) rotateY(${isHovered ? coords.x * 25 : 0}deg) scale(${isHovered ? 1.05 : 1})`,
                    transformStyle: 'preserve-3d',
                    transition: isHovered ? 'transform 0.05s linear, box-shadow 0.15s ease-out' : 'all 0.5s cubic-bezier(0.25, 1, 0.5, 1)',
                    boxShadow: isHovered 
                      ? `${coords.x * -12}px ${coords.y * -12}px 25px rgba(99, 102, 241, 0.35), 0 12px 24px rgba(0, 0, 0, 0.5)`
                      : '0 4px 12px rgba(99, 102, 241, 0.15), 0 2px 4px rgba(0, 0, 0, 0.2)'
                  }}
                  className="relative inline-flex items-center justify-center px-6 py-3 text-base font-bold text-white overflow-hidden rounded-xl group select-none border border-indigo-500/30 w-full sm:w-auto cursor-pointer"
                >
                  {/* Dynamic specular glare based on mouse cursor position */}
                  <div 
                    className="absolute inset-0 transition-opacity duration-300"
                    style={{
                      background: isHovered
                        ? `radial-gradient(circle at ${(coords.x + 0.5) * 100}% ${(coords.y + 0.5) * 100}%, rgba(255, 255, 255, 0.22) 0%, transparent 65%), linear-gradient(135deg, #6366f1 0%, #312e81 100%)`
                        : 'linear-gradient(135deg, #4f46e5 0%, #1e1b4b 100%)'
                    }}
                  />
                  
                  {/* Mechanical rim outline simulation */}
                  <div className="absolute inset-px rounded-[10px] border border-white/10 group-hover:border-white/20 transition-all pointer-events-none" />

                  {/* 3D Parallax offset text element */}
                  <div 
                    className="relative flex items-center justify-center gap-2 transform-gpu"
                    style={{ 
                      transform: isHovered ? 'translateZ(30px)' : 'translateZ(0px)',
                      transition: 'transform 0.3s cubic-bezier(0.25, 1, 0.5, 1)'
                    }}
                  >
                    <Download size={18} className="animate-bounce mr-1 text-indigo-200" />
                    <span>View &amp; Download Resume</span>
                  </div>
                </button>
              </div>

              <a
                id="hero-projects-btn"
                href="#projects"
                className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-white bg-indigo-950/40 hover:bg-indigo-900/60 border border-indigo-500/20 rounded-xl transition-all shadow-sm group"
              >
                Explore My Work
                <ChevronRight size={18} className="ml-1.5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                id="hero-contact-btn"
                href="#contact"
                className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-850 border border-slate-800 rounded-xl transition-all shadow-sm"
              >
                Contact Me
              </a>
            </motion.div>
          </div>

          {/* Interactive Showcase Panel */}
          <div className="lg:col-span-5 w-full">
            <motion.div
              id="hero-interactive-dashboard"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden"
            >
              {/* Header Tab Layout */}
              <div className="flex border-b border-slate-800 bg-slate-950/60 px-4 pt-3 gap-2">
                <button
                  id="tab-bio"
                  onClick={() => setActiveTab('bio')}
                  className={`px-4 py-2 text-xs font-bold font-mono tracking-wider rounded-t-lg transition-all ${
                    activeTab === 'bio'
                      ? 'bg-slate-900 text-indigo-400 border-t-2 border-indigo-500'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  INFOCARD
                </button>
                <button
                  id="tab-terminal"
                  onClick={() => setActiveTab('terminal')}
                  className={`px-4 py-2 text-xs font-bold font-mono tracking-wider rounded-t-lg transition-all ${
                    activeTab === 'terminal'
                      ? 'bg-slate-900 text-indigo-400 border-t-2 border-indigo-500'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  SYS_TERMINAL
                </button>
                <button
                  id="tab-patent"
                  onClick={() => setActiveTab('patent')}
                  className={`px-4 py-2 text-xs font-bold font-mono tracking-wider rounded-t-lg transition-all ${
                    activeTab === 'patent'
                      ? 'bg-slate-900 text-indigo-400 border-t-2 border-indigo-500'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  PATENT_OFFICIAL
                </button>
              </div>

              {/* Dynamic Content Display */}
              <div className="p-6 min-h-[320px] flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  {activeTab === 'bio' && (
                    <motion.div
                      id="hero-card-bio"
                      key="bio"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-4"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="h-12 w-12 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xl font-bold font-mono shadow-md">
                          KB
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-100 leading-tight">Kolakani Bunny</h3>
                          <p className="text-xs text-indigo-400 font-mono">B.Tech CSE (Data Science)</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-xs pt-2">
                        <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800/80">
                          <span className="text-slate-500 block mb-0.5 font-medium">B.Tech CGPA</span>
                          <span className="font-bold text-base text-slate-100">8.91 / 10</span>
                        </div>
                        <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800/80">
                          <span className="text-slate-500 block mb-0.5 font-medium">Class X GPA</span>
                          <span className="font-bold text-base text-slate-100">10 / 10</span>
                        </div>
                        <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800/80">
                          <span className="text-slate-500 block mb-0.5 font-medium">Class XII Score</span>
                          <span className="font-bold text-base text-slate-100">94.3 %</span>
                        </div>
                        <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800/80">
                          <span className="text-slate-500 block mb-0.5 font-medium">Certifications</span>
                          <span className="font-bold text-base text-slate-100">13 Credentials</span>
                        </div>
                      </div>

                      <div className="pt-2 flex justify-between items-center text-xs text-slate-500 font-mono border-t border-slate-800">
                        <span>Anurag University &bull; Hyderabad</span>
                        <span>Full-Time ready</span>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'terminal' && (
                    <motion.div
                      id="hero-card-terminal"
                      key="terminal"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="bg-slate-950 rounded-xl p-4 font-mono text-xs text-slate-300 flex-1 flex flex-col justify-between select-none"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center space-x-1.5 border-b border-slate-900 pb-2 mb-2 text-slate-600 text-[10px]">
                          <Terminal size={12} className="text-indigo-400" />
                          <span>interactive_terminal_session.sh</span>
                        </div>
                        {terminalLines.slice(0, terminalLine + 1).map((line, idx) => (
                          <div key={idx} className="flex">
                            <span className="text-sky-400 mr-2">$</span>
                            <p className="text-indigo-200 font-mono">{line}</p>
                          </div>
                        ))}
                      </div>
                      {terminalLine < terminalLines.length - 1 ? (
                        <div className="flex items-center mt-2 text-indigo-400 text-[11px] animate-pulse font-mono">
                          <span>Executing instructions...</span>
                        </div>
                      ) : (
                        <div className="flex items-center mt-2 text-emerald-400 text-[11px] font-bold font-mono">
                          <span>✓ Execution complete. Port 3000 online.</span>
                        </div>
                      )}
                    </motion.div>
                  )}

                  {activeTab === 'patent' && (
                    <motion.div
                      id="hero-card-patent"
                      key="patent"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-4"
                    >
                      <div className="flex items-start space-x-3">
                        <div className="h-10 w-10 rounded-lg bg-emerald-950/40 border border-emerald-900/50 flex items-center justify-center text-emerald-500 shadow-sm shrink-0">
                          <Award size={20} />
                        </div>
                        <div className="space-y-0.5">
                          <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-400 bg-emerald-950/60 border border-emerald-900/40 px-2 py-0.5 rounded-full">
                            OFFICIALLY REGISTERED PATENT
                          </span>
                          <h4 className="font-bold text-slate-100 text-sm mt-1">AU BUS DIGI PAY</h4>
                          <p className="text-xs text-slate-400">Digital Transport &amp; Fare Management System</p>
                        </div>
                      </div>

                      <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                        <div className="flex justify-between text-xs font-mono">
                          <span className="text-slate-500">Application Number:</span>
                          <span className="font-bold text-slate-300 shadow-sm">202541070213</span>
                        </div>
                        <div className="flex justify-between text-xs font-mono">
                          <span className="text-slate-500">Class Type:</span>
                          <span className="font-bold text-slate-300">Digital Automation System</span>
                        </div>
                        <div className="flex justify-between text-xs font-mono">
                          <span className="text-slate-500">Filing Status:</span>
                          <span className="font-semibold text-emerald-400 bg-emerald-950/50 px-1.5 py-0.5 rounded border border-emerald-900/40 flex items-center gap-1">
                            Patent Completed &amp; Registered
                          </span>
                        </div>
                      </div>

                      <p className="text-[11px] text-slate-400 leading-relaxed italic">
                        "Novel utility design covering distributed payment tokens, route tracking buffers, and automated driver dispatch parameters for college environments."
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Quick actions inside card */}
                <div className="mt-4 pt-4 border-t border-slate-800 flex justify-between items-center text-xs">
                  <span className="text-slate-500">Interested in custom projects?</span>
                  <a
                    id="hero-dashboard-chat-link"
                    href="#contact"
                    className="text-indigo-400 hover:text-indigo-300 font-bold flex items-center"
                  >
                    Send inquiry
                    <ChevronRight size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
