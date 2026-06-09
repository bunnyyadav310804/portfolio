/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import EducationTimeline from './components/EducationTimeline';
import ContactConsole from './components/ContactConsole';
import ResumeModal from './components/ResumeModal';
import { Mail, Phone, Linkedin, ArrowUp, Code, Sparkles, Terminal } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // 3D Parallax Mouse Tracking
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1; // -1 to +1
      const y = (e.clientY / window.innerHeight) * 2 - 1; // -1 to +1
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    // Scroll handling for floating controls
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);

    // Highly reliable scroll-spy to highlight what section the user is exploring
    const sections = ['home', 'skills', 'projects', 'education', 'contact'];
    const observers = sections.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        {
          rootMargin: '-30% 0px -45% 0px', // focused view area
          threshold: 0.1,
        }
      );
      observer.observe(el);
      return { el, observer };
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observers.forEach((obs) => {
        if (obs) obs.observer.unobserve(obs.el);
      });
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="app-root-container" className="min-h-screen flex flex-col justify-between selection:bg-indigo-100 selection:text-indigo-900 text-white relative">
      
      {/* 3D Parallax Interactive Ambient Backdrop glow elements */}
      <div 
        className="fixed inset-0 pointer-events-none -z-10 overflow-hidden bg-slate-950"
        style={{ perspective: '1000px' }}
      >
        <div 
          className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-indigo-500/5 rounded-full blur-[140px] transition-transform duration-300 ease-out"
          style={{ transform: `translate3d(${mousePos.x * -35}px, ${mousePos.y * -35}px, -150px)` }}
        />
        <div 
          className="absolute -bottom-[5%] -right-[5%] w-[45%] h-[45%] bg-purple-500/5 rounded-full blur-[140px] transition-transform duration-300 ease-out"
          style={{ transform: `translate3d(${mousePos.x * 25}px, ${mousePos.y * 25}px, -100px)` }}
        />
        <div 
          className="absolute top-[35%] left-[25%] w-[35%] h-[35%] bg-indigo-600/4 rounded-full blur-[120px] transition-transform duration-300 ease-out"
          style={{ transform: `translate3d(${mousePos.x * -15}px, ${mousePos.y * -15}px, -180px)` }}
        />
      </div>

      {/* Floating Header Navbar */}
      <Navbar activeSection={activeSection} onOpenResume={() => setIsResumeOpen(true)} />

      {/* Main Sections */}
      <main className="flex-grow">
        
        {/* Hero Section */}
        <Hero onOpenResume={() => setIsResumeOpen(true)} />

        {/* Skills Bento Board */}
        <Skills />

        {/* Projects Sandboxes Showcase */}
        <Projects />

        {/* Education Timeline */}
        <EducationTimeline />

        {/* Patent / Credentials Anchor */}
        <div id="patent" className="h-1 scroll-mt-24 pointer-events-none" />

        {/* Contact Console Form & Recruiting Bot */}
        <ContactConsole />

      </main>

      {/* Interactive Printable/Saveable CV Dialog Overlay */}
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />

      {/* Sleek Minimalist Footer */}
      <footer id="app-footer" className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center border-b border-slate-800 pb-8">
            
            {/* Branding Signature */}
            <div className="space-y-2 text-center md:text-left">
              <span className="text-white font-sans text-lg font-extrabold tracking-tight">
                Kolakani Bunny<span className="text-indigo-400">.dev</span>
              </span>
              <p className="text-xs text-slate-500">
                Full-Stack Developer &bull; B.Tech Computer Science &amp; Data Science
              </p>
            </div>

            {/* Quick Tags / Academic reference */}
            <div className="flex flex-wrap justify-center gap-2">
              <span className="text-[10px] font-mono tracking-wider font-bold bg-slate-800/60 border border-slate-800 text-slate-300 py-1 px-2.5 rounded-full">
                SPRING BOOT
              </span>
              <span className="text-[10px] font-mono tracking-wider font-bold bg-slate-800/60 border border-slate-800 text-slate-300 py-1 px-2.5 rounded-full">
                REACT.JS
              </span>
              <span className="text-[10px] font-mono tracking-wider font-bold bg-slate-800/60 border border-slate-800 text-slate-300 py-1 px-2.5 rounded-full">
                CISCO NETWORK CCNA
              </span>
              <span className="text-[10px] font-mono tracking-wider font-bold bg-slate-800/60 border border-slate-800 text-slate-300 py-1 px-2.5 rounded-full">
                DATA SCIENCE
              </span>
            </div>

            {/* Micro-indicators */}
            <div className="text-center md:text-right space-y-1">
              <p className="text-xs text-slate-500">
                &copy; {new Date().getFullYear()} Kolakani Bunny. All rights reserved.
              </p>
              <div className="flex justify-center md:justify-end items-center text-[10px] text-slate-600 gap-1 font-mono">
                <Terminal size={10} />
                <span>Port 3000 Active &bull; V1.0.0 Stable</span>
              </div>
            </div>

          </div>

          <div className="flex justify-between items-center pt-8 text-[11px] text-slate-600 font-mono">
            <span>Secure SSL Sandbox Environment</span>
            <span>Accredited Indian Patent classification application 202541070213</span>
          </div>
        </div>
      </footer>

      {/* Floating Scroll-to-Top Button */}
      {showScrollTop && (
        <button
          id="scroll-to-top-btn"
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 p-3 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white rounded-full shadow-lg hover:shadow-indigo-300 transition-all z-40 animate-bounce"
          aria-label="Scroll to top"
        >
          <ArrowUp size={16} />
        </button>
      )}

    </div>
  );
}
