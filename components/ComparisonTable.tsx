import React from 'react';
import { ScrollReveal } from './ScrollReveal';
import { Check, X, Crown } from 'lucide-react';

export const ComparisonTable: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-slate-950">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">Not Just Another "Course"</h2>
            <p className="text-slate-400">Why ECP gets results when others get refunds.</p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
            <div className="relative">
                {/* Header */}
                <div className="grid grid-cols-3 mb-4 text-center">
                    <div className="col-span-1"></div>
                    <div className="col-span-1 py-4">
                        <span className="text-slate-500 font-bold text-sm md:text-lg">Cheap Courses</span>
                    </div>
                    <div className="col-span-1 bg-brand-red rounded-t-xl py-4 relative">
                        <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-yellow-500 text-black text-[10px] font-black px-3 py-1 rounded-full flex items-center gap-1 uppercase tracking-wider">
                            <Crown className="w-3 h-3" /> Winner
                        </div>
                        <span className="text-white font-bold text-sm md:text-lg">Editing Circle</span>
                    </div>
                </div>

                {/* Rows */}
                <div className="space-y-2">
                    {[
                        { feature: "Client Acquisition System", bad: false, good: true },
                        { feature: "Portfolio Requirement", bad: "Need Months of Work", good: "Zero / Lean Strategy" },
                        { feature: "Feedback on Edits", bad: false, good: true },
                        { feature: "Live Q&A Calls", bad: false, good: true },
                        { feature: "Active Community", bad: false, good: true },
                        { feature: "Access Duration", bad: "Lifetime (Ghost town)", good: "1 Year (Active)" },
                    ].map((row, i) => (
                        <div key={i} className="grid grid-cols-3 items-center bg-slate-900 rounded-lg border border-slate-800 hover:border-slate-700 transition-colors">
                            <div className="col-span-1 p-4 md:p-6 text-slate-300 font-medium text-xs md:text-base">
                                {row.feature}
                            </div>
                            
                            {/* Bad Column */}
                            <div className="col-span-1 p-4 md:p-6 text-center border-l border-slate-800 flex justify-center">
                                {row.bad === false ? (
                                    <X className="w-6 h-6 text-slate-600" />
                                ) : (
                                    <span className="text-slate-500 text-xs md:text-sm">{row.bad}</span>
                                )}
                            </div>
                            
                            {/* Good Column */}
                            <div className="col-span-1 p-4 md:p-6 text-center border-l border-brand-red/20 bg-brand-red/5 flex justify-center relative">
                                {row.good === true ? (
                                    <div className="bg-green-500 rounded-full p-1">
                                        <Check className="w-4 h-4 text-white" />
                                    </div>
                                ) : (
                                    <span className="text-white font-bold text-xs md:text-sm">{row.good}</span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </ScrollReveal>

      </div>
    </section>
  );
};