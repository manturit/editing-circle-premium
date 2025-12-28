import React from 'react';
import { ScrollReveal } from './ScrollReveal';
import { Check, X } from 'lucide-react';

export const AudienceFilter: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-slate-900">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
            <h2 className="text-3xl font-bold text-center mb-16 text-white">Is This For You?</h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8">
            {/* Not For You */}
            <ScrollReveal>
                <div className="bg-slate-950/50 rounded-2xl p-8 border border-slate-800 grayscale hover:grayscale-0 transition-all duration-500 opacity-80 hover:opacity-100">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-red-500/10 rounded-lg">
                            <X className="w-6 h-6 text-red-500" />
                        </div>
                        <h3 className="text-xl font-bold text-red-500">Do NOT Join If...</h3>
                    </div>
                    <ul className="space-y-4">
                        {[
                            "You are looking for a 'get rich quick' scheme.",
                            "You are lazy and unwilling to practice daily.",
                            "You want to spend 6 months building a portfolio for free.",
                            "You think watching videos is enough (without doing).",
                            "You are happy earning ₹0 and complaining."
                        ].map((item, i) => (
                            <li key={i} className="flex items-start gap-3 text-slate-400">
                                <X className="w-5 h-5 shrink-0 text-red-900 mt-0.5" />
                                <span className="text-sm">{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </ScrollReveal>

            {/* For You */}
            <ScrollReveal className="transition-delay-200">
                <div className="bg-slate-800 rounded-2xl p-8 border border-green-500/30 shadow-[0_0_30px_rgba(34,197,94,0.1)] relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-3xl"></div>
                    
                    <div className="flex items-center gap-3 mb-6 relative z-10">
                         <div className="p-2 bg-green-500/10 rounded-lg">
                            <Check className="w-6 h-6 text-green-500" />
                        </div>
                        <h3 className="text-xl font-bold text-green-400">Join ECP Immediately If...</h3>
                    </div>
                    <ul className="space-y-4 relative z-10">
                        {[
                            "You are tired of building a portfolio that no one sees.",
                            "You are willing to put in 1-2 hours of focused work daily.",
                            "You want to replicate Yuvraj's 48-hour client win.",
                            "You want to earn in Dollars and spend in Rupees.",
                            "You know you have potential, but just need a roadmap."
                        ].map((item, i) => (
                            <li key={i} className="flex items-start gap-3 text-white">
                                <Check className="w-5 h-5 shrink-0 text-green-500 mt-0.5" />
                                <span className="text-sm font-medium">{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </ScrollReveal>
        </div>
      </div>
    </section>
  );
};