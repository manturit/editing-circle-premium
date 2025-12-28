import React from 'react';
import { ScrollReveal } from './ScrollReveal';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: "Gopi krishna",
    joined: "Joined in Aug 2024",
    text: "Editing Circle Premium's been really good. I'll be honest I joined ECP to learn only the client outreaching methods as I have been editing for 3 yrs, but I learnt so much about editing and workflows, stuff that sets apart a high paid editor from a low paid one. The classes are well explained, the way you use figma to visualise and help us understand the concepts rather than just cutting clips and asking to copy, is why I would recommend Editing Circle Premium to someone learning from scratch. Also the classes feel like you are just in a call with a friend thats teaching you stuff, and not another course you paid for and get bored off.",
    size: "large"
  },
  {
    name: "Yashwanth",
    joined: "Joined in Aug 2024",
    text: "Bro honestly, Editing Circle Premium helping me too much. I watched many tutorials of premiere pro before, but I only done practically when you teached me. And how you teach us deeply about every topic, its too good.",
    size: "small"
  },
  {
    name: "Sharif",
    joined: "Joined in Aug 2024",
    text: "Hey, it was very well designed. I would say, from beginner to intermediate to pro everyone has something to learn from this from basic cuts to some tricks to save time it's a complete package. They are so well planned that even if I miss the live sessions, I've got no problem in the recordings, they are not like any other yt tutorial! Tysm",
    size: "medium"
  },
  {
    name: "KSA",
    joined: "Joined in Aug 2024",
    text: "Hey Mantu! I want to keep it simple. I'm at an intermediate level, but the way you explain the basics made me realize that my fundamentals weren't as clear as I thought. The way you explain things especially the psychology behind them is something I think is really rare.",
    size: "medium"
  },
  {
    name: "Tahir",
    joined: "Joined in Aug 2024",
    text: "Editing Circle Premium has been super valuable so far — I'm learning practical skills with real-world guidance that I can actually apply. It's been a game-changer for my growth!",
    size: "small"
  }
];

export const StudentTestimonials: React.FC = () => {
  return (
    <section className="py-24 px-4 relative overflow-hidden bg-slate-950">
       {/* Background Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_var(--tw-gradient-stops))] from-[#1e293b] via-[#020617] to-black opacity-80"></div>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto relative z-20">
        <ScrollReveal>
            <div className="text-center mb-20">
                <span className="text-brand-red font-bold tracking-widest uppercase text-sm mb-3 block">Real Stories</span>
                <h2 className="text-4xl md:text-5xl font-black mb-6 text-white">Don't Just Take My Word For It</h2>
                <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                    See what happens when editors stop guessing and start following a proven system.
                </p>
            </div>
        </ScrollReveal>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {testimonials.map((t, idx) => (
                <ScrollReveal key={idx} className={`break-inside-avoid ${idx % 2 === 0 ? 'transition-delay-100' : 'transition-delay-200'}`}>
                    <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 md:p-8 hover:border-slate-700 transition-all duration-300 hover:shadow-xl group relative overflow-hidden">
                        
                        {/* Quote Icon */}
                        <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Quote className="w-8 h-8 text-white" />
                        </div>

                        {/* Header */}
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center text-white font-bold text-lg shadow-inner border border-slate-600">
                                {t.name[0]}
                            </div>
                            <div>
                                <h4 className="font-bold text-white text-base leading-tight">{t.name}</h4>
                                <span className="text-xs text-slate-500 font-medium">{t.joined}</span>
                            </div>
                        </div>

                        {/* Rating */}
                        <div className="flex gap-1 mb-4">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <Star key={star} className="w-3.5 h-3.5 text-yellow-500 fill-current" />
                            ))}
                        </div>

                        {/* Text */}
                        <p className="text-slate-300 leading-relaxed text-sm md:text-[15px] relative z-10">
                            "{t.text}"
                        </p>

                    </div>
                </ScrollReveal>
            ))}
        </div>
      </div>
    </section>
  );
};