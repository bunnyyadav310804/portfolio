import React, { useState } from 'react';
import { EDUCATION, CERTIFICATIONS, ACHIEVEMENTS } from '../data';
import { GraduationCap, Award, Calendar, BadgeCheck, FileText, ChevronRight, BookOpen, Layers, CheckCircle2, Trophy, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function EducationTimeline() {
  const [activeTab, setActiveTab] = useState<'education' | 'certifications' | 'achievements'>('education');
  const [certFilter, setCertFilter] = useState<'all' | 'Cisco' | 'Python' | 'Data Science' | 'AI & Analytics'>('all');

  // Filter certifications based on category
  const filteredCerts = CERTIFICATIONS.filter((cert) => {
    if (certFilter === 'all') return true;
    return cert.category === certFilter;
  });

  return (
    <section id="education" className="py-20 bg-slate-950 relative border-t border-slate-900/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div id="timeline-header" className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-indigo-950/60 text-indigo-300 border border-indigo-500/25 rounded-full text-xs font-bold font-mono">
            <GraduationCap size={12} />
            <span>CREDENTIAL JOURNEY</span>
          </div>
          <h2 id="education-section-heading" className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Academic Foundation &bull; <span className="text-indigo-400">Accredited Milestones</span>
          </h2>
          <p className="text-slate-400 leading-relaxed text-sm sm:text-base">
            Exploring the rigorous academics, specialized Cisco networks coursework, and developer licenses that validate my engineering competency.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex justify-center border-b border-slate-900 pb-px mb-12">
          <div className="flex space-x-8 text-sm font-semibold">
            <button
              id="timeline-tab-education"
              onClick={() => setActiveTab('education')}
              className={`pb-4 border-b-2 transition-all relative ${
                activeTab === 'education'
                  ? 'border-indigo-500 text-indigo-400'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-2">
                <GraduationCap size={16} /> Academic Timeline
              </span>
            </button>
            <button
              id="timeline-tab-certifications"
              onClick={() => setActiveTab('certifications')}
              className={`pb-4 border-b-2 transition-all relative ${
                activeTab === 'certifications'
                  ? 'border-indigo-500 text-indigo-400'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-2">
                <BadgeCheck size={16} /> Certifications ({CERTIFICATIONS.length})
              </span>
            </button>
            <button
              id="timeline-tab-achievements"
              onClick={() => setActiveTab('achievements')}
              className={`pb-4 border-b-2 transition-all relative ${
                activeTab === 'achievements'
                  ? 'border-indigo-500 text-indigo-400'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-2">
                <Trophy size={16} /> Key Achievements
              </span>
            </button>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            
            {/* EDUCATION CONTENT DISPLAY */}
            {activeTab === 'education' && (
              <motion.div
                id="education-timeline-list"
                key="education"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="relative border-l border-slate-900 ml-4 md:ml-6 space-y-12 py-2"
              >
                {EDUCATION.map((edu, idx) => (
                  <div
                    id={`edu-item-${edu.institution.toLowerCase().split(' ')[0]}`}
                    key={idx}
                    className="relative pl-8 md:pl-10 group"
                  >
                    {/* Ring timeline marker */}
                    <span className="absolute -left-[11px] top-1.5 h-5 w-5 rounded-full border-4 border-slate-950 bg-indigo-600 ring-2 ring-indigo-950 group-hover:scale-110 transition-transform" />

                    <div className="space-y-3">
                      {/* Period & Score */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center text-xs font-mono font-bold text-indigo-300 bg-indigo-950/60 border border-indigo-900/50 px-2.5 py-0.5 rounded">
                          <Calendar size={12} className="mr-1.5 text-indigo-400" />
                          {edu.period}
                        </span>
                        <span className="text-xs font-mono font-extrabold text-emerald-455 bg-emerald-950/45 border border-emerald-900/40 text-emerald-400 px-2.5 py-0.5 rounded">
                          {edu.score}
                        </span>
                      </div>

                      {/* Title & Institution */}
                      <div>
                        <h4 className="text-lg font-extrabold text-white leading-tight">
                          {edu.institution}
                        </h4>
                        <p className="text-sm font-semibold text-slate-400 mt-0.5">
                          {edu.degree}
                        </p>
                      </div>

                      {/* Course bullets detail */}
                      {edu.details && (
                        <ul className="space-y-1.5 pt-2">
                          {edu.details.map((detail, index) => (
                            <li key={index} className="flex items-start text-xs text-slate-300 leading-relaxed">
                              <CheckCircle2 size={13} className="text-slate-500 mt-0.5 mr-2 shrink-0" />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {/* CERTIFICATIONS CONTENT DISPLAY */}
            {activeTab === 'certifications' && (
              <motion.div
                id="certifications-dashboard"
                key="certifications"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                {/* Credentials filtering subtabs */}
                <div id="certifications-filters" className="flex flex-wrap justify-center gap-2 mb-8">
                  {(['all', 'Cisco', 'Python', 'Data Science', 'AI & Analytics'] as const).map((filter) => {
                    const isSelected = certFilter === filter;
                    return (
                      <button
                        id={`cert-filter-btn-${filter.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                        key={filter}
                        onClick={() => setCertFilter(filter)}
                        className={`px-3 py-1 text-xs font-bold rounded-full transition-all border ${
                          isSelected
                            ? 'bg-indigo-650 border-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                            : 'bg-slate-900 border-slate-850 hover:bg-slate-850 text-slate-300'
                        }`}
                      >
                        {filter === 'all' ? 'All Certifications' : filter}
                      </button>
                    );
                  })}
                </div>

                {/* Grid List */}
                <div id="certifications-grid" className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredCerts.map((cert, index) => (
                    <div
                      id={`cert-item-${index}`}
                      key={index}
                      className="p-4 bg-slate-900 rounded-xl border border-slate-850 flex items-start gap-3 hover:border-indigo-500/30 hover:shadow-2xl transition-all"
                    >
                      <div className="h-9 w-9 rounded-lg bg-indigo-950/60 border border-indigo-900/40 flex items-center justify-center text-indigo-400 shrink-0">
                        <Award size={18} />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-bold text-slate-100 text-xs sm:text-sm leading-snug">
                          {cert.name}
                        </h4>
                        <p className="text-[10px] text-slate-500 font-mono tracking-wide">
                          ISSUER: {cert.issuer}
                        </p>
                        <span className="inline-block text-[9px] font-mono uppercase tracking-wider font-extrabold text-indigo-400 mt-1">
                          {cert.category} Classification
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* KEY ACHIEVEMENTS DISPLAY */}
            {activeTab === 'achievements' && (
              <motion.div
                id="achievements-list"
                key="achievements"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 gap-6"
              >
                {ACHIEVEMENTS.map((ach, index) => (
                  <div
                    id={`achievement-card-${index}`}
                    key={index}
                    className="p-6 bg-slate-905 bg-slate-900 rounded-2xl border border-slate-850 flex items-start gap-4 hover:bg-slate-850 hover:border-indigo-500/20 hover:shadow-2xl transition-all group"
                  >
                    <div className="h-12 w-12 rounded-xl bg-indigo-950/60 border border-indigo-900/40 flex items-center justify-center text-indigo-400 shrink-0 group-hover:scale-105 transition-transform shadow-sm">
                      {ach.iconName === 'Award' ? <Award size={24} /> : ach.iconName === 'Code' ? <Layers size={24} /> : <BookOpen size={24} />}
                    </div>
                    <div className="space-y-1.5">
                      <h4 className="font-extrabold text-white text-base flex items-center gap-2">
                        {ach.title}
                        {ach.title.includes('Patent') && (
                          <span className="text-[9px] uppercase tracking-wider font-mono font-black text-amber-400 bg-amber-950/60 border border-amber-900/40 py-0.5 px-2 rounded-full">
                            Filing Accredited
                          </span>
                        )}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {ach.details}
                      </p>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
