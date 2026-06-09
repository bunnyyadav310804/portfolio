import React, { useState, useEffect } from 'react';
import { Menu, X, FileText, Terminal, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  activeSection: string;
  onOpenResume?: () => void;
}

export default function Navbar({ activeSection, onOpenResume }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Education', href: '#education' },
    { label: 'Patent & Certs', href: '#patent' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-slate-950/80 backdrop-blur-md shadow-lg border-b border-slate-800/60 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo / Brand */}
          <a
            id="nav-logo"
            href="#home"
            className="flex items-center space-x-2 text-indigo-400 font-mono font-bold text-lg"
          >
            <div className="h-9 w-9 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
              <Terminal size={18} />
            </div>
            <span className="tracking-tight text-white font-sans font-extrabold hover:text-indigo-400 transition-colors">
              KB<span className="text-indigo-400">.dev</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-4">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  id={`nav-item-${item.label.toLowerCase()}`}
                  key={item.label}
                  href={item.href}
                  className={`px-4 py-2 rounded-full text-[14px] font-medium transition-all duration-300 ${
                    isActive
                      ? 'bg-indigo-950/70 text-indigo-400 shadow-sm border border-indigo-500/20'
                      : 'text-slate-300 hover:text-indigo-400 hover:bg-slate-900/60'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              id="nav-resume-download-btn"
              onClick={onOpenResume}
              className="ml-3 inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-indigo-400 hover:text-white bg-slate-900 hover:bg-slate-850 hover:border-indigo-500/30 border border-slate-800 rounded-full transition-all hover:scale-105 shadow-sm active:scale-95 cursor-pointer"
            >
              <Download size={14} className="mr-1.5" />
              RESUME
            </button>
            <a
              id="nav-resume-btn"
              href="#contact"
              className="ml-3 inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 rounded-full transition-all shadow-md shadow-indigo-500/20"
            >
              <FileText size={14} className="mr-1.5" />
              HIRE ME
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-300 hover:text-indigo-400 hover:bg-slate-900 transition-colors"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-slate-900 border-b border-slate-800/80 px-4 pt-2 pb-6 space-y-2 shadow-2xl"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  id={`mobile-nav-item-${item.label.toLowerCase()}`}
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 rounded-lg text-base font-semibold transition-all ${
                    isActive
                      ? 'bg-indigo-950/80 text-indigo-400 border border-indigo-500/10 font-bold'
                      : 'text-slate-300 hover:text-indigo-400 hover:bg-slate-800/60'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="pt-4 px-4 flex flex-col gap-3">
              <button
                id="mobile-download-resume-btn"
                onClick={() => {
                  setIsOpen(false);
                  onOpenResume?.();
                }}
                className="w-full flex items-center justify-center p-3 text-base font-medium text-indigo-400 bg-slate-950 hover:bg-slate-900 border border-slate-800 rounded-xl transition-all shadow-sm cursor-pointer"
              >
                <Download size={18} className="mr-2 animate-bounce" />
                Download Resume
              </button>
              <a
                id="mobile-resume-btn"
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="w-full flex items-center justify-center p-3 text-base font-medium text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 rounded-xl transition-all shadow-md shadow-indigo-500/20"
              >
                <FileText size={18} className="mr-2" />
                Contact Me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
