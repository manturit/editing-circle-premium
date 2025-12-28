import React, { useRef, useEffect } from 'react';
import { ScrollReveal } from './ScrollReveal';
import { Layout, Video, Eye, Cpu, Zap, Briefcase, CheckCircle2 } from 'lucide-react';

/* --- Interactive Visual Components (Phase 1: Alive Idle | Phase 2: Hover Action) --- */

const VisualFoundation = () => (
  <div className="w-full h-full min-h-[240px] flex items-center justify-center relative bg-blue-900/5 rounded-2xl overflow-hidden border border-blue-500/10 shadow-inner">
    <div className="absolute inset-0 bg-grid-white/[0.05]" />
    
    {/* Container floats endlessly in Idle state */}
    <div className="relative w-32 h-32 animate-float">
       
       {/* Left Block - Idle: Static/Pulse | Hover: Moves Left & Rotates */}
       <div className="absolute bottom-4 left-2 w-12 h-12 bg-blue-600 rounded-xl opacity-90 shadow-lg transition-all duration-700 ease-out group-hover:-translate-x-8 group-hover:rotate-[-15deg] group-hover:bg-blue-500">
          <div className="w-full h-full border-t border-l border-white/20 rounded-xl"></div>
       </div>

       {/* Right Block - Idle: Static/Pulse | Hover: Moves Right & Rotates */}
       <div className="absolute bottom-4 right-2 w-12 h-12 bg-blue-500 rounded-xl opacity-90 shadow-lg transition-all duration-700 ease-out group-hover:translate-x-8 group-hover:rotate-[15deg] group-hover:bg-blue-400">
          <div className="w-full h-full border-t border-l border-white/20 rounded-xl"></div>
       </div>

       {/* Top Center Block - Idle: Static | Hover: Explodes Upward & Scales */}
       <div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-14 h-14 bg-blue-400 border-2 border-white/20 rounded-xl z-10 shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all duration-700 cubic-bezier(0.34, 1.56, 0.64, 1) group-hover:-translate-y-8 group-hover:scale-110 group-hover:shadow-[0_0_40px_rgba(59,130,246,0.6)] flex items-center justify-center">
          <Layout className="w-6 h-6 text-white opacity-80" />
       </div>
    </div>
  </div>
);

const VisualPremiere = () => (
  <div className="w-full h-full min-h-[240px] flex flex-col justify-center px-8 bg-purple-900/5 rounded-2xl overflow-hidden border border-purple-500/10 relative shadow-inner">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-900/10 to-transparent opacity-50" />
    
    {/* Tracks - Idle: Pulse Opacity */}
    <div className="space-y-4 relative z-10">
      <div className="h-4 w-full bg-slate-800 rounded-md overflow-hidden border border-slate-700/50 relative">
         <div className="absolute top-0 left-0 h-full w-[40%] bg-purple-600/40 rounded-r-md animate-pulse"></div>
      </div>
      <div className="h-4 w-full bg-slate-800 rounded-md overflow-hidden border border-slate-700/50 relative">
         <div className="absolute top-0 right-0 h-full w-[55%] bg-purple-500/40 rounded-l-md animate-pulse animation-delay-500"></div>
      </div>
      <div className="h-4 w-full bg-slate-800 rounded-md overflow-hidden border border-slate-700/50 relative">
         <div className="absolute top-0 left-[20%] h-full w-[30%] bg-purple-400/30 rounded-md animate-pulse animation-delay-1000"></div>
      </div>
    </div>

    {/* Playhead - Idle: Sits at 10% | Hover: Scans to 90% | Leave: Rewinds smoothly */}
    <div className="absolute top-0 bottom-0 w-0.5 bg-red-500 z-20 shadow-[0_0_15px_rgba(239,68,68,0.6)] left-[10%] transition-all duration-[2000ms] ease-in-out group-hover:left-[90%]">
        <div className="absolute top-0 -left-2 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[10px] border-t-red-500 drop-shadow-md"></div>
        {/* Scrubber Line Glow */}
        <div className="absolute top-0 bottom-0 -left-4 w-8 bg-red-500/5 blur-sm"></div>
    </div>
  </div>
);

const VisualPsychology = () => (
  <div className="w-full h-full min-h-[240px] flex items-center justify-center bg-pink-900/5 rounded-2xl overflow-hidden border border-pink-500/10 shadow-inner relative">
    {/* Center Eye - Idle: Floats gently */}
    <div className="relative z-20 animate-float">
       <div className="w-14 h-14 bg-pink-500 rounded-full shadow-[0_0_30px_rgba(236,72,153,0.5)] flex items-center justify-center border border-white/20 relative overflow-hidden group-hover:scale-90 transition-transform duration-500">
          <Eye className="w-7 h-7 text-white relative z-10" />
          <div className="absolute inset-0 bg-gradient-to-tr from-pink-600 to-pink-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
       </div>
    </div>

    {/* Ripples - Idle: Small breath | Hover: Expands outward & fades (Ping effect) */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
        <div className="w-20 h-20 rounded-full border border-pink-500/30 opacity-40 transition-all duration-700 ease-out group-hover:scale-[3] group-hover:opacity-0 group-hover:border-pink-400"></div>
    </div>
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
        <div className="w-20 h-20 rounded-full border border-pink-500/20 opacity-60 transition-all duration-1000 ease-out delay-75 group-hover:scale-[4.5] group-hover:opacity-0 group-hover:border-pink-400"></div>
    </div>
    
    {/* Focus Reticle - Idle: Invisible | Hover: Appears & Rotates */}
    <div className="absolute inset-0 flex items-center justify-center opacity-0 scale-50 rotate-45 group-hover:opacity-100 group-hover:scale-100 group-hover:rotate-0 transition-all duration-700 ease-out">
        <div className="w-48 h-48 border border-dashed border-pink-500/30 rounded-full animate-[spin_10s_linear_infinite]"></div>
    </div>
  </div>
);

const VisualAE = () => (
  <div className="w-full h-full min-h-[240px] flex items-center justify-center bg-indigo-900/5 rounded-2xl overflow-hidden border border-indigo-500/10 relative shadow-inner">
      <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(68,56,202,0.05)_50%,transparent_75%,transparent_100%)] bg-[length:20px_20px]" />
      
      {/* Path Line - Idle: Faint | Hover: Brightens */}
      <svg className="w-full h-32 absolute opacity-20 group-hover:opacity-50 transition-opacity duration-700" viewBox="0 0 200 100" fill="none">
          <path d="M 20 50 C 60 10, 140 90, 180 50" stroke="#6366f1" strokeWidth="2" strokeDasharray="6 6" />
      </svg>
      
      {/* Moving Object - Idle: Floats at Start | Hover: Travels Path to End | Leave: Reverses Path */}
      {/* Using a wrapper for the float animation, and inner div for the transition */}
      <div className="absolute left-[10%] top-1/2 -translate-y-1/2 animate-float">
          <div className="w-12 h-12 bg-indigo-600 rounded-xl shadow-lg border border-indigo-400/30 flex items-center justify-center z-10 transition-all duration-[1200ms] cubic-bezier(0.45, 0, 0.55, 1) group-hover:translate-x-[240%] group-hover:rotate-[360deg] group-hover:bg-indigo-500 group-hover:scale-110">
             <Cpu className="w-6 h-6 text-white" />
          </div>
      </div>
      
      {/* Keyframes - Idle: Dim | Hover: Light up in sequence */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-12">
          <div className="w-2.5 h-2.5 bg-indigo-900 rounded-full border border-indigo-500/50 transition-colors duration-300 group-hover:bg-indigo-400 group-hover:shadow-[0_0_10px_#6366f1]"></div>
          <div className="w-2.5 h-2.5 bg-indigo-900 rounded-full border border-indigo-500/50 transition-colors duration-300 delay-300 group-hover:bg-indigo-400 group-hover:shadow-[0_0_10px_#6366f1]"></div>
          <div className="w-2.5 h-2.5 bg-indigo-900 rounded-full border border-indigo-500/50 transition-colors duration-300 delay-700 group-hover:bg-indigo-400 group-hover:shadow-[0_0_10px_#6366f1]"></div>
      </div>
  </div>
);

const VisualSound = () => (
  <div className="w-full h-full min-h-[240px] flex items-center justify-center gap-1.5 bg-yellow-900/5 rounded-2xl overflow-hidden border border-yellow-500/10 shadow-inner relative">
      {/* Bars - Idle: Small pulse (Alive) | Hover: Grow to full height (Action) */}
      {[0.4, 0.7, 0.3, 0.9, 0.5, 0.8, 0.4].map((h, i) => (
          <div key={i} className="relative flex flex-col justify-end h-32 w-4 group/bar">
             <div 
                className="w-full bg-gradient-to-t from-yellow-600 to-yellow-400 rounded-t-sm shadow-[0_0_15px_rgba(234,179,8,0.2)] transition-all duration-500 ease-out group-hover:shadow-[0_0_25px_rgba(234,179,8,0.5)]"
                style={{ 
                    height: '25%', // Default Idle Height
                    transitionDelay: `${i * 50}ms`
                }}
             >
                {/* The "Action" Height applied via inline style on hover would require JS state or complex CSS. 
                    Let's use Tailwind arbitrary values with group-hover. 
                    Note: Since we map, we can't easily put dynamic class names for height.
                    Instead, we will use a transform scale-y approach or fixed classes if heights were static.
                    Here we use a trick: the child div has h-full, the parent constrains it.
                 */}
             </div>
             {/* We need to apply the hover effect using style injection or specific classes. 
                 Let's rewrite the inner div to respond to the parent group. */}
             <style>{`
                .group:hover .bar-${i} {
                    height: ${h * 100}% !important;
                }
                .bar-${i} {
                    animation: pulse-low 2s infinite ease-in-out ${i * 0.2}s;
                }
                @keyframes pulse-low {
                    0%, 100% { opacity: 0.8; transform: scaleY(1); }
                    50% { opacity: 1; transform: scaleY(1.1); }
                }
             `}</style>
             <div className={`bar-${i} w-full bg-gradient-to-t from-yellow-600 to-yellow-400 rounded-t-sm absolute bottom-0 transition-all duration-500 ease-out h-[25%]`}></div>
          </div>
      ))}
  </div>
);

const VisualClient = () => (
  <div className="w-full h-full min-h-[240px] flex items-center justify-center bg-green-900/5 rounded-2xl overflow-hidden border border-green-500/10 relative shadow-inner">
      {/* Contract Paper - Idle: Floats | Hover: Tilts & Scales */}
      <div className="relative z-10 animate-float">
          <div className="w-24 h-32 bg-slate-800 border border-slate-600 rounded-xl p-3 shadow-2xl transition-all duration-500 group-hover:-rotate-6 group-hover:scale-105 group-hover:border-green-500/50">
            <div className="w-full h-2 bg-slate-700 rounded mb-2"></div>
            <div className="w-[70%] h-2 bg-slate-700 rounded mb-2"></div>
            <div className="w-[90%] h-2 bg-slate-700 rounded mb-2"></div>
            <div className="w-[60%] h-2 bg-slate-700 rounded mb-2"></div>
            
            <div className="absolute bottom-4 right-4">
                <div className="bg-green-500 rounded-full p-1 shadow-lg scale-0 opacity-0 transition-all duration-500 delay-100 group-hover:scale-100 group-hover:opacity-100">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                </div>
            </div>
          </div>
      </div>
      
      {/* Money - Idle: Hidden/Top | Hover: Falls down (Action) | Leave: Retracts up (Reverse) */}
      <div className="absolute top-10 left-10 opacity-0 -translate-y-10 transition-all duration-700 ease-out group-hover:translate-y-0 group-hover:opacity-100">
          <span className="text-green-500 font-bold text-xl">$</span>
      </div>
      <div className="absolute top-6 right-12 opacity-0 -translate-y-8 transition-all duration-700 ease-out delay-100 group-hover:translate-y-0 group-hover:opacity-100">
          <span className="text-green-400 font-bold text-lg">$</span>
      </div>
      <div className="absolute bottom-12 left-8 opacity-0 translate-y-4 transition-all duration-700 ease-out delay-200 group-hover:-translate-y-2 group-hover:opacity-100">
          <span className="text-green-600 font-bold text-2xl">$</span>
      </div>
  </div>
);

/* --- Main Component --- */

const modules = [
  {
    icon: Layout,
    title: "1. The Foundation",
    subtitle: "What Makes Editors Rich vs. Broke",
    desc: "Understand what separates a money-making editor from a broke editor — spoiler alert: it’s not your transitions or plugins. You’ll discover why most Indian editors stay stuck and how I started earning without any degree, fancy gear, or connections.",
    color: "text-blue-400",
    visual: VisualFoundation
  },
  {
    icon: Video,
    title: "2. Premiere Pro Masterclass",
    subtitle: "From Basics to Pro Workflow",
    desc: "We’ll clear all your tool-related doubts and master the workflow that saves hours on every client project. You’ll learn how to edit high-quality, engaging videos — even without After Effects — by using smart workflow tricks and creative shortcuts that multiply your speed.",
    color: "text-purple-400",
    visual: VisualPremiere
  },
  {
    icon: Eye,
    title: "3. Visual & Music Fundamentals",
    subtitle: "Rhythm, Storytelling & Emotion",
    desc: "The internet is full of tutorials — but what you actually lack are fundamentals. Here, you’ll learn how to build a strong visual sense, match rhythm with storytelling, and use music to make your edits emotionally powerful — the kind of videos clients feel instead of just watching.",
    color: "text-pink-400",
    visual: VisualPsychology
  },
  {
    icon: Cpu,
    title: "4. After Effects Masterclass",
    subtitle: "Cinematic Animations Without The Crash",
    desc: "You’ll learn how to create clean, cinematic animations for your client videos — without crashing your system 100 times. I’ll show you my exact animation planning process, and how I’ve edited ₹40K videos using nothing more than a 1650 GPU laptop.",
    color: "text-indigo-400",
    visual: VisualAE
  },
  {
    icon: Zap,
    title: "5. Advanced Animation and Sound Design",
    subtitle: "The Secret to Premium Rates",
    desc: "This is the secret behind my ability to deliver ₹16K projects in just 2 days. It's not magic — it’s sound design. You’ll learn how to use sound to elevate even basic animations, giving your videos a premium feel that clients instantly notice (and pay more for).",
    color: "text-yellow-400",
    visual: VisualSound
  },
  {
    icon: Briefcase,
    title: "6. Portfolio Building & Client Acquisition",
    subtitle: "Turn Skills Into Income",
    desc: "Finally, you’ll learn how to turn your skills into income — how to close your first client even without a portfolio. How to build a Portfolio That Pays — one that attracts clients on its own. How to turn one happy client into a chain of referrals that doubles your income.",
    color: "text-green-400",
    visual: VisualClient
  }
];

export const Curriculum: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const desktopLineRef = useRef<HTMLDivElement>(null);
  const mobileLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      
      // We want the line to draw as the user scrolls through the container.
      // The drawing "head" is at the center of the viewport.
      
      // Calculate how far the top of the container is from the center of the viewport.
      // If rect.top == viewportHeight / 2, we are at 0%
      // If rect.bottom == viewportHeight / 2, we are at 100%
      
      const scrollCenter = viewportHeight / 2;
      const distanceFromTop = scrollCenter - rect.top;
      
      let progress = distanceFromTop / rect.height;
      progress = Math.min(Math.max(progress, 0), 1);
      
      const heightPercentage = `${progress * 100}%`;

      if (desktopLineRef.current) {
        desktopLineRef.current.style.height = heightPercentage;
      }
      if (mobileLineRef.current) {
        mobileLineRef.current.style.height = heightPercentage;
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="py-24 px-4 bg-[#030712] relative overflow-hidden">
      {/* Decorative BG */}
      <div className="absolute inset-0 bg-grid-white/[0.02]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-brand-red/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <ScrollReveal>
            <div className="text-center mb-24">
                <span className="text-brand-red font-bold tracking-widest uppercase text-sm mb-3 block">The Complete Roadmap</span>
                <h2 className="text-4xl md:text-5xl font-black mb-6 text-white tracking-tight">Everything You Need To <br/> Go From <span className="text-slate-500 line-through decoration-red-500">Zero</span> to <span className="text-green-500">Paid</span></h2>
                <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                   A structured, step-by-step system designed to take you from "confused beginner" to "confident freelancer" closing ₹20k+ deals.
                </p>
            </div>
        </ScrollReveal>
        
        {/* Timeline Layout */}
        <div className="relative" ref={containerRef}>
            {/* Center Line (Hidden on Mobile, Visible on Desktop) */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-slate-800 -translate-x-1/2">
                <div 
                    ref={desktopLineRef} 
                    className="w-full bg-gradient-to-b from-brand-red via-purple-500 to-blue-500 shadow-[0_0_15px_rgba(239,68,68,0.5)] absolute top-0 left-0 transition-height duration-75 ease-linear" 
                    style={{ height: '0%' }}
                ></div>
            </div>
            
            {/* Mobile Line (Left aligned) */}
            <div className="md:hidden absolute left-6 top-0 bottom-0 w-0.5 bg-slate-800">
                <div 
                    ref={mobileLineRef} 
                    className="w-full bg-gradient-to-b from-brand-red via-purple-500 to-blue-500 shadow-[0_0_15px_rgba(239,68,68,0.5)] absolute top-0 left-0 transition-height duration-75 ease-linear" 
                    style={{ height: '0%' }}
                ></div>
            </div>

            <div className="space-y-12 md:space-y-20">
                {modules.map((mod, idx) => (
                    <div key={idx} className="relative flex flex-col md:flex-row items-center w-full group/row">
                        
                        {/* 
                          ORDER LOGIC:
                          Mobile: Visual (1), Text (2)
                          Desktop Even: Text (1), Center (2), Visual (3) - Visual on Right
                          Desktop Odd: Visual (1), Center (2), Text (3) - Visual on Left
                        */}

                        {/* Content Block (Text) */}
                        <div className={`w-full md:w-1/2 order-2 pl-12 md:pl-0 ${idx % 2 === 0 ? 'md:order-1 md:pr-16 md:text-right' : 'md:order-3 md:pl-16 md:text-left'}`}>
                            <ScrollReveal className={idx % 2 === 0 ? 'slide-in-left' : 'slide-in-right'}>
                                <div>
                                    {/* Module Header Group */}
                                    <div className={`flex items-center gap-4 mb-4 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                                        <div className={`w-12 h-12 rounded-2xl bg-slate-900 border border-slate-700 flex items-center justify-center shadow-lg ${mod.color} group-hover/row:scale-110 transition-transform duration-500`}>
                                            <mod.icon className="w-6 h-6" />
                                        </div>
                                        <span className={`font-mono text-sm font-bold tracking-[0.2em] uppercase ${mod.color} opacity-80`}>
                                            Module 0{idx + 1}
                                        </span>
                                    </div>

                                    {/* Title - Large & Bold */}
                                    <h3 className={`text-3xl md:text-4xl font-black text-white mb-4 leading-tight tracking-tight`}>
                                        {mod.title}
                                    </h3>

                                    {/* Subtitle - Distinct Style */}
                                    <div className={`flex items-center gap-3 mb-6 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                                        <div className={`h-px w-12 ${mod.color.replace('text-', 'bg-')}`}></div>
                                        <p className="text-lg font-medium text-slate-200">{mod.subtitle}</p>
                                    </div>

                                    {/* Description */}
                                    <p className="text-slate-400 text-base md:text-lg leading-relaxed font-light">
                                        {mod.desc}
                                    </p>
                                </div>
                            </ScrollReveal>
                        </div>

                        {/* Center Point */}
                        <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full border-4 border-[#0a0f1c] bg-slate-800 z-20 flex items-center justify-center shadow-[0_0_15px_rgba(0,0,0,0.5)] md:order-2">
                             <div className={`w-4 h-4 rounded-full ${mod.color.replace('text-', 'bg-')} shadow-[0_0_10px_currentColor] group-hover/row:scale-125 transition-transform duration-500`}></div>
                        </div>

                        {/* Visual Block */}
                        <div className={`w-full md:w-1/2 order-1 pl-12 md:pl-0 mb-8 md:mb-0 ${idx % 2 === 0 ? 'md:order-3 md:pl-16' : 'md:order-1 md:pr-16'}`}>
                            <ScrollReveal className={idx % 2 === 0 ? 'slide-in-right' : 'slide-in-left'}>
                                <div className="h-[280px] w-full bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden hover:border-slate-600 transition-all duration-500 hover:shadow-2xl group cursor-default">
                                     <mod.visual />
                                </div>
                            </ScrollReveal>
                        </div>

                    </div>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
};