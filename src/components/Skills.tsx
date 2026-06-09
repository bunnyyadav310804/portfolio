import React, { useState } from 'react';
import { SKILLS } from '../data';
import { Skill } from '../types';
import { Code, Server, Database, Cpu, Compass, BookOpen, Search, Wrench, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const CATEGORY_MAP = {
  all: { label: 'All Stack', icon: Compass, color: 'bg-indigo-600' },
  programming: { label: 'Programming', icon: Code, color: 'bg-amber-600' },
  frontend: { label: 'Frontend UI', icon: SpaceIcon, color: 'bg-sky-600' }, // Custom or safe icon
  backend: { label: 'Backend APIs', icon: Server, color: 'bg-emerald-600' },
  database: { label: 'Databases', icon: Database, color: 'bg-purple-600' },
  tools: { label: 'Development Tools', icon: Wrench, color: 'bg-pink-600' },
  core: { label: 'Core Computer Science', icon: Cpu, color: 'bg-indigo-600' },
};

function SpaceIcon() {
  return <BookOpen size={16} />;
}

// 3D Tilting Physics card representing high-fidelity competencies
interface SkillCardProps {
  key?: React.Key;
  skill: Skill;
  catInfo: { label: string; icon: any; color: string };
  onHover: () => void;
}

function SkillCard({ skill, catInfo, onHover }: SkillCardProps) {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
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
    <motion.div
      id={`skill-card-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => {
        setIsHovered(true);
        onHover();
      }}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: '1000px',
        transform: `rotateX(${isHovered ? coords.y * -20 : 0}deg) rotateY(${isHovered ? coords.x * 20 : 0}deg) scale(${isHovered ? 1.03 : 1})`,
        transformStyle: 'preserve-3d',
        transition: isHovered ? 'transform 0.05s linear, box-shadow 0.15s ease-out' : 'all 0.4s cubic-bezier(0.25, 1, 0.5, 1)',
        boxShadow: isHovered
          ? '0 20px 40px rgba(0, 0, 0, 0.4), 0 1px 1px rgba(99, 102, 241, 0.15)'
          : '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      }}
      className="p-5 bg-slate-900 rounded-xl border border-slate-850 hover:border-indigo-500/35 transition-all cursor-pointer group relative overflow-hidden"
    >
      <div 
        className="relative flex justify-between items-center mb-2.5 transition-transform duration-300"
        style={{ transform: isHovered ? 'translateZ(25px)' : 'translateZ(0px)' }}
      >
        <div className="flex items-center space-x-2">
          <span className={`w-2.5 h-2.5 rounded-full ${catInfo.color}`} />
          <span className="font-extrabold text-slate-200 text-sm tracking-tight group-hover:text-indigo-400 transition-colors">
            {skill.name}
          </span>
        </div>
        <span className="text-xs font-mono font-bold text-indigo-400 bg-indigo-950/60 border border-indigo-900/40 px-2 py-0.5 rounded">
          {skill.level}%
        </span>
      </div>

      {/* Progress Bar background with slightly deep inset */}
      <div 
        className="w-full bg-slate-950 h-2 rounded-full overflow-hidden transition-transform duration-350"
        style={{ transform: isHovered ? 'translateZ(15px)' : 'translateZ(0px)' }}
      >
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${skill.level}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="bg-indigo-500 h-full rounded-full transition-all duration-500"
        />
      </div>
      
      <div 
        className="flex justify-between items-center mt-3 text-[10px] text-slate-500 font-mono tracking-wide transition-all duration-300"
        style={{ transform: isHovered ? 'translateZ(20px)' : 'translateZ(0px)' }}
      >
        <span className="capitalize">{skill.category}</span>
        <span>Level: {skill.level >= 90 ? 'Expert' : skill.level >= 80 ? 'Advanced' : 'Intermediate'}</span>
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [hoveredSkill, setHoveredSkill] = useState<Skill | null>(null);

  // Filter skills based on tab selection & search query
  const filteredSkills = SKILLS.filter((skill) => {
    const matchesCategory = selectedCategory === 'all' || skill.category === selectedCategory;
    const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Competency descriptors mapping for interactive popup/assessments
  const competencyMap: Record<string, string[]> = {
    'Python': ['Pandas & NumPy data manipulation', 'Automation scripts', 'Data visualizations with Matplotlib', 'OOP structures in Python 3.x'],
    'Java': ['Object Oriented structures', 'Multithreading and collection APIs', 'RestTemplate & Rest controllers', 'Data structure algorithms'],
    'React.js': ['Component lifecycle & custom hooks', 'State management (Redux/Context)', 'Tailwind integration', 'Responsive layout engineering'],
    'Spring Boot': ['Spring Web, Spring MVC frameworks', 'REST API request/response mapping', 'Hibernate/JPA relational binders', 'Auth token integrations'],
    'Supabase': ['Relational schema setup', 'PostgreSQL trigger variables', 'Real-time database sync', 'Supabase social/OTP authentication'],
    'RESTful APIs': ['HTTP verb alignment (GET, POST, PUT, DELETE)', 'Sleek JSON payload structuring', 'Status code conventions', 'Custom route mapping'],
    'Data Structures': ['Linked lists, tree traversing', 'Hashing and graph concepts', 'Stack and queue optimization', 'Memory efficient structuring'],
    'Algorithms': ['Symmetric sorting & searching rules', 'Greedy & dynamic resolution techniques', 'Time-complexity (Big O) auditing', 'Binary array matching'],
    'Cisco Packet Tracer': ['VLAN routing and subnet separation', 'IP address allocation strategies', 'Switch and secure static route configs', 'Multi-level firewall simulations'],
    'Object-Oriented Programming (OOP)': ['Solid inheritance, interfaces, abstractions', 'Polymorphism dynamic routing', 'Encapsulation boundaries', 'SOLID architectural design conventions'],
    'Computer Networks': ['TCP/IP model validation layers', 'DNS, DHCP, HTTP custom protocols', 'Network subnets and frame analysis', 'CCNA standard secure routings']
  };

  const categories = Object.keys(CATEGORY_MAP) as Array<keyof typeof CATEGORY_MAP>;

  return (
    <section id="skills" className="py-20 bg-slate-950 relative border-t border-slate-900/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-indigo-950/60 text-indigo-300 border border-indigo-500/25 rounded-full text-xs font-bold font-mono">
            <Cpu size={12} />
            <span>EXPERT CAPABILITIES</span>
          </div>
          <h2 id="skills-section-heading" className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Comprehensive <span className="text-indigo-400">Technical Arsenal</span>
          </h2>
          <p className="text-slate-400 leading-relaxed text-sm sm:text-base">
            Bridging robust full-stack software development with analytical, data-driven science capabilities.
          </p>
        </div>

        {/* Toolbar: Search & Filter Tabs */}
        <div className="space-y-6 mb-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-900 pb-6">
            
            {/* Filter Tabs */}
            <div id="skills-category-tabs" className="flex flex-wrap gap-2">
              {categories.map((catKey) => {
                const isSelected = selectedCategory === catKey;
                const Icon = CATEGORY_MAP[catKey].icon;
                return (
                  <button
                    id={`skill-tab-${catKey}`}
                    key={catKey}
                    onClick={() => setSelectedCategory(catKey)}
                    className={`flex items-center space-x-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-full transition-all ${
                      isSelected
                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                        : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
                    }`}
                  >
                    <Icon size={14} />
                    <span>{CATEGORY_MAP[catKey].label}</span>
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative min-w-[260px]">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                id="skill-search-input"
                type="text"
                placeholder="Search technical skills..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-xl text-sm border border-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-slate-900 text-slate-100 placeholder:text-slate-500"
              />
            </div>
          </div>
        </div>

        {/* Bento Board Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Grid: Skills Bars (Left/Center) */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredSkills.map((skill) => {
                const catInfo = CATEGORY_MAP[skill.category as keyof typeof CATEGORY_MAP] || CATEGORY_MAP.all;
                return (
                  <SkillCard
                    key={skill.name}
                    skill={skill}
                    catInfo={catInfo}
                    onHover={() => setHoveredSkill(skill)}
                  />
                );
              })}
            </AnimatePresence>
            
            {filteredSkills.length === 0 && (
              <div id="no-skills-found" className="col-span-2 text-center py-12 text-slate-500 font-medium">
                No technical skill match your search criteria.
              </div>
            )}
          </div>

          {/* Interactive Core Panel: Sandbox Skill Assessor (Right Panel) */}
          <div className="lg:col-span-4 sticky top-24">
            <div id="skills-assessor-panel" className="bg-gradient-to-br from-indigo-950 to-slate-900 text-white rounded-2xl border border-slate-800 shadow-2xl overflow-hidden p-6 space-y-6">
              
              <div className="flex items-center space-x-2">
                <Sparkles size={16} className="text-indigo-300" />
                <h3 className="font-mono text-xs uppercase font-bold text-indigo-300 tracking-wider">
                  Skill Proficiency Analyzer
                </h3>
              </div>

              {hoveredSkill ? (
                <div id="selected-skill-analyzer" className="space-y-6">
                  <div>
                    <h4 className="text-xl font-extrabold text-white tracking-tight">{hoveredSkill.name}</h4>
                    <span className="text-xs bg-indigo-500/20 text-indigo-300 font-mono px-2 py-0.5 rounded border border-indigo-500/10 inline-block mt-1">
                      Category: {hoveredSkill.category.toUpperCase()}
                    </span>
                  </div>

                  {/* Level gauge visualization */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-slate-400">Mastery Rating:</span>
                      <span className="text-indigo-300 font-bold">{hoveredSkill.level}%</span>
                    </div>
                    <div className="relative h-4 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                      <div
                        style={{ width: `${hoveredSkill.level}%` }}
                        className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                      />
                    </div>
                  </div>

                  {/* Competencies checklist */}
                  <div className="space-y-3">
                    <h5 className="text-xs font-mono font-bold text-indigo-300 tracking-wider uppercase border-b border-slate-800 pb-1.5">
                      Expertise Breakdown
                    </h5>
                    <ul className="space-y-2">
                      {(competencyMap[hoveredSkill.name] || [
                        'Competent core application building principles.',
                        'Clean architectural practices and robust debugging.',
                        'Familiarity with industry production patterns.',
                        'Rigorous analysis and documentation workflows.'
                      ]).map((item, idx) => (
                        <li key={idx} className="flex items-start text-xs text-slate-300 leading-relaxed">
                          <CheckCircle2 size={13} className="text-indigo-400 mt-0.5 mr-2 shrink-0 animate-pulse" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="text-[11px] text-slate-400 italic">
                    *Derived from academic projects and official accredited validations.
                  </p>
                </div>
              ) : (
                <div id="skill-assessor-placeholder" className="text-center py-12 space-y-4">
                  <div className="h-10 w-10 bg-indigo-500/10 rounded-full flex items-center justify-center text-indigo-300 mx-auto border border-indigo-500/15">
                    <Code size={18} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-200">Hover any technical skill</h4>
                    <p className="text-xs text-slate-400 max-w-[200px] mx-auto mt-1 leading-relaxed">
                      Select or hover skills in the left grid to generate live capability checks!
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
