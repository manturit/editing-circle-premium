import React from 'react';
import { ScrollReveal } from './ScrollReveal';
import { ShieldCheck } from 'lucide-react';

export const Guarantee: React.FC = () => {
  return (
    <section className="py-20 px-4 border-t border-slate-900 relative overflow-hidden bg-slate-950">
      {/* Subtle Green/Trust Ambient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_var(--tw-gradient-stops))] from-green-900/10 via-[#050505] to-black"></div>
      
      <div className="max-w-3xl mx-auto relative z-10">
        <ScrollReveal>
          <div className="bg-slate-900/80 backdrop-blur border-2 border-green-500/20 rounded-3xl p-10 md:p-14 relative overflow-hidden text-center group hover:border-green-500/40 transition-colors duration-500 shadow-2xl">
             {/* Background Glow */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-green-500/5 rounded-full blur-3xl pointer-events-none" />

             <div className="relative z-10 flex flex-col items-center">
                <div className="w-20 h-20 bg-green-900/10 rounded-full flex items-center justify-center mb-8 border-2 border-green-500/30 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-green-900/20">
                    <ShieldCheck className="w-10 h-10 text-green-500" />
                </div>

                <h2 className="text-3xl md:text-4xl font-black text-white mb-6 tracking-tight">Here’s My Guarantee!</h2>

                <div className="space-y-6 text-slate-300 text-lg leading-relaxed mb-10 font-normal">
                    <p>
                        What if you join and later find out this isn’t for you?
                        <br />
                        In that case, I will give you <strong className="text-white bg-green-500/10 px-2 py-0.5 rounded border border-green-500/20">100% of your money back.</strong>
                    </p>
                    <p>
                        I’m so confident in my teaching inside the cohort and community that if you join <span className="text-white font-bold">Editing Circle Premium</span> and for any reason aren't 100% satisfied, just send me a message on WhatsApp (within 7 days of enrolling) and I'll happily refund you the entire payment.
                    </p>
                </div>

                <div className="bg-slate-950/50 rounded-xl p-5 border border-slate-800 text-sm text-slate-400 leading-relaxed max-w-2xl">
                    <p>
                        <span className="font-bold text-slate-200 block mb-1 uppercase tracking-wide text-xs">Terms of Refund:</span> 
                        The money-back guarantee applies if you've attended the sessions and completed the initial modules. This ensures you've actually tried the system before deciding.
                    </p>
                </div>
             </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};