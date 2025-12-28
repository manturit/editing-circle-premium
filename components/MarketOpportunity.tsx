import React from 'react';
import { ScrollReveal } from './ScrollReveal';
import { TrendingUp, Search, DollarSign, CheckCircle2, ArrowUpRight, Zap } from 'lucide-react';

export const MarketOpportunity: React.FC = () => {
  return (
    <section className="py-24 px-4 relative border-b border-slate-900 overflow-hidden bg-slate-950">
      {/* Rich Background with Texture */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-[#020617] to-black"></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header */}
        <ScrollReveal>
            <div className="text-center mb-20">
                <span className="text-green-500 font-bold tracking-widest uppercase text-sm mb-4 block">
                    The New Gold Rush
                </span>
                <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
                    Demand is <span className="text-green-500">High</span>. <br/>
                    Talent is <span className="text-red-500 decoration-red-900 decoration-4 underline-offset-8">Rare</span>.
                </h2>
                <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
                    Every business needs social media content to survive. <br/>
                    But finding a <strong>good editor</strong> is harder than finding a diamond.
                </p>
            </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
            
            {/* Card 1: High Demand */}
            <ScrollReveal className="h-full">
                <div className="h-full bg-slate-900/40 backdrop-blur-sm border border-slate-800 rounded-2xl p-8 flex flex-col group hover:border-green-500/30 hover:bg-slate-900/60 transition-all duration-500 shadow-lg">
                    <div className="mb-6">
                        <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center border border-slate-700 mb-4 group-hover:bg-green-500/10 group-hover:text-green-500 transition-colors">
                            <TrendingUp className="w-6 h-6 text-green-500" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-3">1. The Content Explosion</h3>
                        <p className="text-slate-400 text-base">
                            It's not just films anymore. Brands, Coaches, CEOs—everyone needs <strong className="text-white">Social Media Content</strong> daily.
                        </p>
                    </div>
                    
                    {/* Visual: Demand Graph */}
                    <div className="mt-auto bg-black/20 p-6 pt-12 rounded-xl border border-white/5 relative overflow-hidden group-hover:border-green-500/20 transition-colors">
                         {/* Animated Graph Container */}
                         <div className="flex items-end gap-3 h-32 px-2 pb-2 border-b border-l border-slate-700">
                            {/* Bar 1 */}
                            <div className="w-1/3 bg-slate-800 rounded-t h-[30%] relative group-hover:h-[40%] transition-all duration-700 ease-out">
                                <div className="absolute -top-6 left-0 w-full text-center text-[10px] text-slate-500">2020</div>
                            </div>
                            {/* Bar 2 */}
                            <div className="w-1/3 bg-slate-700 rounded-t h-[60%] relative group-hover:h-[70%] transition-all duration-700 ease-out delay-100">
                                <div className="absolute -top-6 left-0 w-full text-center text-[10px] text-slate-500">2022</div>
                            </div>
                            {/* Bar 3 (Active) */}
                            <div className="w-1/3 bg-green-600 rounded-t h-[80%] relative group-hover:h-[90%] transition-all duration-700 ease-out delay-200 shadow-[0_0_20px_rgba(22,163,74,0.3)]">
                                <div className="absolute -top-8 left-0 w-full text-center">
                                     <span className="inline-block bg-green-900/80 text-green-400 text-[10px] font-bold px-1.5 py-0.5 rounded border border-green-500/30 animate-bounce">NOW</span>
                                </div>
                            </div>
                         </div>
                         <div className="mt-3 flex items-center gap-2 text-[10px] text-slate-400">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                            Global Content Demand
                         </div>
                    </div>
                </div>
            </ScrollReveal>

            {/* Card 2: Low Supply */}
            <ScrollReveal className="h-full transition-delay-100">
                <div className="h-full bg-slate-900/40 backdrop-blur-sm border border-slate-800 rounded-2xl p-8 flex flex-col group hover:border-red-500/30 hover:bg-slate-900/60 transition-all duration-500 shadow-lg">
                    <div className="mb-6">
                        <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center border border-slate-700 mb-4 group-hover:bg-red-500/10 group-hover:text-red-500 transition-colors">
                            <Search className="w-6 h-6 text-red-500" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-3">2. The Quality Crisis</h3>
                        <p className="text-slate-400 text-base">
                            Millions can "cut" video. But very few <strong className="text-white">understand what clients actually want</strong>. The supply of Skilled Editors is near zero.
                        </p>
                    </div>
                    
                    {/* Visual: 99 vs 1 */}
                    <div className="mt-auto bg-black/20 p-6 rounded-xl border border-white/5 group-hover:border-red-500/20 transition-colors">
                        <div className="grid grid-cols-10 gap-1.5 mb-4 relative">
                            {[...Array(49)].map((_, i) => (
                                <div key={i} className="w-full pt-[100%] bg-slate-800 rounded-sm opacity-30 group-hover:opacity-10 transition-opacity duration-500"></div>
                            ))}
                            {/* The One */}
                            <div className="absolute bottom-0 right-0 w-[9%] pt-[9%] bg-red-500 rounded-sm shadow-[0_0_10px_rgba(239,68,68,0.8)] animate-pulse group-hover:scale-125 transition-transform duration-300"></div>
                        </div>
                        <div className="flex justify-between items-center text-xs">
                            <span className="text-slate-500 group-hover:blur-[1px] transition-all">Average Editors</span>
                            <span className="text-red-400 font-bold flex items-center gap-1">
                                You (Top 1%)
                                <ArrowUpRight className="w-3 h-3" />
                            </span>
                        </div>
                    </div>
                </div>
            </ScrollReveal>

            {/* Card 3: The Result */}
            <ScrollReveal className="h-full transition-delay-200">
                <div className="h-full bg-slate-900/40 backdrop-blur-sm border border-slate-800 rounded-2xl p-8 flex flex-col group hover:border-green-500/30 hover:bg-slate-900/60 transition-all duration-500 shadow-lg">
                    <div className="mb-6">
                        <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center border border-slate-700 mb-4 group-hover:bg-green-500/10 group-hover:text-green-500 transition-colors">
                            <DollarSign className="w-6 h-6 text-green-500" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-3">3. The Price Spike</h3>
                        <p className="text-slate-400 text-base">
                            Basic economics: High Demand + Low Quality Supply = <strong className="text-white">Massive Income</strong> for the few who are good.
                        </p>
                    </div>
                    
                    {/* Visual: Rate Comparison */}
                    <div className="mt-auto bg-black/20 p-6 rounded-xl border border-white/5 relative overflow-hidden group-hover:border-green-500/20 transition-colors">
                        <div className="space-y-4">
                            {/* Low Tier */}
                            <div className="flex justify-between items-center p-3 bg-slate-900/50 rounded border border-slate-800 opacity-50 group-hover:opacity-30 transition-opacity">
                                <span className="text-xs text-slate-500">Average Editor</span>
                                <span className="text-xs text-slate-500 font-mono">₹300/edit</span>
                            </div>
                            
                            {/* Connector */}
                            <div className="flex justify-center -my-2 relative z-10">
                                <div className="bg-slate-800 rounded-full p-1 border border-slate-700">
                                    <ArrowUpRight className="w-4 h-4 text-slate-400" />
                                </div>
                            </div>
                            
                            {/* High Tier - Animated */}
                            <div className="flex justify-between items-center p-3 bg-green-900/20 rounded border border-green-500/30 shadow-lg transform group-hover:scale-105 transition-transform duration-300">
                                <div className="flex items-center gap-2">
                                    <Zap className="w-4 h-4 text-green-400 fill-green-400 animate-pulse" />
                                    <span className="text-xs font-bold text-green-400">ECP Editor</span>
                                </div>
                                <div className="text-right">
                                    <span className="block text-sm font-black text-white font-mono">₹8k - ₹12k</span>
                                    <span className="text-[10px] text-green-400/70 font-mono">/per edit</span>
                                </div>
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