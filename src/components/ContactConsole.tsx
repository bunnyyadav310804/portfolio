import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data';
import { Mail, Phone, Linkedin, Send, MessageSquare, ShieldCheck, UserCheck, Check, CornerDownRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SavedMessage {
  name: string;
  email: string;
  text: string;
  date: string;
}

export default function ContactConsole() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [messageText, setMessageText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [savedMessages, setSavedMessages] = useState<SavedMessage[]>([]);

  // Recruiting bot mock Q&Ans
  const [aiResponse, setAiResponse] = useState<string>(
    "Hi there! I'm Bunny's Virtual Recruiting Assistant. Feel free to click any of the quick-profile questions below to scan my professional traits!"
  );
  const [isBotTyping, setIsBotTyping] = useState(false);

  const botFaqs = [
    {
      q: 'Core Backend stack?',
      a: "Bunny is highly expert in enterprise Java development. His primary backend framework is Spring Boot combined with Spring MVC, Hibernate JPA ORM, and REST API mapping rules, integrated alongside Supabase or PostgreSQL databases.",
    },
    {
      q: 'Details on official Patent application?',
      a: "His officially registered utility patent (No: #202541070213) covers 'AU BUS DIGI PAY'—a distributed transport management payment system. It covers real-time seat vacancy sensors, ticketing barcodes, and secure student wallet transactions.",
    },
    {
      q: 'Current graduation & internships?',
      a: "Bunny is currently pursuing his B.Tech in CSE (Data Science) @ Anurag University (graduating class of 2027) with an excellent CGPA of 8.91/10. He is fully available for full-stack, backend, or data science internship briefs!",
    },
    {
      q: 'Cisco networking credentials?',
      a: "Bunny is Cisco-verified, holding 3 key CCNA certifications: CCNA: Introduction to Networks, Switching & Routing, Enterprise Networks & Security, alongside Networking Essentials and Packet Tracer expertise.",
    }
  ];

  const handleBotQuery = (faq: typeof botFaqs[0]) => {
    setIsBotTyping(true);
    setAiResponse('Scanning Resume Database...');
    setTimeout(() => {
      setAiResponse(faq.a);
      setIsBotTyping(false);
    }, 500);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !messageText) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const newMessage: SavedMessage = {
        name,
        email,
        text: messageText,
        date: new Date().toLocaleTimeString(),
      };
      setSavedMessages([newMessage, ...savedMessages]);
      setName('');
      setEmail('');
      setMessageText('');
      setIsSubmitting(false);
      setIsDone(true);
      setTimeout(() => setIsDone(false), 4000);
    }, 1000);
  };  return (
    <section id="contact" className="py-20 bg-slate-950 relative border-t border-slate-900/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div id="contact-header" className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-indigo-950/60 text-indigo-300 border border-indigo-500/25 rounded-full text-xs font-bold font-mono">
            <Mail size={12} />
            <span>DISCUSS ROLES</span>
          </div>
          <h2 id="contact-section-heading" className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Initiate <span className="text-indigo-400">Secure Contact</span>
          </h2>
          <p className="text-slate-400 leading-relaxed text-sm sm:text-base">
            Have an open software or data science position? Connect directly via secure mail or interrogate my quick-profile bot.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left panel: Info & AI Recruiter Assistant bot */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Direct Coordinates */}
            <div id="contact-coordinates" className="bg-slate-900 p-6 rounded-2xl border border-slate-850 shadow-2xl space-y-4">
              <h3 className="font-extrabold text-slate-100 text-base">Direct Channels</h3>
              
              <div className="space-y-3 text-sm">
                <a
                  id="direct-channel-email"
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-center space-x-3 p-3 bg-slate-950 border border-slate-850 rounded-xl hover:border-indigo-500/30 transition-colors"
                >
                  <div className="h-9 w-9 rounded-lg bg-indigo-950/60 border border-indigo-900/40 text-indigo-300 flex items-center justify-center font-bold">
                    <Mail size={16} />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block font-semibold uppercase tracking-wider">EMAIL ADDRESS</span>
                    <span className="font-bold text-slate-200 text-xs sm:text-sm">{PERSONAL_INFO.email}</span>
                  </div>
                </a>

                <a
                  id="direct-channel-phone"
                  href={`tel:${PERSONAL_INFO.phone}`}
                  className="flex items-center space-x-3 p-3 bg-slate-950 border border-slate-850 rounded-xl hover:border-indigo-500/30 transition-colors"
                >
                  <div className="h-9 w-9 rounded-lg bg-emerald-950/60 border border-emerald-900/40 text-emerald-400 flex items-center justify-center font-bold">
                    <Phone size={16} />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block font-semibold uppercase tracking-wider">TELEPHONE CELL</span>
                    <span className="font-bold text-slate-200 text-xs sm:text-sm">{PERSONAL_INFO.phone}</span>
                  </div>
                </a>

                <a
                  id="direct-channel-linkedin"
                  href={PERSONAL_INFO.linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 p-3 bg-slate-950 border border-slate-850 rounded-xl hover:border-indigo-500/30 transition-colors"
                >
                  <div className="h-9 w-9 rounded-lg bg-sky-950/60 border border-sky-900/40 text-sky-400 flex items-center justify-center font-bold">
                    <Linkedin size={16} />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block font-semibold uppercase tracking-wider">LINKEDIN PROFILE</span>
                    <span className="font-bold text-slate-200 text-xs sm:text-sm">kolakani-bunny</span>
                  </div>
                </a>
              </div>
            </div>

            {/* AI Recruitment bot panel */}
            <div id="ai-recruiter-chat-console" className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
              <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                <span className="h-2 w-2 rounded-full bg-indigo-400 animate-pulse" />
                <MessageSquare size={16} className="text-indigo-300" />
                <h4 className="font-mono text-xs font-bold text-indigo-300 uppercase tracking-widest">
                  Bunny Recruiting Bot v1.2
                </h4>
              </div>

              {/* Bot response dialogue */}
              <div className="p-3 bg-indigo-950/50 rounded-xl border border-white/5 space-y-1.5 min-h-[100px]">
                <div className="flex items-center gap-1.5 text-[9px] font-mono text-indigo-300">
                  <Sparkles size={10} className="animate-spin text-purple-400" />
                  <span>ASSISTANT: RESPONDING STATS</span>
                </div>
                <p className={`text-xs text-slate-200 leading-relaxed font-mono ${isBotTyping ? 'animate-pulse' : ''}`}>
                  {aiResponse}
                </p>
              </div>

              {/* Bot selection FAQs */}
              <div className="space-y-1">
                <span className="text-[9px] font-mono text-slate-400 uppercase font-bold tracking-wider block mb-1">
                  Click to Ask Recruiting Bot:
                </span>
                <div className="flex flex-col gap-1.5">
                  {botFaqs.map((faq) => (
                    <button
                      id={`bot-faq-btn-${faq.q.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                      key={faq.q}
                      onClick={() => handleBotQuery(faq)}
                      className="text-left py-1.5 px-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 hover:border-indigo-500/20 text-[10px] sm:text-xs font-mono text-slate-300 transition-all flex items-center space-x-1"
                    >
                      <CornerDownRight size={10} className="text-indigo-400 shrink-0" />
                      <span className="truncate">{faq.q}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* Right panel: Digital inquiry routing form */}
          <div className="lg:col-span-7">
            <div id="contact-routing-form" className="bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-850 shadow-2xl space-y-6">
              <div className="space-y-1">
                <h3 className="font-extrabold text-slate-100 text-lg sm:text-xl">Send Secure Telegram</h3>
                <p className="text-slate-400 text-xs sm:text-sm">
                  Submitting this triggers standard portfolio confirmation hooks instantly.
                </p>
              </div>

              <form onSubmit={handleSendMessage} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-455 text-slate-400 text-xs font-semibold uppercase mb-1.5">Full Name</label>
                    <input
                      id="contact-name-input"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-800 bg-slate-950 text-slate-100 text-sm focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                      placeholder="Jane Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-455 text-slate-400 text-xs font-semibold uppercase mb-1.5">Email Address</label>
                    <input
                      id="contact-email-input"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-800 bg-slate-950 text-slate-100 text-sm focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                      placeholder="jane@company.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-455 text-slate-400 text-xs font-semibold uppercase mb-1.5">Inquiry / Brief Message</label>
                  <textarea
                    id="contact-message-input"
                    rows={4}
                    required
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-800 bg-slate-950 text-slate-100 text-sm focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none"
                    placeholder="We represent an enterprise software team looking for active full-stack interns..."
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-4 items-center justify-between pt-2">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <ShieldCheck size={14} className="text-emerald-500" />
                    <span>Privacy secured. Logs saved client-side.</span>
                  </div>

                  <button
                    id="contact-form-submit-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 disabled:bg-indigo-400 rounded-xl transition-all shadow-lg shadow-indigo-600/15"
                  >
                    {isSubmitting ? (
                      <span>Sending Telegram...</span>
                    ) : (
                      <>
                        <Send size={14} className="mr-2" />
                        <span>Route Inquiry</span>
                      </>
                    )}
                  </button>
                </div>
              </form>

              {/* Success notifications */}
              <AnimatePresence>
                {isDone && (
                  <motion.div
                    id="contact-success-notification"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-4 bg-emerald-950/40 border border-emerald-500/20 rounded-xl text-emerald-300 text-xs flex items-start gap-2"
                  >
                    <Check size={16} className="text-emerald-555 text-emerald-400 mt-0.5 shrink-0" />
                    <div>
                      <h4 className="font-bold text-white">Transmission Dispatched Successfully!</h4>
                      <p className="mt-0.5 text-slate-300">Thank you! Your simulated enquiry record was written to the console memory block successfully.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Saved items list */}
              {savedMessages.length > 0 && (
                <div id="contact-local-messages-log" className="pt-4 border-t border-slate-800 space-y-2">
                  <span className="text-[10px] font-mono text-slate-550 text-slate-500 uppercase font-bold tracking-wider block">
                    Saved Submission Logs ({savedMessages.length}):
                  </span>
                  <div className="space-y-1.5 max-h-[140px] overflow-y-auto">
                    {savedMessages.map((msg, idx) => (
                      <div key={idx} className="p-3 bg-slate-950 border border-slate-850 rounded-xl text-xs space-y-1 font-mono text-slate-300">
                        <div className="flex justify-between font-bold text-slate-200">
                          <span>{msg.name} ({msg.email})</span>
                          <span className="text-slate-500 font-normal">{msg.date}</span>
                        </div>
                        <p className="text-slate-400 leading-relaxed font-mono text-[11px] italic">"{msg.text}"</p>
                      </div>
                    ))}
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
