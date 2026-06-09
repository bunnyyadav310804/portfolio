import React from 'react';
import { X, Mail, Phone, ExternalLink, Printer, Download, Award, Briefcase, GraduationCap, Code } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PERSONAL_INFO, PROJECTS, EDUCATION, CERTIFICATIONS, ACHIEVEMENTS } from '../data';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const handlePrint = () => {
    // Open print view of the resume sheet
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="resume-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 bg-slate-950/90 backdrop-blur-md overflow-hidden">
          {/* Main Modal Panel */}
          <motion.div
            id="resume-modal-container"
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ type: 'spring', damping: 25, stiffness: 180 }}
            className="relative flex flex-col w-full h-full sm:h-[90vh] max-w-4xl bg-slate-900 border-none sm:border border-slate-800 rounded-none sm:rounded-2xl shadow-2xl overflow-hidden print:p-0 print:border-none print:shadow-none print:bg-white"
          >
            {/* Modal Control Header (hidden on print) */}
            <div id="resume-modal-header" className="flex items-center justify-between px-6 py-4 bg-slate-950 border-b border-slate-800 print:hidden shrink-0">
              <div className="flex items-center space-x-2">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <h2 className="text-sm font-mono font-bold text-slate-300">INTERACTIVE_RESUME_VIEWER.dll</h2>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  id="print-resume-tab-btn"
                  onClick={handlePrint}
                  className="inline-flex items-center justify-center p-2 text-xs font-bold text-slate-350 hover:text-white bg-slate-900 border border-slate-800 rounded-lg hover:border-indigo-500/25 transition-all"
                  title="Print Resume or Save as PDF"
                >
                  <Printer size={15} className="mr-1.5" />
                  <span>Print / PDF</span>
                </button>
                <a
                  id="download-resume-tab-btn"
                  href="/Kolakani_Bunny_Resume.pdf"
                  download="Kolakani_Bunny_Resume.pdf"
                  className="inline-flex items-center justify-center px-3 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 rounded-lg shadow-md shadow-indigo-600/10 transition-all pointer-events-auto"
                >
                  <Download size={14} className="mr-1.5" />
                  <span>Download File</span>
                </a>
                <button
                  id="close-resume-modal-btn"
                  onClick={onClose}
                  className="p-2 text-slate-400 hover:text-white bg-slate-900 hover:bg-slate-800 rounded-lg border border-slate-800 transition-colors shrink-0"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Resume Sheet Body (Scollable Container) */}
            <div 
              id="resume-printable-sheet" 
              className="flex-grow overflow-y-auto p-6 sm:p-10 bg-white text-slate-800 select-text leading-normal font-sans tracking-normal select-none print:overflow-visible print:p-0 print:m-0"
            >
              {/* PRINT STYLE LINK - Injected for pristine rendering when system print is called */}
              <style>{`
                @media print {
                  body * {
                    visibility: hidden;
                    background: white !important;
                    color: black !important;
                  }
                  #resume-printable-sheet, #resume-printable-sheet * {
                    visibility: visible;
                  }
                  #resume-printable-sheet {
                    position: absolute;
                    left: 0;
                    top: 0;
                    width: 100%;
                    padding: 0 !important;
                    margin: 0 !important;
                    box-shadow: none !important;
                    background: white !important;
                    color: #0c0a09 !important;
                  }
                  .print-divider {
                    border-color: #d6d3d1 !important;
                  }
                }
              `}</style>

              <div id="resume-sheet-content" className="max-w-3xl mx-auto space-y-7 text-slate-800 print:text-black">
                {/* Header Section */}
                <div className="text-center space-y-2 border-b-2 border-slate-900 pb-5 print:border-black">
                  <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-none uppercase">
                    {PERSONAL_INFO.name}
                  </h1>
                  <p className="text-sm font-semibold tracking-wide text-slate-600 uppercase">
                    Software Developer &mdash; {PERSONAL_INFO.specialization}
                  </p>
                  
                  {/* Coordinates Row */}
                  <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs font-medium text-slate-600 pt-1.5 font-mono">
                    <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:underline flex items-center gap-1">
                      <Mail size={12} />
                      {PERSONAL_INFO.email}
                    </a>
                    <span>&bull;</span>
                    <a href={`tel:${PERSONAL_INFO.phone}`} className="hover:underline flex items-center gap-1">
                      <Phone size={12} />
                      {PERSONAL_INFO.phone}
                    </a>
                    <span>&bull;</span>
                    <a href={PERSONAL_INFO.linkedIn} target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-1">
                      <ExternalLink size={12} />
                      LinkedIn
                    </a>
                    <span>&bull;</span>
                    <span>Hyderabad, India</span>
                  </div>
                </div>

                {/* Summary Segment */}
                <div className="space-y-2">
                  <h3 className="text-xs font-mono font-black uppercase tracking-wider text-indigo-700 bg-indigo-50 inline-block px-2 py-0.5 rounded print:text-black print:bg-stone-100 print:font-bold">
                    SUMMARY
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed text-justify">
                    {PERSONAL_INFO.summary}
                  </p>
                </div>

                {/* Technical Skills Segment */}
                <div className="space-y-3">
                  <h3 className="text-xs font-mono font-black uppercase tracking-wider text-indigo-700 bg-indigo-50 inline-block px-2 py-0.5 rounded print:text-black print:bg-stone-100 print:font-bold">
                    TECHNICAL SKILLS
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-[13px] text-slate-800">
                    <div className="flex items-start">
                      <span className="font-bold w-24 shrink-0 font-mono text-[11px] text-slate-500">Programming:</span>
                      <span>Python, Java, C, C++</span>
                    </div>
                    <div className="flex items-start">
                      <span className="font-bold w-24 shrink-0 font-mono text-[11px] text-slate-500">Frontend:</span>
                      <span>HTML5, CSS3, JavaScript, React.js</span>
                    </div>
                    <div className="flex items-start">
                      <span className="font-bold w-24 shrink-0 font-mono text-[11px] text-slate-500">Backend:</span>
                      <span>Spring Boot, REST APIs</span>
                    </div>
                    <div className="flex items-start">
                      <span className="font-bold w-24 shrink-0 font-mono text-[11px] text-slate-500">Database:</span>
                      <span>Supabase</span>
                    </div>
                    <div className="flex items-start col-span-1 sm:col-span-2">
                      <span className="font-bold w-24 shrink-0 font-mono text-[11px] text-slate-500">Tools:</span>
                      <span>Git, GitHub, VS Code</span>
                    </div>
                    <div className="flex items-start col-span-1 sm:col-span-2">
                      <span className="font-bold w-24 shrink-0 font-mono text-[11px] text-slate-500">Core Concepts:</span>
                      <span>Data Structures, Algorithms, OOP, Problem Solving, Computer Networks, Operating Systems</span>
                    </div>
                  </div>
                </div>

                {/* Relevant Coursework */}
                <div className="space-y-2">
                  <h3 className="text-xs font-mono font-black uppercase tracking-wider text-indigo-700 bg-indigo-50 inline-block px-2 py-0.5 rounded print:text-black print:bg-stone-100 print:font-bold">
                    RELEVANT COURSEWORK
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                    Data Structures and Algorithms, Object-Oriented Programming, Database Management Systems, Computer Networks, Operating Systems, Software Engineering, Web Development.
                  </p>
                </div>

                {/* Projects Section */}
                <div className="space-y-4">
                  <h3 className="text-xs font-mono font-black uppercase tracking-wider text-indigo-700 bg-indigo-50 inline-block px-2 py-0.5 rounded print:text-black print:bg-stone-100 print:font-bold">
                    PROJECTS
                  </h3>
                  
                  <div className="space-y-4 font-sans divide-y divide-slate-100 print:divide-stone-200">
                    {/* Project 1 */}
                    <div className="space-y-2 pt-1 font-sans">
                      <div className="flex justify-between items-start">
                        <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                          AU BUS DIGI PAY &ndash; <span className="font-normal text-slate-600 text-xs sm:text-sm italic">Digital Transport Management System</span>
                        </h4>
                        <a 
                          href="https://au-bus-digipay.vercel.app" 
                          target="_blank" 
                          rel="noreferrer" 
                          className="text-xs font-mono text-indigo-600 hover:text-indigo-800 hover:underline flex items-center gap-1 print:text-black shrink-0"
                        >
                          <span>Live Link</span>
                          <ExternalLink size={11} className="print:hidden" />
                        </a>
                      </div>
                      <ul className="list-disc list-inside space-y-1 text-xs sm:text-[13px] text-slate-700">
                        <li>Developed a full-stack web application for digital bus pass management and transport fee automation.</li>
                        <li>Built responsive dashboards using React.js and Spring Boot.</li>
                        <li>Implemented REST APIs for payments, route tracking, seat availability, and fee management.</li>
                        <li>Developed modules for bus routes, intermediate stops, driver information, and seat vacancy tracking.</li>
                        <li>Improved transport management efficiency through digital automation.</li>
                      </ul>
                    </div>

                    {/* Project 2 */}
                    <div className="space-y-2 pt-3">
                      <div className="flex justify-between items-start">
                        <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                          Education Work Path &ndash; <span className="font-normal text-slate-600 text-xs sm:text-sm italic">Career Guidance Platform</span>
                        </h4>
                        <a 
                          href="https://btechprepp.vercel.app" 
                          target="_blank" 
                          rel="noreferrer" 
                          className="text-xs font-mono text-indigo-600 hover:text-indigo-800 hover:underline flex items-center gap-1 print:text-black shrink-0"
                        >
                          <span>Live Link</span>
                          <ExternalLink size={11} className="print:hidden" />
                        </a>
                      </div>
                      <ul className="list-disc list-inside space-y-1 text-xs sm:text-[13px] text-slate-700">
                        <li>Developed a platform providing structured career roadmaps for B.Tech students.</li>
                        <li>Built using React.js and Supabase for authentication and data storage.</li>
                        <li>Enabled students to explore career opportunities and academic progression plans.</li>
                        <li>Designed a responsive interface for seamless navigation across career pathways.</li>
                      </ul>
                    </div>

                    {/* Project 3 */}
                    <div className="space-y-2 pt-3">
                      <div className="flex justify-between items-start">
                        <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                          CollegeSelect &ndash; <span className="font-normal text-slate-605 text-xs sm:text-sm italic text-slate-600">EAMCET College Recommendation Platform</span>
                        </h4>
                        <a 
                          href="https://collegeselectt.vercel.app" 
                          target="_blank" 
                          rel="noreferrer" 
                          className="text-xs font-mono text-indigo-600 hover:text-indigo-800 hover:underline flex items-center gap-1 print:text-black shrink-0"
                        >
                          <span>Live Link</span>
                          <ExternalLink size={11} className="print:hidden" />
                        </a>
                      </div>
                      <ul className="list-disc list-inside space-y-1 text-xs sm:text-[13px] text-slate-700">
                        <li>Developed a platform recommending colleges based on EAMCET rank, budget, and ratings.</li>
                        <li>Implemented filtering and comparison features for informed college selection.</li>
                        <li>Built a responsive interface for better user experience.</li>
                        <li>Helps students compare colleges based on affordability and quality metrics.</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Education section */}
                <div className="space-y-3">
                  <h3 className="text-xs font-mono font-black uppercase tracking-wider text-indigo-700 bg-indigo-50 inline-block px-2 py-0.5 rounded print:text-black print:bg-stone-100 print:font-bold">
                    EDUCATION
                  </h3>
                  
                  <div className="space-y-3 Divide-slate-100 font-sans">
                    {/* Anurag */}
                    <div className="flex justify-between items-start text-xs sm:text-[13px] font-sans">
                      <div>
                        <span className="font-bold text-slate-900 block text-sm">Anurag University</span>
                        <span className="text-slate-600">B.Tech in Computer Science and Engineering (Data Science)</span>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="font-mono text-slate-500 block text-[11px]">2023 &ndash; 2027</span>
                        <span className="font-bold text-indigo-750 font-sans text-xs">CGPA: 8.91 / 10</span>
                      </div>
                    </div>

                    {/* Sri Chaitanya */}
                    <div className="flex justify-between items-start text-xs sm:text-[13px] font-sans pt-1">
                      <div>
                        <span className="font-bold text-slate-900 block text-sm">Sri Chaitanya Junior Kalasala</span>
                        <span className="text-slate-600">Class XII (Senior Secondary School)</span>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="font-mono text-slate-500 block text-[11px]">2021 &ndash; 2023</span>
                        <span className="font-bold text-slate-800 font-sans text-sm">94.3 %</span>
                      </div>
                    </div>

                    {/* Vivekananda */}
                    <div className="flex justify-between items-start text-xs sm:text-[13px] font-sans pt-1">
                      <div>
                        <span className="font-bold text-slate-900 block text-sm">Vivekananda Vidyapeet High School</span>
                        <span className="text-slate-600">Class X</span>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="font-mono text-slate-500 block text-[11px]">2021</span>
                        <span className="font-bold text-slate-800 font-sans text-sm">CGPA: 10 / 10</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Patent & Certifications */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-1">
                  
                  {/* Patent Left */}
                  <div className="md:col-span-5 space-y-2">
                    <h3 className="text-xs font-mono font-black uppercase tracking-wider text-indigo-700 bg-indigo-50 inline-block px-2 py-0.5 rounded print:text-black print:bg-stone-100 print:font-bold">
                      ACHIEVEMENTS
                    </h3>
                    <div className="space-y-2 text-xs sm:text-[13px] text-slate-700">
                      <div>
                        <p className="font-bold text-slate-900">Patented Technology</p>
                        <p className="text-xs text-slate-500 font-mono">AU BUS DIGI PAY (No: 202541070213)</p>
                      </div>
                      <p className="text-[12px] text-slate-600 leading-relaxed italic">
                        Officially completed and registered utility patent for novel distributed college transit automatic ticketing.
                      </p>
                    </div>
                  </div>

                  {/* Certifications Right */}
                  <div className="md:col-span-7 space-y-2">
                    <h3 className="text-xs font-mono font-black uppercase tracking-wider text-indigo-700 bg-indigo-50 inline-block px-2 py-0.5 rounded print:text-black print:bg-stone-100 print:font-bold">
                      CERTIFICATIONS
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-1 gap-x-4 list-disc list-inside text-xs text-slate-700">
                      <li>CCNA: Intro to Networks</li>
                      <li>CCNA: Switching, Routing & Wireless</li>
                      <li>CCNA: Enterprise Net, Sec & Auto</li>
                      <li>Python Essentials (1 & 2)</li>
                      <li>Introduction to Data Science</li>
                      <li>Introduction to Modern AI</li>
                      <li>Apply AI: Customer Reviews</li>
                      <li>Networking Essentials</li>
                      <li>Cisco Packet Tracer basics</li>
                    </ul>
                  </div>

                </div>

              </div>
            </div>
            
            {/* Modal Bottom Print Alert Row (hidden on print) */}
            <div className="px-6 py-3 bg-slate-950 border-t border-slate-850 flex items-center justify-between text-[11px] font-mono text-slate-500 print:hidden shrink-0">
              <span>* Press Print / PDF to save directly to disk with proper formatting</span>
              <span>KOLAKANI_BUNNY_CV &bull; VERIFIED</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
