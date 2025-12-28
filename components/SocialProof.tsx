import React from 'react';
import { Testimonial } from '../types';
import { ScrollReveal } from './ScrollReveal';
import { Quote, BadgeCheck, Star } from 'lucide-react';

const testimonials: Testimonial[] = [
  { name: "Kartik", result: "₹0 to ₹20K/mo", highlight: "In just 2 weeks" },
  { name: "Yashwanth", result: "First Client", highlight: "Zero experience" },
  { name: "KSA", result: "Quit Job", highlight: "Full-time in 60 days" },
  { name: "Suraj", result: "₹45K/month", highlight: "Thriving now" },
  { name: "Pranav", result: "$150 Project", highlight: "Closed in 30 days" },
  { name: "Yuvraj", result: "Client in 48hrs", highlight: "Instant results" },
];

export const SocialProof: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold mb-4">Wall of Wins</h2>
                <p className="text-slate-400 max-w-2xl mx-auto">
                No paid actors. No fake screenshots. Just regular people winning.
                </p>
            </div>
        </ScrollReveal>
        
        {/* Marquee Effect */}
        <div className="relative w-full overflow-hidden mask-linear-fade mb-12">
            <div className="flex animate-scroll gap-6 w-max hover:pause">
                {[...testimonials, ...testimonials].map((t, index) => (
                    <div key={index} className="w-[300px] bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-xl flex-shrink-0">
                        <div className="flex items-center gap-1 mb-3">
                            {[1, 2, 3, 4, 5].map(star => (
                                <Star key={star} className="w-3 h-3 text-yellow-500 fill-current" />
                            ))}
                        </div>
                        <p className="text-lg font-bold text-white mb-2">"{t.result}"</p>
                        <p className="text-sm text-slate-400 mb-4">{t.highlight}</p>
                        <div className="flex items-center gap-3 border-t border-slate-700/50 pt-3">
                            <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center font-bold text-xs">
                                {t.name[0]}
                            </div>
                            <span className="text-sm font-medium text-slate-300">{t.name}</span>
                            <BadgeCheck className="w-4 h-4 text-blue-400 ml-auto" />
                        </div>
                    </div>
                ))}
            </div>
        </div>

        <ScrollReveal>
            <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {testimonials.slice(0, 3).map((t, index) => (
                <div key={index} className="group bg-slate-800/50 rounded-2xl p-6 border border-slate-700 hover:border-brand-red/30 transition-all duration-300 hover:-translate-y-1 shadow-lg relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Quote className="w-12 h-12 text-white" />
                    </div>
                    
                    <div className="mb-6 relative z-10">
                        <span className="block text-2xl font-bold text-white mb-2 leading-tight">{t.result}</span>
                        <span className="inline-block bg-green-500/10 text-green-400 text-xs font-bold px-2 py-1 rounded border border-green-500/20">{t.highlight}</span>
                    </div>
                    
                    <div className="flex items-center gap-3 border-t border-slate-700/50 pt-4 mt-auto">
                        <div className={`w-10 h-10 rounded-full bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center font-bold text-sm border border-slate-500 shadow-inner text-white`}>
                        {t.name[0]}
                        </div>
                        <div>
                            <div className="flex items-center gap-1">
                                <p className="text-white font-semibold text-sm">{t.name}</p>
                                <BadgeCheck className="w-4 h-4 text-blue-400" />
                            </div>
                            <p className="text-xs text-slate-500">Verified Member</p>
                        </div>
                    </div>
                </div>
            ))}
            </div>
        </ScrollReveal>
      </div>
    </section>
  );
};