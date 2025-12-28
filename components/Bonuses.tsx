import React from 'react';
import { ScrollReveal } from './ScrollReveal';
import { Gift, Video, Users, CheckCircle } from 'lucide-react';

export const Bonuses: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-gradient-to-b from-slate-900 to-brand-dark overflow-hidden">
      <div className="max-w-5xl mx-auto space-y-12">
        <ScrollReveal>
            <div className="text-center">
                <div className="inline-block p-3 rounded-full bg-yellow-500/10 mb-4 animate-bounce">
                    <Gift className="w-8 h-8 text-yellow-500" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Fast-Action Bonuses</h2>
                <p className="text-slate-400">Total Value: <span className="text-white font-bold underline decoration-yellow-500">₹12,000+</span> (Yours Free)</p>
            </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Bonus 1 */}
          <ScrollReveal>
            <div className="group bg-slate-800/50 p-1 rounded-2xl bg-gradient-to-b from-yellow-500/20 to-transparent hover:from-yellow-500/40 transition-all duration-500 transform hover:-translate-y-2">
                <div className="h-full bg-slate-900 rounded-xl p-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 bg-yellow-500 text-black text-xs font-black px-4 py-1.5 rounded-bl-xl shadow-lg z-10">
                        VALUE: ₹6,000
                    </div>
                    <div className="w-14 h-14 bg-slate-800 rounded-lg flex items-center justify-center mb-6 border border-slate-700 group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(234,179,8,0.2)]">
                        <Users className="w-7 h-7 text-yellow-500" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-yellow-400 transition-colors">Client Acquisition Masterclass</h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    A complete deep-dive into the psychology of closing high-ticket deals. Scripts, templates, and negotiation tactics.
                    </p>
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>Included for free</span>
                    </div>
                </div>
            </div>
          </ScrollReveal>

          {/* Bonus 2 */}
          <ScrollReveal className="transition-delay-200">
            <div className="group bg-slate-800/50 p-1 rounded-2xl bg-gradient-to-b from-blue-500/20 to-transparent hover:from-blue-500/40 transition-all duration-500 transform hover:-translate-y-2">
                <div className="h-full bg-slate-900 rounded-xl p-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 bg-blue-500 text-white text-xs font-black px-4 py-1.5 rounded-bl-xl shadow-lg z-10">
                        VALUE: ₹6,000
                    </div>
                    <div className="w-14 h-14 bg-slate-800 rounded-lg flex items-center justify-center mb-6 border border-slate-700 group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(59,130,246,0.2)]">
                        <Video className="w-7 h-7 text-blue-500" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">Visual Archive Access</h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    Instant access to every previous cohort recording. Start learning the moment you join—no waiting for live classes.
                    </p>
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>Included for free</span>
                    </div>
                </div>
            </div>
          </ScrollReveal>
        </div>

        {/* 12 Month Access */}
        <ScrollReveal className="transition-delay-300">
            <div className="relative rounded-3xl overflow-hidden p-1 bg-gradient-to-r from-red-600 via-purple-600 to-blue-600 animate-gradient-xy shadow-2xl">
                <div className="absolute inset-0 bg-white/10 blur-xl"></div>
                <div className="relative bg-slate-900 rounded-[20px] p-8 md:p-12 text-center">
                    <div className="inline-block px-4 py-1 rounded-full border border-red-500/30 bg-red-500/10 text-red-400 text-xs font-bold uppercase tracking-widest mb-6">
                        Exclusive Offer
                    </div>
                    <h3 className="text-3xl md:text-5xl font-black text-white mb-4">12 Months Premium Access</h3>
                    <p className="text-slate-300 max-w-2xl mx-auto mb-8 text-lg">
                        While other courses kick you out after 6 weeks, we keep you for a full year. 
                        <br/><span className="text-white font-bold">52 Weeks of Live Q&A</span>, Monthly Masterclasses, and a Network that supports your growth.
                    </p>
                    <div className="inline-flex flex-col items-center">
                        <span className="text-slate-500 text-sm line-through mb-1">Total Value: ₹46,000</span>
                        <span className="text-white font-bold text-xl">Yours Today: ₹0 (Included)</span>
                    </div>
                </div>
            </div>
        </ScrollReveal>
      </div>
    </section>
  );
};