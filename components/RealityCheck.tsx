import React from 'react';
import { ScrollReveal } from './ScrollReveal';
import { Youtube, MousePointerClick, UserX, AlertTriangle, ArrowDown, DollarSign, Clock } from 'lucide-react';

export const RealityCheck: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-black relative overflow-hidden">
      {/* Subtle Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-slate-900 via-black to-black" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />

      <div className="max-w-6xl mx-auto relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16 md:mb-20">
            <span className="text-red-500 font-bold tracking-widest text-sm md:text-base uppercase mb-4 block">
              The Hard Truth
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">
              Why Most Editors <span className="text-red-600 decoration-red-900 underline decoration-4 underline-offset-8">Stay Broke</span>
            </h2>
            <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto leading-relaxed font-medium">
              It is not your fault. You are just stuck in a bad system.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          
          {/* TRAP 1: TUTORIAL HELL */}
          <ScrollReveal className="h-full">
            <div className="h-full bg-slate-950 border border-slate-800 rounded-2xl p-6 md:p-8 flex flex-col hover:border-slate-700 transition-all duration-300 group">
              <div className="mb-8">
                <div className="w-14 h-14 bg-slate-900 rounded-xl flex items-center justify-center border border-slate-800 mb-6 group-hover:bg-slate-800 transition-colors">
                    <Youtube className="w-7 h-7 text-red-500" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">1. The "Free Content" Trap</h3>
                <p className="text-slate-400 text-base leading-relaxed">
                    You watch 100 tutorials. You feel smart. But nobody pays you for watching videos. <span className="text-white font-medium">You are just a "Viewer", not an "Editor".</span>
                </p>
              </div>

              {/* Visual Container */}
              <div className="mt-auto pt-8 border-t border-slate-900">
                 <div className="bg-slate-900/50 rounded-xl p-6 border border-slate-800/50 min-h-[180px] flex flex-col justify-center">
                    <div className="space-y-5">
                        {/* Bar 1 */}
                        <div>
                            <div className="flex justify-between text-xs text-slate-400 font-bold uppercase mb-2">
                                <span className="flex items-center gap-1.5"><Youtube className="w-3 h-3" /> Videos Watched</span>
                                <span>100+ Hours</span>
                            </div>
                            <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
                                <div className="h-full w-full bg-slate-600 rounded-full"></div>
                            </div>
                        </div>
                        {/* Bar 2 */}
                        <div>
                            <div className="flex justify-between text-xs text-slate-400 font-bold uppercase mb-2">
                                <span className="flex items-center gap-1.5"><DollarSign className="w-3 h-3" /> Money Earned</span>
                                <span className="text-red-500 text-sm">₹0</span>
                            </div>
                            <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
                                <div className="h-full w-[2%] bg-red-600 rounded-full"></div>
                            </div>
                        </div>
                    </div>
                 </div>
              </div>
            </div>
          </ScrollReveal>

          {/* TRAP 2: RACE TO BOTTOM */}
          <ScrollReveal className="h-full transition-delay-100">
            <div className="h-full bg-slate-950 border border-slate-800 rounded-2xl p-6 md:p-8 flex flex-col hover:border-slate-700 transition-all duration-300 group">
              <div className="mb-8">
                <div className="w-14 h-14 bg-slate-900 rounded-xl flex items-center justify-center border border-slate-800 mb-6 group-hover:bg-slate-800 transition-colors">
                    <MousePointerClick className="w-7 h-7 text-red-500" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">2. The "Fiverr" Trap</h3>
                <p className="text-slate-400 text-base leading-relaxed">
                    You see a job for $50. But 500 other people have already bid $5. <span className="text-white font-medium">You have to work for peanuts or starve.</span>
                </p>
              </div>

              {/* Visual Container */}
              <div className="mt-auto pt-8 border-t border-slate-900">
                 <div className="bg-slate-900/50 rounded-xl p-6 border border-slate-800/50 min-h-[180px] flex flex-col justify-center relative overflow-hidden">
                    <div className="relative z-10 flex flex-col items-center">
                        
                        {/* Top Price */}
                        <div className="text-slate-500 line-through text-lg font-mono mb-2">$50.00</div>
                        
                        {/* Arrow */}
                        <div className="h-8 w-0.5 bg-gradient-to-b from-slate-700 to-red-500 mb-2 relative">
                            <div className="absolute -bottom-1 -left-1.5 text-red-500">
                                <ArrowDown className="w-4 h-4 fill-current" />
                            </div>
                        </div>

                        {/* Bottom Price */}
                        <div className="bg-red-950/30 border border-red-500/30 px-6 py-3 rounded-lg text-center w-full">
                             <div className="text-3xl font-black text-red-500">$5.00</div>
                             <div className="text-[10px] text-red-400 uppercase tracking-wider font-bold mt-1">Your New Salary</div>
                        </div>

                    </div>
                 </div>
              </div>
            </div>
          </ScrollReveal>

          {/* TRAP 3: THE LONE WOLF */}
          <ScrollReveal className="h-full transition-delay-200">
            <div className="h-full bg-slate-950 border border-slate-800 rounded-2xl p-6 md:p-8 flex flex-col hover:border-slate-700 transition-all duration-300 group">
              <div className="mb-8">
                <div className="w-14 h-14 bg-slate-900 rounded-xl flex items-center justify-center border border-slate-800 mb-6 group-hover:bg-slate-800 transition-colors">
                    <UserX className="w-7 h-7 text-red-500" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">3. The "Do It Alone" Trap</h3>
                <p className="text-slate-400 text-base leading-relaxed">
                    You try to learn alone. You hit one small error. You get stuck for 6 hours. <span className="text-white font-medium">You get angry, close your laptop, and quit.</span>
                </p>
              </div>

              {/* Visual Container */}
              <div className="mt-auto pt-8 border-t border-slate-900">
                 <div className="bg-slate-900/50 rounded-xl p-6 border border-slate-800/50 min-h-[180px] flex flex-col justify-center">
                    <div className="relative pl-6 border-l-2 border-slate-800 space-y-8">
                        
                        {/* Start */}
                        <div className="relative">
                            <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-slate-700 border-4 border-slate-950"></div>
                            <div className="flex justify-between items-center">
                                <span className="text-sm font-bold text-slate-300">Start Editing</span>
                                <span className="text-xs text-slate-500 font-mono">10:00 AM</span>
                            </div>
                        </div>

                        {/* End */}
                        <div className="relative">
                            <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-red-600 border-4 border-slate-950 shadow-[0_0_15px_rgba(220,38,38,0.5)]"></div>
                             <div className="flex justify-between items-center">
                                <div>
                                    <span className="text-sm font-bold text-red-400 block">Still Stuck...</span>
                                    <span className="text-[10px] text-red-400/70 uppercase font-bold flex items-center gap-1 mt-1">
                                        <Clock className="w-3 h-3" /> 6 Hours Wasted
                                    </span>
                                </div>
                                <span className="text-xs text-slate-500 font-mono">04:00 PM</span>
                            </div>
                        </div>
                    </div>
                 </div>
              </div>
            </div>
          </ScrollReveal>

        </div>

        <ScrollReveal>
            <div className="mt-20 text-center">
                <div className="bg-slate-900/80 border border-slate-700 py-5 px-8 rounded-full inline-flex items-center gap-4 shadow-2xl hover:border-brand-red/50 transition-colors">
                    <span className="text-3xl animate-pulse">🛑</span>
                    <p className="text-slate-300 text-lg md:text-xl font-medium">
                        Stop wasting your life. <span className="text-white font-bold underline decoration-brand-red decoration-4 underline-offset-4">ECP fixes this instantly.</span>
                    </p>
                </div>
            </div>
        </ScrollReveal>
      </div>
    </section>
  );
};