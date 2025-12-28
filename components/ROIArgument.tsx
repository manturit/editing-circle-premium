import React from 'react';
import { ScrollReveal } from './ScrollReveal';
import { ROICalculator } from './VisualElements';
import { BadgeCheck, X, Check } from 'lucide-react';

export const ROIArgument: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-slate-900 border-t border-slate-800 relative">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          <ScrollReveal>
             <div>
                <span className="text-brand-red font-bold tracking-widest uppercase text-sm mb-2 block">The Math of Speed</span>
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">The Cost of <span className="text-slate-500 line-through">Buying</span> <br/>Waiting.</h2>
                
                <div className="space-y-6 text-lg text-slate-300">
                    <p>
                        Most editors think: "I'll join when I'm ready." <br/>
                        <span className="text-white font-semibold">But Kartik didn't wait.</span> He went from ₹0 to ₹20,000/mo in just 2 weeks.
                    </p>
                    <div className="bg-red-900/10 border-l-4 border-red-500 p-4 rounded-r-lg">
                        <p className="text-red-400 font-bold text-sm">
                            Every month you spend "learning on your own" is ₹20,000+ lost in missed client income.
                        </p>
                    </div>
                    <p>
                        The enrollment fee is <span className="text-white font-bold bg-slate-800 px-2 rounded">₹4,000</span>.
                    </p>
                    <p>
                        That is less than what you will make from your <strong>very first client</strong>.
                    </p>
                    <p className="text-sm text-slate-400">
                        Stop paying with your time. Start paying with your skill.
                    </p>
                </div>
             </div>
          </ScrollReveal>

          <ScrollReveal className="transition-delay-200">
             <div className="relative">
                {/* Visual Argument */}
                <ROICalculator />
                
                {/* Comparison List */}
                <div className="mt-8 bg-slate-950 rounded-xl border border-slate-800 p-6">
                    <h4 className="text-white font-bold mb-4">Cost of Inaction (Per Month)</h4>
                    <div className="space-y-3">
                        <div className="flex items-center justify-between text-sm p-2 border-b border-slate-800/50">
                            <div className="flex items-center gap-2">
                                <X className="w-4 h-4 text-red-500" />
                                <span className="text-slate-400">Missed Opportunities</span>
                            </div>
                            <span className="text-slate-300 font-mono">₹20,000+</span>
                        </div>
                        <div className="flex items-center justify-between text-sm p-2 border-b border-slate-800/50">
                            <div className="flex items-center gap-2">
                                <X className="w-4 h-4 text-red-500" />
                                <span className="text-slate-400">Wasted Time (Trial & Error)</span>
                            </div>
                            <span className="text-slate-300 font-mono">100+ Hrs</span>
                        </div>
                        <div className="flex items-center justify-between text-sm p-2 bg-green-500/10 rounded border border-green-500/20">
                            <div className="flex items-center gap-2">
                                <BadgeCheck className="w-4 h-4 text-green-500" />
                                <span className="text-white font-bold">Investment in ECP</span>
                            </div>
                            <span className="text-green-400 font-mono font-bold">₹4,000</span>
                        </div>
                    </div>
                </div>
             </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
};