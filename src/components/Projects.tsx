import React, { useState } from 'react';
import { PROJECTS } from '../data';
import { Project } from '../types';
import { Search, Info, ExternalLink, Calendar, MapPin, CreditCard, Compass, Award, Building, Sparkles, BookOpen, AlertCircle, RefreshCw, Check, ArrowRight, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProjectTabButtonProps {
  key?: React.Key;
  proj: Project;
  isSelected: boolean;
  onClick: () => void;
}

function ProjectTabButton({ proj, isSelected, onClick }: ProjectTabButtonProps) {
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

  return (
    <button
      id={`project-selector-tab-${proj.id}`}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: '1000px',
        transform: `rotateX(${isHovered ? coords.y * -18 : 0}deg) rotateY(${isHovered ? coords.x * 18 : 0}deg) scale(${isHovered ? 1.02 : 1})`,
        transformStyle: 'preserve-3d',
        transition: isHovered ? 'transform 0.05s linear, border-color 0.2s ease-out' : 'all 0.4s cubic-bezier(0.25, 1, 0.5, 1)',
        boxShadow: isHovered
          ? '0 15px 30px rgba(0, 0, 0, 0.35), 0 0 1px rgba(99, 102, 241, 0.2)'
          : 'none',
      }}
      className={`w-full text-left p-5 rounded-2xl border transition-all cursor-pointer relative overflow-hidden ${
        isSelected
          ? 'bg-slate-900 border-indigo-505 border-indigo-500 shadow-lg shadow-indigo-500/5'
          : 'bg-slate-900/40 border-slate-800 hover:border-slate-705 hover:border-slate-700 hover:bg-slate-900/70'
      }`}
    >
      <div 
        className="space-y-2"
        style={{ transform: isHovered ? 'translateZ(15px)' : 'translateZ(0px)', transition: 'transform 0.23s ease-out' }}
      >
        <div className="flex justify-between items-start">
          <span className="text-[10px] font-mono font-bold uppercase text-indigo-300 tracking-wider bg-indigo-950/60 border border-indigo-900/40 px-2 py-0.5 rounded">
            {proj.id === 'au-bus-digi-pay' ? 'PATENTED MVP' : 'FULL STACK'}
          </span>
          {proj.patent && (
            <div className="flex items-center text-emerald-400 text-[10px] font-extrabold gap-1 font-mono bg-emerald-950/60 border border-emerald-900/40 px-2 py-0.5 rounded-full">
              <Award size={11} className="text-emerald-450" />
              <span>Patented</span>
            </div>
          )}
        </div>
        <div>
          <h3 className={`font-extrabold text-base transition-colors duration-200 ${isSelected ? 'text-indigo-400' : 'text-slate-100'}`}>{proj.title}</h3>
          <p className="text-xs text-slate-400 leading-relaxed mt-1">{proj.description}</p>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-2">
          {proj.technologies.slice(0, 3).map((tech) => (
            <span key={tech} className="text-[9px] font-mono text-slate-500 bg-slate-950 border border-slate-900 px-1.5 py-0.5 rounded">
              {tech}
            </span>
          ))}
          {proj.technologies.length > 3 && (
            <span className="text-[9px] font-mono text-slate-500 bg-slate-950 border border-slate-900 px-1.5 py-0.5 rounded">
              +{proj.technologies.length - 3}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<string>('au-bus-digi-pay');

  // ---------- PROJECT 1 SIMULATOR STATE (AU BUS DIGI PAY) ----------
  const [transitUser, setTransitUser] = useState('Kolakani Bunny');
  const [transitRoute, setTransitRoute] = useState('Koti - Anurag Campus');
  const [transitDuration, setTransitDuration] = useState<'month' | 'semester' | 'year'>('semester');
  const [seatsRemaining, setSeatsRemaining] = useState(14);
  const [isPassGenerated, setIsPassGenerated] = useState(false);

  const routeRates = {
    'Koti - Anurag Campus': 3500,
    'ECIL - Anurag Campus': 3200,
    'Secunderabad - Anurag Campus': 3800,
    'Uppal - Anurag Campus': 2800,
  };

  const getTransitCost = () => {
    const base = routeRates[transitRoute as keyof typeof routeRates] || 3000;
    if (transitDuration === 'month') return base;
    if (transitDuration === 'semester') return base * 4.5;
    return base * 9;
  };

  const handleGeneratePass = () => {
    setIsPassGenerated(true);
    setSeatsRemaining((prev) => Math.max(0, prev - 1));
  };

  const handleResetPass = () => {
    setIsPassGenerated(false);
  };

  // ---------- PROJECT 2 SIMULATOR STATE (EDUCATION PATH) ----------
  const [advisorRole, setAdvisorRole] = useState<'fullstack' | 'datascience' | 'networks'>('fullstack');
  const [completedNodes, setCompletedNodes] = useState<string[]>(['p1']);

  const roadmapData = {
    fullstack: [
      { id: 'p1', title: 'Phase 1: Pure Frontend Essentials', desc: 'Master HTML5, CSS3 transitions, and raw modern ES6+ JS.', items: ['Virtual DOM logic', 'Tailwind styling optimization', 'State lifecycle contexts'] },
      { id: 'p2', title: 'Phase 2: Relational Databases', desc: 'Secure database architecture and distributed cloud synchronization.', items: ['Supabase security definitions', 'PostgreSQL custom queries', 'Client integrations'] },
      { id: 'p3', title: 'Phase 3: Robust Backend Controllers', desc: 'Assemble Enterprise Spring Boot apps with standard security schemas.', items: ['RestControllers configurations', 'Hibernate JPA ORM relations', 'JWT token authorization validations'] },
    ],
    datascience: [
      { id: 'd1', title: 'Phase 1: Statistics & Python Essentials', desc: 'Comprehensive data analysis libraries and statistics pipelines.', items: ['NumPy arrays algorithms', 'Pandas data frame wrangling', 'Aesthetic Matplotlib models'] },
      { id: 'd2', title: 'Phase 2: Modern AI Models', desc: 'Apply real machine learning models on customer review datasets.', items: ['Natural Language processing filters', 'Predictive evaluation classifiers', 'Model deployment models'] },
      { id: 'd3', title: 'Phase 3: Enterprise Big Data Environments', desc: 'Scale queries to manage thousands of concurrent metrics.', items: ['Data pipelines with SQL', 'Batch validation scheduling', 'Pipeline optimizations'] },
    ],
    networks: [
      { id: 'n1', title: 'Phase 1: Switching & Routing CCNA', desc: 'Configure fundamental switches, routers, and VLAN layouts.', items: ['Subnet division arithmetic', 'IP layout mappings', 'Static protocols assignment'] },
      { id: 'n2', title: 'Phase 2: Enterprise Network Securities', desc: 'Implement firewalls, access control, and dynamic routes.', items: ['VLAN traffic separation', 'Dynamic gateway validations', 'Access lists enforcement'] },
      { id: 'n3', title: 'Phase 3: Cyber Threat Intelligence', desc: 'Evaluate vulnerability indexes and build strong system firewalls.', items: ['Threat analysis audits', 'Port vulnerability tests', 'Cisco Packet Tracer simulation checks'] },
    ],
  };

  const toggleNode = (nodeId: string) => {
    if (completedNodes.includes(nodeId)) {
      setCompletedNodes(completedNodes.filter((n) => n !== nodeId));
    } else {
      setCompletedNodes([...completedNodes, nodeId]);
    }
  };

  // ---------- PROJECT 3 SIMULATOR STATE (COLLEGESELECT) ----------
  const [cetRank, setCetRank] = useState<number>(8500);
  const [cetBudget, setCetBudget] = useState<'low' | 'medium' | 'high'>('medium');
  const [cetCategory, setCetCategory] = useState<'all' | 'coed' | 'autonomous'>('all');
  const [cetResults, setCetResults] = useState<any[]>([]);
  const [isSearchingCet, setIsSearchingCet] = useState(false);
  const [savedColleges, setSavedColleges] = useState<string[]>([]);
  const [comparedColleges, setComparedColleges] = useState<string[]>([]);

  const collegeDatabase = [
    { name: 'Anurag University (Ghatkesar)', rankCutoff: 12000, fee: 'medium', category: 'autonomous', rating: '4.6/5', matchScore: '96%' },
    { name: 'Jawaharlal Nehru Technological University (JNTUH)', rankCutoff: 3000, fee: 'low', category: 'coed', rating: '4.8/5', matchScore: '89%' },
    { name: 'Chaitanya Bharathi Institute of Technology (CBIT)', rankCutoff: 5000, fee: 'high', category: 'autonomous', rating: '4.7/5', matchScore: '92%' },
    { name: 'Vasavi College of Engineering', rankCutoff: 6500, fee: 'high', category: 'autonomous', rating: '4.5/5', matchScore: '90%' },
    { name: 'VNR Vignana Jyothi Institute of Engineering', rankCutoff: 8000, fee: 'medium', category: 'autonomous', rating: '4.6/5', matchScore: '94%' },
    { name: 'Osmania University College of Engineering', rankCutoff: 4000, fee: 'low', category: 'coed', rating: '4.7/5', matchScore: '88%' },
  ];

  const runRecommendationSearch = () => {
    setIsSearchingCet(true);
    setTimeout(() => {
      const results = collegeDatabase
        .map((coll) => {
          // Calculate an animated mismatch metric
          const isRankFeasible = cetRank <= coll.rankCutoff;
          const isBudgetMatch = coll.fee === cetBudget || (cetBudget === 'high') || (cetBudget === 'medium' && coll.fee === 'low');
          const isCatMatch = cetCategory === 'all' || coll.category === cetCategory;

          let scoreDelta = 100;
          if (!isRankFeasible) scoreDelta -= 40;
          if (!isBudgetMatch) scoreDelta -= 25;
          if (!isCatMatch) scoreDelta -= 15;

          const distance = Math.abs(cetRank - coll.rankCutoff);
          const rankWeight = Math.max(0, 30 - (distance / 500));
          const matchPercent = Math.min(100, Math.max(20, scoreDelta + Math.round(rankWeight)));

          return {
            ...coll,
            feasible: isRankFeasible,
            calculatedMatch: matchPercent,
          };
        })
        .sort((a, b) => b.calculatedMatch - a.calculatedMatch);
      setCetResults(results);
      setIsSearchingCet(false);
    }, 600);
  };

  return (
    <section id="projects" className="py-20 bg-slate-950 relative border-t border-slate-900/65">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-indigo-950/60 text-indigo-300 border border-indigo-500/25 rounded-full text-xs font-bold font-mono">
            <Compass size={12} />
            <span>INTERACTIVE SHOWCASE</span>
          </div>
          <h2 id="projects-section-heading" className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Production-Grade &bull; <span className="text-indigo-400">Live Sandboxes</span>
          </h2>
          <p className="text-slate-400 leading-relaxed text-sm sm:text-base">
            Don't just read about my work—test drive them! Below are fully simulated code modules demonstrating my full-stack capabilities.
          </p>
        </div>

        {/* Tab Selection for Active Projects */}
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Project List Column */}
          <div className="lg:w-1/3 space-y-4">
            {PROJECTS.map((proj) => {
              const isSelected = selectedProject === proj.id;
              return (
                <ProjectTabButton
                  key={proj.id}
                  proj={proj}
                  isSelected={isSelected}
                  onClick={() => setSelectedProject(proj.id)}
                />
              );
            })}
          </div>

          {/* Active Detail & Live Sandbox Column */}
          <div className="lg:w-2/3">
            <div className="bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden min-h-[500px] flex flex-col">
              
              {/* Toolbar */}
              <div className="bg-slate-950/80 border-b border-slate-800/80 px-6 py-4 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-extrabold text-white text-lg">
                      {PROJECTS.find((p) => p.id === selectedProject)?.title}
                    </h3>
                    
                    {/* Live and Source anchors inside Sandbox toolbar */}
                    <div className="flex items-center gap-2 ml-1">
                      {PROJECTS.find((p) => p.id === selectedProject)?.liveUrl && (
                        <a
                          id={`live-url-${selectedProject}`}
                          href={PROJECTS.find((p) => p.id === selectedProject)?.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center text-[11px] font-bold text-indigo-400 hover:text-indigo-300 bg-indigo-950/40 border border-indigo-500/20 px-2 py-0.5 rounded hover:scale-105 transition-all"
                        >
                          <ExternalLink size={10} className="mr-1" />
                          Live Link
                        </a>
                      )}
                      {PROJECTS.find((p) => p.id === selectedProject)?.githubUrl && (
                        <a
                          id={`github-url-${selectedProject}`}
                          href={PROJECTS.find((p) => p.id === selectedProject)?.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center text-[11px] font-bold text-slate-400 hover:text-white bg-slate-900 border border-slate-800 px-2 py-0.5 rounded hover:scale-105 transition-all"
                        >
                          <Compass size={10} className="mr-1" />
                          GitHub
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-slate-400">
                    {PROJECTS.find((p) => p.id === selectedProject)?.subtitle}
                  </p>
                </div>
                <div className="flex items-center space-x-1.5 shrink-0">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[11px] font-mono font-bold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-900/40">
                    DEVELOPMENT_SANDBOX_ONLINE
                  </span>
                </div>
              </div>

              {/* View Workspace split */}
              <div className="grid grid-cols-1 md:grid-cols-2 flex-grow">
                
                {/* Left Split: Description bullets */}
                <div className="p-6 border-b md:border-b-0 md:border-r border-slate-800 space-y-6">
                  <div>
                    <h4 className="text-xs font-mono font-bold text-slate-500 tracking-wider uppercase mb-2">PROJECT OBJECTIVE</h4>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {PROJECTS.find((p) => p.id === selectedProject)?.longDescription}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-xs font-mono font-bold text-slate-500 tracking-wider uppercase">CORE SPECIFICATIONS</h4>
                    <ul className="space-y-2.5">
                      {PROJECTS.find((p) => p.id === selectedProject)?.bullets.slice(0, 4).map((bullet, idx) => (
                        <li key={idx} className="flex items-start text-xs text-slate-300 leading-relaxed">
                          <Check size={14} className="text-indigo-400 shrink-0 mr-2 mt-0.5" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2 border-t border-slate-800 space-y-2">
                    <h4 className="text-xs font-mono font-bold text-slate-500 tracking-wider uppercase mb-2">STACK ENVELOPE:</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {PROJECTS.find((p) => p.id === selectedProject)?.technologies.map((tech) => (
                        <span key={tech} className="text-[10px] font-mono font-bold text-indigo-350 bg-indigo-950/60 border border-indigo-500/20 px-2.5 py-1 rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Split: Core Live Playground */}
                <div className="p-6 bg-slate-950/40 flex flex-col justify-center min-h-[380px]">
                  
                  {/* PLAYGROUND 1: AU BUS DIGI PAY PASS SIMULATOR */}
                  {selectedProject === 'au-bus-digi-pay' && (
                    <div id="sandbox-bus-pay" className="space-y-4">
                      <div className="flex items-center space-x-1 justify-between mb-2">
                        <span className="text-xs font-bold font-mono text-slate-500 uppercase">TRANSIT CONTROLLER</span>
                        {isPassGenerated && (
                          <button
                            id="reset-pass-btn"
                            onClick={handleResetPass}
                            className="text-[10px] font-mono text-indigo-400 hover:underline flex items-center gap-1"
                          >
                            <RefreshCw size={10} /> Reset Form
                          </button>
                        )}
                      </div>

                      <AnimatePresence mode="wait">
                        {!isPassGenerated ? (
                          <motion.div
                            id="bus-setup-form"
                            key="setup-form"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="bg-slate-900 rounded-xl border border-slate-800 p-4 space-y-3 shadow-sm text-xs"
                          >
                            <div>
                              <label className="block text-slate-500 font-medium mb-1">Student / Holder Name</label>
                              <input
                                id="bus-user-input"
                                type="text"
                                value={transitUser}
                                onChange={(e) => setTransitUser(e.target.value)}
                                className="w-full px-3 py-1.5 border border-slate-800 bg-slate-950 rounded-lg text-slate-100 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-semibold"
                                placeholder="Student Name"
                              />
                            </div>

                            <div>
                              <label className="block text-slate-500 font-medium mb-1">Select Transit Route Block</label>
                              <select
                                id="bus-route-select"
                                value={transitRoute}
                                onChange={(e) => setTransitRoute(e.target.value)}
                                className="w-full px-3 py-1.5 border border-slate-800 bg-slate-950 rounded-lg text-slate-105 default-select font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500"
                              >
                                <option value="Koti - Anurag Campus">Koti to Anurag Campus (Hub 1)</option>
                                <option value="ECIL - Anurag Campus">ECIL to Anurag Campus (Hub 2)</option>
                                <option value="Secunderabad - Anurag Campus">Secunderabad to Anurag Campus (Hub 3)</option>
                                <option value="Uppal - Anurag Campus">Uppal to Anurag Campus (Hub 4)</option>
                              </select>
                            </div>

                            <div className="grid grid-cols-3 gap-2">
                              {['month', 'semester', 'year'].map((dur) => (
                                <button
                                  id={`bus-dur-${dur}`}
                                  key={dur}
                                  onClick={() => setTransitDuration(dur as any)}
                                  className={`py-1 rounded-lg border text-[10px] font-bold uppercase transition-all ${
                                    transitDuration === dur
                                      ? 'bg-indigo-600 border-indigo-650 text-white shadow-md'
                                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-800'
                                  }`}
                                >
                                  {dur}
                                </button>
                              ))}
                            </div>

                            <div className="flex justify-between items-center bg-slate-950 px-3 py-2.5 rounded-lg border border-slate-850 font-mono text-[11px] font-bold text-slate-305">
                              <span>ESTIMATED PAY FEE</span>
                              <span className="text-indigo-400 text-sm">₹{getTransitCost().toLocaleString()}</span>
                            </div>

                            <div className="text-[10px] text-slate-555 flex items-center justify-between">
                              <span className="flex items-center gap-1 text-slate-500">
                                <AlertCircle size={10} className="text-amber-500" />
                                Interactive Sandbox simulation
                              </span>
                              <span className="text-slate-400">Seats: {seatsRemaining} Left</span>
                            </div>

                            <button
                              id="generate-pass-and-pay-btn"
                              onClick={handleGeneratePass}
                              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 rounded-xl transition-colors shadow-lg shadow-indigo-600/10 flex items-center justify-center gap-1"
                            >
                              <CreditCard size={14} />
                              Pay Fee &amp; Generate Digital Pass
                            </button>
                          </motion.div>
                        ) : (
                          <motion.div
                            id="digital-bus-pass-card"
                            key="ticket-card"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            className="bg-indigo-950 border-2 border-indigo-900 text-white rounded-xl shadow-2xl relative overflow-hidden flex flex-col justify-between"
                          >
                            <div className="absolute top-0 right-0 h-16 w-16 bg-indigo-900 rounded-bl-full flex items-center justify-center pointer-events-none">
                              <Award size={18} className="text-amber-400 translate-x-1.5 -translate-y-1.5" />
                            </div>

                            {/* Ticket header */}
                            <div className="p-4 border-b border-indigo-900 pb-3 flex items-center justify-between">
                              <div className="space-y-0.5">
                                <span className="text-[8px] tracking-widest font-mono text-indigo-400 font-extrabold uppercase">
                                  ANURAG UNIVERSITY TRANSIT
                                </span>
                                <h5 className="font-extrabold text-xs text-white">AU BUS DIGI PAY</h5>
                              </div>
                              <span className="text-[8px] font-mono py-1 px-2 rounded-full border border-emerald-555/35 bg-emerald-500/10 text-emerald-400">
                                ACTIVE_VALIDATED
                              </span>
                            </div>

                            {/* Ticket Info */}
                            <div className="p-4 space-y-3">
                              <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                                <div>
                                  <span className="text-indigo-455 block mb-0.5 text-indigo-400">HOLDER:</span>
                                  <span className="font-bold text-white uppercase">{transitUser || 'Kolakani Bunny'}</span>
                                </div>
                                <div>
                                  <span className="text-indigo-455 block mb-0.5 text-indigo-400">PASS ID:</span>
                                  <span className="font-semibold text-slate-300 font-mono">AU-20254-93B</span>
                                </div>
                                <div>
                                  <span className="text-indigo-455 block mb-0.5 text-indigo-400">ROUTE SEC:</span>
                                  <span className="font-bold text-emerald-455 text-emerald-400 font-sans">{transitRoute}</span>
                                </div>
                                <div>
                                  <span className="text-indigo-455 block mb-0.5 text-indigo-400">VALID FOR:</span>
                                  <span className="font-semibold text-slate-350 capitalize">{transitDuration} Term</span>
                                </div>
                              </div>

                              {/* Barcode Mock */}
                              <div className="pt-2 border-t border-indigo-900/60 flex flex-col items-center">
                                <div className="bg-slate-100 rounded px-2.5 py-1.5 w-full flex justify-between items-center space-x-1">
                                  <div className="h-6 w-1 bg-slate-900 border-none" />
                                  <div className="h-6 w-0.5 bg-slate-900 border-none" />
                                  <div className="h-6 w-1 bg-slate-900 border-none" />
                                  <div className="h-6 w-0.5 bg-slate-900 border-none" />
                                  <div className="h-6 w-1.5 bg-slate-900 border-none" />
                                  <div className="h-6 w-0.5 bg-slate-900 border-none" />
                                  <div className="h-6 w-1.5 bg-slate-900 border-none" />
                                  <div className="h-6 w-0.5 bg-slate-900 border-none" />
                                  <div className="h-6 w-1 bg-slate-900 border-none" />
                                  <div className="h-6 w-0.5 bg-slate-900 border-none" />
                                  <div className="h-6 w-1 bg-slate-900 border-none" />
                                </div>
                                <span className="text-[7px] font-mono text-indigo-400 tracking-widest mt-1">
                                  PATENT REGISTERED: #202541070213
                                </span>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )}

                  {/* PLAYGROUND 2: EDUCATION WORK PATH ROADMAP EXPLORER */}
                  {selectedProject === 'education-work-path' && (
                    <div id="sandbox-roadmap" className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex flex-col">
                          <span className="text-xs font-bold font-mono text-slate-500 uppercase">Interactive Career Guidance</span>
                          <span className="text-[9px] text-indigo-400 font-mono font-medium">Model replica of btechprepp.vercel.app</span>
                        </div>
                        <div className="flex bg-slate-950 p-0.5 rounded-lg text-[9px] border border-slate-850 font-bold">
                          {(['fullstack', 'datascience', 'networks'] as const).map((role) => (
                            <button
                              id={`roadmap-role-btn-${role}`}
                              key={role}
                              onClick={() => setAdvisorRole(role)}
                              className={`px-2 py-1 rounded-md transition-all uppercase ${
                                advisorRole === role ? 'bg-indigo-950 border border-indigo-900/30 shadow text-indigo-400' : 'text-slate-400 hover:text-slate-200'
                              }`}
                            >
                              {role === 'fullstack' ? 'FullStack' : role === 'datascience' ? 'DataSci' : 'CCNA'}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Timeline flow */}
                      <div className="space-y-3 overflow-y-auto max-h-[320px] pr-1">
                        {roadmapData[advisorRole].map((node) => {
                          const isDone = completedNodes.includes(node.id);
                          return (
                            <div
                              id={`roadmap-node-${node.id}`}
                              key={node.id}
                              onClick={() => toggleNode(node.id)}
                              className={`p-3 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                                isDone
                                  ? 'bg-indigo-950/60 border-indigo-500/30 text-indigo-305'
                                  : 'bg-slate-900 border-slate-850 hover:border-slate-700 hover:shadow-sm text-slate-300'
                              }`}
                            >
                              <div className={`mt-0.5 rounded-full h-5 w-5 flex items-center justify-center shrink-0 border ${
                                isDone ? 'bg-indigo-600 border-indigo-650 text-white' : 'bg-slate-955 border-slate-800 text-slate-500'
                              }`}>
                                {isDone ? <Check size={11} className="stroke-[3]" /> : <span className="text-[9px] font-bold font-mono">{node.id}</span>}
                              </div>
                              <div className="space-y-1.5 flex-1 select-none">
                                <div className="flex justify-between items-center">
                                  <h5 className={`text-xs font-bold ${isDone ? 'text-indigo-300' : 'text-slate-200'}`}>{node.title}</h5>
                                </div>
                                <p className="text-[10px] text-slate-400 leading-relaxed">{node.desc}</p>
                                
                                <div className="flex flex-wrap gap-1.5 pt-1">
                                  {node.items.map((it) => (
                                    <span key={it} className="text-[8px] font-mono px-2 py-0.5 rounded bg-slate-950 border border-slate-850 text-slate-400">
                                      {it}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* PLAYGROUND 3: COLLEGESELECT RECOMMENDER */}
                  {selectedProject === 'collegeselect' && (
                    <div id="sandbox-recommender" className="space-y-4">
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex flex-col col-span-2">
                          <span className="text-xs font-bold font-mono text-slate-500 uppercase">EAMCET Matching Terminal</span>
                          <span className="text-[9px] text-indigo-400 font-mono font-medium">Model replica of collegeselectt.vercel.app</span>
                        </div>
                        <span className="text-[10px] text-indigo-400 font-mono">TG-EAMCET model base</span>
                      </div>

                      <div className="bg-slate-900 rounded-xl border border-slate-855 border-slate-800/80 p-4 space-y-3 shadow-sm text-xs">
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-slate-500 font-medium mb-1">EAMCET State Rank</label>
                            <input
                              id="eamcet-rank-input"
                              type="number"
                              min="1"
                              max="150000"
                              value={cetRank}
                              onChange={(e) => setCetRank(parseInt(e.target.value) || 0)}
                              className="w-full px-3 py-1.5 border border-slate-800 bg-slate-950 rounded-lg text-white font-bold focus:outline-none focus:ring-1 focus:ring-indigo-500"
                            />
                          </div>

                          <div>
                            <label className="block text-slate-500 font-medium mb-1">Tuition Budget Band</label>
                            <select
                              id="eamcet-budget-select"
                              value={cetBudget}
                              onChange={(e) => setCetBudget(e.target.value as any)}
                              className="w-full px-3 py-1.5 border border-slate-800 bg-slate-950 rounded-lg text-slate-205 select-menu default-select font-bold focus:outline-none focus:ring-1 focus:ring-indigo-500"
                            >
                              <option value="low">Low Tuition fees</option>
                              <option value="medium">Medium Tuition fees</option>
                              <option value="high">High Tuition fees</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-slate-500 font-medium mb-1">Campus Accreditation</label>
                          <div className="grid grid-cols-2 gap-2 text-[10px] font-bold">
                            <button
                              id="eamcet-cat-all"
                              type="button"
                              onClick={() => setCetCategory('all')}
                              className={`py-1 rounded border cursor-pointer ${cetCategory === 'all' ? 'bg-indigo-950/60 border-indigo-500/20 text-indigo-400' : 'bg-slate-950 border-slate-850 text-slate-400'}`}
                            >
                              All Classes
                            </button>
                            <button
                              id="eamcet-cat-autonomous"
                              type="button"
                              onClick={() => setCetCategory('autonomous')}
                              className={`py-1 rounded border cursor-pointer ${cetCategory === 'autonomous' ? 'bg-indigo-950/60 border-indigo-500/20 text-indigo-400' : 'bg-slate-950 border-slate-850 text-slate-400'}`}
                            >
                              Autonomous only
                            </button>
                          </div>
                        </div>

                        <button
                          id="find-recommendations-btn"
                          type="button"
                          onClick={runRecommendationSearch}
                          disabled={isSearchingCet}
                          className="w-full bg-indigo-600 hover:bg-indigo-705 disabled:bg-indigo-950 text-white font-bold py-2 rounded-xl transition-colors shadow flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          {isSearchingCet ? <RefreshCw size={14} className="animate-spin" /> : <Building size={14} />}
                          <span>{isSearchingCet ? 'Processing College Algorithm...' : 'Evaluate Cutoff Matches'}</span>
                        </button>
                      </div>

                      {/* Live recommendations list */}
                      <div className="space-y-1.5">
                        <span className="text-[10px] font-mono font-bold text-slate-500 block uppercase">Available Colleges ({cetResults.length || collegeDatabase.length})</span>
                        <div className="overflow-y-auto max-h-[160px] space-y-1.5 pr-1 custom-scrollbar">
                          {(cetResults.length > 0 ? cetResults : collegeDatabase.map(c => ({ ...c, feasible: true, calculatedMatch: 95 }))).map((res, index) => {
                            const isSaved = savedColleges.includes(res.name);
                            const isCompared = comparedColleges.includes(res.name);
                            return (
                              <div
                                id={`eamcet-result-card-${index}`}
                                key={res.name}
                                className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-850 flex justify-between items-center text-[11px] hover:border-indigo-500/25 transition-all"
                              >
                                <div className="flex-1 min-w-0 pr-2">
                                  <h6 className="font-bold text-slate-200 tracking-tight truncate">{res.name}</h6>
                                  <div className="flex gap-2 text-[9px] font-mono mt-0.5 text-slate-500">
                                    <span>Cutoff: {res.rankCutoff.toLocaleString()}</span>
                                    <span>Fee: {res.fee}</span>
                                    <span>★ {res.rating || '4.5/5'}</span>
                                  </div>
                                </div>
                                <div className="flex items-center space-x-1.5 shrink-0">
                                  {/* Heart Button */}
                                  <button
                                    id={`heart-btn-${index}`}
                                    type="button"
                                    onClick={() => {
                                      if (savedColleges.includes(res.name)) {
                                        setSavedColleges(savedColleges.filter(c => c !== res.name));
                                      } else {
                                        setSavedColleges([...savedColleges, res.name]);
                                      }
                                    }}
                                    className={`p-1.5 rounded transition-all cursor-pointer ${
                                      isSaved ? 'text-rose-500 bg-rose-955/50 border border-rose-900/40' : 'text-slate-500 hover:text-slate-200 bg-slate-950 border border-slate-850'
                                    }`}
                                    title={isSaved ? "Remove from Saved" : "Save College"}
                                  >
                                    <Heart size={11} className={isSaved ? 'fill-rose-500 text-rose-500' : ''} />
                                  </button>

                                  {/* Compare Checkbox / Trigger */}
                                  <button
                                    id={`compare-btn-${index}`}
                                    type="button"
                                    onClick={() => {
                                      if (comparedColleges.includes(res.name)) {
                                        setComparedColleges(comparedColleges.filter(c => c !== res.name));
                                      } else {
                                        if (comparedColleges.length >= 3) {
                                          return;
                                        }
                                        setComparedColleges([...comparedColleges, res.name]);
                                      }
                                    }}
                                    className={`px-1.5 py-0.5 text-[8px] font-mono font-bold rounded border transition-all cursor-pointer ${
                                      isCompared 
                                        ? 'bg-indigo-650 border-indigo-600 text-white font-extrabold' 
                                        : 'bg-slate-950 border-slate-850 text-slate-400 hover:text-slate-200'
                                    }`}
                                  >
                                    {isCompared ? 'Compared' : '+ Compare'}
                                  </button>

                                  <div className="text-right pl-1">
                                    <span className={`font-mono text-[9px] font-black px-1.5 py-0.5 rounded block ${
                                      res.feasible ? 'text-emerald-400 bg-emerald-950/50 border border-emerald-950/30' : 'text-rose-450 bg-rose-950/40 border border-rose-900/30 text-rose-400'
                                    }`}>
                                      {res.calculatedMatch ? `${res.calculatedMatch}%` : '95%'}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Saved Colleges Shelf */}
                      <div className="border-t border-slate-800/60 pt-2.5">
                        <span className="text-[10px] font-mono font-bold text-slate-500 block uppercase mb-1">Saved Colleges ({savedColleges.length})</span>
                        {savedColleges.length === 0 ? (
                          <p className="text-[10px] text-slate-500 italic leading-relaxed">Keep track of the colleges you're most interested in. Use the heart icon to save one.</p>
                        ) : (
                          <div className="flex flex-wrap gap-1.5">
                            {savedColleges.map((colStr) => (
                              <span key={colStr} className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-950/40 border border-rose-900/30 text-rose-300 text-[9px] font-mono font-bold animate-fade-in">
                                <Heart size={8} className="fill-rose-500 text-rose-500" />
                                {colStr.split(' (')[0]}
                                <button 
                                  type="button"
                                  onClick={() => setSavedColleges(savedColleges.filter(c => c !== colStr))}
                                  className="hover:text-rose-100 font-black focus:outline-none ml-1 cursor-pointer"
                                >
                                  ×
                                </button>
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Compare Matrix Table */}
                      <div className="border-t border-slate-800/60 pt-2.5">
                        <span className="text-[10px] font-mono font-bold text-slate-500 block uppercase mb-1">Compare Colleges (up to 3)</span>
                        {comparedColleges.length === 0 ? (
                          <p className="text-[10px] text-slate-500 italic leading-relaxed">Select colleges from the list above to compare side by side.</p>
                        ) : (
                          <div className="bg-slate-950 rounded-lg border border-slate-850 overflow-hidden text-[9px]">
                            <div className="grid grid-cols-4 bg-slate-900/85 p-1.5 font-bold text-slate-400 border-b border-slate-800 text-center font-mono">
                              <div className="text-left pl-1">College</div>
                              <div>Cutoff</div>
                              <div>Fee tier</div>
                              <div>Rating</div>
                            </div>
                            <div className="divide-y divide-slate-850">
                              {comparedColleges.map((colName) => {
                                const colInfo = collegeDatabase.find(c => c.name === colName) || { name: colName, rankCutoff: 10000, fee: 'medium', rating: '4.5/5' };
                                return (
                                  <div key={colName} className="grid grid-cols-4 p-1.5 items-center text-center text-slate-300">
                                    <div className="text-left font-bold text-slate-200 truncate pl-1" title={colName}>{colName.split(' (')[0]}</div>
                                    <div className="font-mono text-slate-400">{colInfo.rankCutoff.toLocaleString()}</div>
                                    <div className="capitalize font-mono text-indigo-400">{colInfo.fee}</div>
                                    <div className="font-bold text-amber-400 font-mono">★ {colInfo.rating.split('/')[0]}</div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
