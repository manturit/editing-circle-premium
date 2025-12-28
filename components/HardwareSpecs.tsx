import React from 'react';
import { ScrollReveal } from './ScrollReveal';
import { Laptop, Wifi, BatteryCharging, CheckCircle2 } from 'lucide-react';

export const HardwareSpecs: React.FC = () => {
  return (
    <section className="py-20 px-4 bg-slate-900 border-t border-slate-800">
      <div className="max-w-4xl mx-auto text-center">
        <ScrollReveal>
            <h2 className="text-2xl md:text-4xl font-bold mb-8 text-white">"But I Don't Have a High-End PC..."</h2>
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-red to-transparent"></div>
                
                <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
                    Stop making excuses. I started with a laptop that crashed every 30 minutes. 
                    <br/><span className="text-white font-bold">If you have these 3 things, you are ready to earn:</span>
                </p>

                <div className="grid md:grid-cols-3 gap-6">
                    <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 flex flex-col items-center">
                        <Laptop className="w-10 h-10 text-slate-400 mb-4" />
                        <h4 className="font-bold text-white mb-2">Basic Laptop</h4>
                        <p className="text-xs text-slate-500">i5 Processor (5th gen+) or equivalent. 8GB RAM.</p>
                        <CheckCircle2 className="w-5 h-5 text-green-500 mt-4" />
                    </div>
                    <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 flex flex-col items-center">
                        <Wifi className="w-10 h-10 text-slate-400 mb-4" />
                        <h4 className="font-bold text-white mb-2">Internet</h4>
                        <p className="text-xs text-slate-500">Stable connection to download footage & join calls.</p>
                        <CheckCircle2 className="w-5 h-5 text-green-500 mt-4" />
                    </div>
                    <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 flex flex-col items-center">
                        <BatteryCharging className="w-10 h-10 text-brand-red mb-4" />
                        <h4 className="font-bold text-white mb-2">Hunger</h4>
                        <p className="text-xs text-slate-500">The willingness to sit and practice for 2 hours daily.</p>
                        <CheckCircle2 className="w-5 h-5 text-green-500 mt-4" />
                    </div>
                </div>
            </div>
        </ScrollReveal>
      </div>
    </section>
  );
};