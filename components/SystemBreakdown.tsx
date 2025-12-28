import React from 'react';
import { ScrollReveal } from './ScrollReveal';
import { Rocket, Layers, FileCheck } from 'lucide-react';

const steps = [
  {
    icon: Layers,
    stepLabel: "Step 01",
    title: "In-Demand Editing Skills",
    desc: "We don't teach generic editing. We teach the exact styles market demands. From storyboarding to sound design — you will learn to create like a Pro.",
    tag: "Weeks 1-6"
  },
  {
    icon: FileCheck,
    stepLabel: "Step 02",
    title: "The 'No-Portfolio' Strategy",
    desc: "Think you need 50 videos to get hired? Wrong. We help you build a strategic 'Proof of Concept' that sells your skill instantly, without months of free work.",
    tag: "Weeks 7-8"
  },
  {
    icon: Rocket,
    stepLabel: "Step 03",
    title: "Client Acquisition Engine",
    desc: "You get the exact acquisition protocols that generated me over ₹30 Lakhs. No connections or luck needed. Just pure cold outreach strategy.",
    tag: "Week 8+"
  }
];

export const SystemBreakdown: React.FC = () => {
  return (
    <section className="py-24 px-4 relative border-b border-slate-900 overflow-hidden bg-[#020617]">
       {/* Background: Deep Blue Blueprint vibe */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#020617,#0f172a)]"></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b1a_1px,transparent_1px),linear-gradient(to_bottom,#1e293b1a_1px,transparent_1px)] bg-[size:32px_32px]"></div>
      <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-[#020617] to-transparent"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <ScrollReveal>
          <div className="text-center mb-20">
            <span className="text-brand-red font-bold tracking-widest uppercase text-xs mb-3 block">
               The Roadmap
            </span>
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-white leading-tight tracking-tight">
              A Proven System To Go From <br className="hidden md:block" />
              <span className="text-slate-500">Pranav</span> to <span className="text-white underline decoration-brand-red decoration-4 underline-offset-8">Paid Professional</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-10 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-px bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 z-0 border-t border-dashed border-slate-700"></div>

          {steps.map((step, idx) => (
            <ScrollReveal key={idx} className={`transition-delay-${idx}00 h-full`}>
              <div className="relative z-10 h-full bg-slate-900/60 backdrop-blur-md border border-slate-800/60 p-8 rounded-2xl hover:border-brand-red/30 transition-all duration-300 group hover:-translate-y-2 shadow-2xl hover:shadow-brand-red/5 flex flex-col items-center text-center">
                
                {/* Icon */}
                <div className="w-16 h-16 bg-[#0f172a] rounded-2xl border border-slate-700 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-lg relative z-20 group-hover:border-brand-red/20 group-hover:shadow-brand-red/10">
                  <step.icon className="w-7 h-7 text-brand-red" />
                </div>

                {/* Step Label */}
                <span className="text-slate-500 font-bold uppercase tracking-widest text-[10px] mb-4 block border border-slate-800 px-3 py-1 rounded-full bg-slate-950">
                  {step.stepLabel}
                </span>
                
                {/* Headline */}
                <h3 className="text-xl font-bold text-white mb-4 leading-tight">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-slate-400 text-sm leading-relaxed mb-8 font-light">
                  {step.desc}
                </p>
                
                {/* Tag */}
                <div className="mt-auto w-full pt-6 border-t border-slate-800/50">
                   <span className="inline-block text-xs font-mono font-bold text-slate-300 bg-slate-800/50 px-3 py-1 rounded-md">
                     Timeline: {step.tag}
                   </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};