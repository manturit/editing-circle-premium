import React from 'react';
import { ScrollReveal } from './ScrollReveal';
import { Check, ShieldCheck, Star, Lock } from 'lucide-react';

export const Pricing: React.FC = () => {
  const handleEnrollClick = () => {
    const message = encodeURIComponent("I want to Enrol in Editing Circle Premium");
    // Using a generic placeholder number as none was provided in the prompt, typical format for India
    window.open(`https://wa.me/919999999999?text=${message}`, '_blank');
  };

  return (
    <section id="offer" className="py-24 px-4 relative overflow-hidden bg-slate-950">
      {/* Premium Background Ambience with Central Spotlight */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-900 via-[#020617] to-black"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-red/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03]"></div>

      <div className="max-w-xl mx-auto relative z-10">
        <ScrollReveal>
            <div className="relative group mt-8">
                {/* Outer Highlight */}
                <div className="absolute -inset-0.5 bg-gradient-to-b from-slate-700 to-slate-900 rounded-[34px] opacity-50"></div>
                
                {/* Main Card - Removed overflow-hidden to allow badge to show */}
                <div className="relative bg-[#0f172a] rounded-[32px] border border-slate-800 p-8 md:p-12 shadow-2xl">
                    
                    {/* Top Tag - Positioned to sit on top border */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 transform -translate-y-1/2 bg-amber-500 text-slate-950 text-[10px] font-black uppercase tracking-widest py-1.5 px-6 rounded-full shadow-lg border border-amber-400 flex items-center gap-1.5 z-20 whitespace-nowrap">
                        <Star className="w-3 h-3 fill-slate-950" />
                        Most Popular Choice
                    </div>

                    {/* Pricing Header */}
                    <div className="text-center mb-12 mt-4">
                        <h3 className="text-lg font-medium text-slate-400 mb-6 uppercase tracking-widest">Editing Circle Premium</h3>
                        <div className="flex justify-center items-baseline gap-3 mb-6">
                            <span className="text-2xl text-slate-600 line-through decoration-slate-600/50">₹5,000</span>
                            <span className="text-6xl md:text-7xl font-black text-white tracking-tighter">₹4,000</span>
                        </div>
                        
                        <div className="inline-flex items-center gap-2 bg-slate-800/80 rounded-lg px-4 py-2 border border-slate-700">
                             <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                             <p className="text-green-400 text-xs font-bold uppercase tracking-wide">One-Time Payment • 12 Months Access</p>
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-800 to-transparent mb-10"></div>

                    {/* Features List */}
                    <div className="space-y-5 mb-12">
                        <p className="text-white font-bold text-xs uppercase tracking-widest text-center mb-6 opacity-70">Everything Included:</p>
                        {[
                            "The Complete In-Demand Editing Course",
                            "Client Acquisition Masterclass",
                            "Raw Footage Library + Assets",
                            "12 Months of Premium Community",
                            "2x Weekly Q&A Calls",
                            "Portfolio Template Pack",
                            "Sniper Outreach Script & Tracker",
                            "Community Accountability & Review"
                        ].map((feature, idx) => (
                            <div key={idx} className="flex items-start gap-4">
                                <div className="mt-0.5 min-w-[20px] h-5 w-5 rounded-full bg-green-500/10 flex items-center justify-center border border-green-500/20 shrink-0">
                                    <Check className="w-3 h-3 text-green-500" />
                                </div>
                                <span className="text-slate-300 text-[15px] leading-snug font-normal">{feature}</span>
                            </div>
                        ))}
                    </div>

                    {/* CTA Button - Custom Enroll Now Button */}
                    <div className="mb-8">
                        <button 
                            onClick={handleEnrollClick}
                            className="w-full group relative flex items-center justify-center bg-brand-red hover:bg-red-600 text-white font-bold py-5 px-8 rounded-xl shadow-[0_0_30px_rgba(239,68,68,0.3)] hover:shadow-[0_0_50px_rgba(239,68,68,0.5)] border-t border-white/10 transition-all duration-300 transform hover:-translate-y-1"
                        >
                            <span className="text-xl md:text-2xl uppercase tracking-wide relative z-10">ENROLL NOW</span>
                            
                            {/* Shine effect */}
                            <div className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none">
                                <div className="absolute top-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[25deg] group-hover:animate-shine" />
                            </div>
                        </button>

                        <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-slate-500 font-medium uppercase tracking-wide">
                            <Lock className="w-3 h-3 text-slate-500" />
                            Secure Payment • 7-Day Money Back Guarantee
                        </div>
                    </div>
                    
                    {/* Social Proof Footer */}
                    <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-800 text-center">
                        <p className="text-slate-400 text-xs italic">
                            "Best investment I made for my career." - <span className="text-white font-bold">Pranav</span>
                        </p>
                    </div>

                </div>
            </div>
        </ScrollReveal>
      </div>
    </section>
  );
};