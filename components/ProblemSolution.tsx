import React from 'react';
import { ScrollReveal } from './ScrollReveal';
import { StripeNotification, FiverrRejection, EarningsGraph } from './VisualElements';
import { Zap, AlertTriangle } from 'lucide-react';

export const ProblemSolution: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-brand-dark relative overflow-hidden border-t border-slate-900">
      
      <div className="max-w-6xl mx-auto relative z-10">
        <ScrollReveal>
            <div className="text-center mb-16 md:mb-20">
            <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tight text-white">Two Different Worlds</h2>
            <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed font-normal">
              The path you choose today determines if you stay broke or build a career.
            </p>
            </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-stretch">
          
          {/* The Old Way - Darker, Muted, Gritty */}
          <ScrollReveal>
            <div className="group h-full bg-[#050912] rounded-3xl p-1 border border-red-900/20 hover:border-red-900/50 transition-all duration-500">
                <div className="bg-[#050912] h-full rounded-[20px] p-8 md:p-10 flex flex-col relative overflow-hidden">
                    
                    {/* Header */}
                    <div className="flex justify-between items-start mb-8 relative z-10">
                        <div className="inline-flex items-center gap-2 bg-red-950/30 text-red-500 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-red-900/30">
                            The Hard Way
                        </div>
                        <AlertTriangle className="w-5 h-5 text-red-900" />
                    </div>
                    
                    <h3 className="text-2xl md:text-3xl font-bold text-slate-300 mb-6">The Struggling Editor</h3>
                    <p className="text-slate-500 mb-8 leading-relaxed text-sm md:text-base">
                        Endless tutorials, Fiverr rejections, and low-paying clients who treat you poorly. Constant burnout with zero stability.
                    </p>
                    
                    <div className="flex-grow relative min-h-[220px] bg-slate-900/30 rounded-xl border border-white/5 p-4">
                        {/* Visual Chaos */}
                        <div className="absolute top-4 left-4 right-4 opacity-75 scale-95 group-hover:scale-100 transition-transform duration-500">
                             <FiverrRejection delay="0s" />
                             <div className="mt-3 flex justify-end">
                                <div className="bg-red-950/20 border border-red-900/30 p-3 rounded-lg text-center backdrop-blur-sm">
                                    <p className="text-[10px] text-red-500 uppercase font-bold">Balance</p>
                                    <p className="text-xl font-mono text-red-600">₹0.00</p>
                                </div>
                             </div>
                        </div>
                    </div>
                    
                    <div className="mt-8 pt-6 border-t border-white/5 text-center">
                        <p className="text-sm font-medium text-red-500/80">Result: Burnout & Quitting</p>
                    </div>
                </div>
            </div>
          </ScrollReveal>

          {/* The ECP Way - Clean, Brighter, Trustworthy */}
          <ScrollReveal className="transition-delay-200">
            <div className="relative h-full bg-slate-800 rounded-3xl p-1 shadow-2xl shadow-green-900/10">
                {/* Subtle Highlight Border */}
                <div className="absolute -inset-[1px] bg-gradient-to-b from-green-500/20 via-slate-700/20 to-transparent rounded-3xl opacity-50"></div>
                
                <div className="relative h-full bg-slate-900 rounded-[22px] p-8 md:p-10 overflow-hidden flex flex-col">
                    {/* Ambient Glow */}
                    <div className="absolute -top-20 -right-20 w-64 h-64 bg-green-500/5 rounded-full blur-[80px]"></div>
                    
                    {/* Header */}
                    <div className="flex justify-between items-start mb-8 relative z-10">
                        <div className="inline-flex items-center gap-2 bg-green-500/10 text-green-400 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-green-500/20">
                            <Zap className="w-3 h-3 fill-current" />
                            The ECP Way
                        </div>
                    </div>

                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-6 relative z-10">The High-Paid Pro</h3>
                    <p className="text-slate-400 mb-8 leading-relaxed text-sm md:text-base relative z-10">
                        A clear system. Inbound leads. Premium rates. You work less because your skills are worth more. Financial freedom at a young age.
                    </p>

                    <div className="flex-grow relative min-h-[220px] z-10">
                        {/* Visual Success */}
                        <div className="absolute top-0 left-0 w-full scale-95 group-hover:scale-100 transition-transform duration-500">
                            <StripeNotification amount="$1,200.00" time="Just now" delay="0.2s" />
                            <div className="mt-4 pl-8">
                                <EarningsGraph />
                            </div>
                        </div>
                    </div>
                    
                    <div className="mt-8 pt-6 border-t border-slate-800 text-center relative z-10">
                         <p className="text-sm font-bold text-green-400">Result: Freedom & Consistent Income</p>
                    </div>
                </div>
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
};