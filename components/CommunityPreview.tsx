import React from 'react';
import { ScrollReveal } from './ScrollReveal';
import { Users, MessageSquare, Zap, Calendar, ShieldCheck, Gift, Infinity } from 'lucide-react';

const ChatBubble = ({ name, text, time, isMe = false, avatar }: any) => (
  <div className={`flex gap-3 mb-4 ${isMe ? 'flex-row-reverse' : ''}`}>
    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 shadow-lg border border-white/10 ${isMe ? 'bg-brand-red text-white' : 'bg-slate-700 text-slate-300'}`}>
      {avatar}
    </div>
    <div className={`max-w-[85%] p-3 rounded-2xl text-sm shadow-md ${isMe ? 'bg-brand-red text-white rounded-tr-none' : 'bg-slate-800 text-slate-200 rounded-tl-none border border-slate-700'}`}>
      <div className={`flex justify-between items-baseline gap-4 mb-1 ${isMe ? 'text-red-100' : 'text-slate-500'}`}>
        <span className="font-bold text-[11px] uppercase tracking-wide">{name}</span>
        <span className="text-[10px] opacity-70">{time}</span>
      </div>
      <p className="leading-relaxed">{text}</p>
    </div>
  </div>
);

export const CommunityPreview: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-[#0f172a] relative overflow-hidden">
      {/* Ambient Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-red/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-20 mb-16">
          
          {/* LEFT SIDE: VISUAL & PROOF */}
          <div className="w-full lg:w-1/2 relative flex flex-col justify-center">
             <ScrollReveal>
                {/* Floating Stat Badge */}
                <div className="absolute -top-6 -right-4 md:-right-10 z-30 bg-green-500 text-white px-4 py-2 rounded-full shadow-[0_0_20px_rgba(34,197,94,0.4)] flex items-center gap-2 animate-bounce cursor-default border-2 border-green-400">
                    <Zap className="w-4 h-4 fill-current" />
                    <span className="text-xs md:text-sm font-bold">Avg Response: 3 Mins</span>
                </div>

                <div className="relative bg-slate-900 border border-slate-700 rounded-3xl overflow-hidden shadow-2xl">
                    {/* Chat Header */}
                    <div className="bg-slate-800 p-4 flex items-center justify-between border-b border-slate-700">
                        <div className="flex items-center gap-3">
                            <div className="relative">
                                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-75"></div>
                            </div>
                            <div>
                                <span className="font-bold text-white text-sm block">ECP War Room 🔥</span>
                                <span className="text-[10px] text-green-400 font-medium">195 Members Online</span>
                            </div>
                        </div>
                        <div className="flex -space-x-2">
                            {[1,2,3].map(i => (
                                <div key={i} className="w-6 h-6 rounded-full bg-slate-700 border border-slate-800"></div>
                            ))}
                        </div>
                    </div>

                    {/* Chat Body */}
                    <div className="p-5 h-[420px] overflow-hidden relative bg-[#0f172a]">
                        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px]"></div>
                        
                        {/* Gradient Overlay for bottom fade */}
                        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/80 to-transparent z-10"></div>
                        
                        <div className="relative z-0 space-y-2">
                            <div className="text-center my-4">
                                <span className="bg-slate-800 text-slate-500 text-[10px] px-2 py-1 rounded-full">Today</span>
                            </div>
                            <ChatBubble avatar="S" name="Suraj" time="10:42 AM" text="Guys!! I just closed the gym owner client! ₹25k/month retainer confirmed! 🚀" />
                            <ChatBubble avatar="M" name="Mantu (Mentor)" time="10:43 AM" text="Let's gooo! Told you that outreach script works. Send the contract immediately." />
                            <ChatBubble avatar="P" name="Priya" time="10:45 AM" text="Congrats Suraj! 🔥 Quick question regarding the motion blur in Week 3 module, can someone help?" />
                            <ChatBubble name="Rahul" time="10:48 AM" isMe avatar="Me" text="Check the resources channel, I just uploaded a preset for that." />
                            <ChatBubble avatar="S" name="Suraj" time="10:49 AM" text="Thanks Rahul! This community is actually saving my life rn. 3 mins response time is crazy." />
                        </div>
                    </div>

                    {/* Input Area Mock */}
                    <div className="p-4 bg-slate-800 border-t border-slate-700 flex items-center gap-3 z-20 relative">
                        <div className="w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center cursor-pointer hover:bg-slate-600 transition-colors">
                            <span className="text-xl text-slate-400">+</span>
                        </div>
                        <div className="flex-1 h-10 bg-slate-900 rounded-xl border border-slate-700 flex items-center px-4 text-sm text-slate-500">
                            Ask for help...
                        </div>
                        <div className="p-2 text-white bg-brand-red rounded-lg shadow-lg">
                            <MessageSquare className="w-5 h-5 fill-current" />
                        </div>
                    </div>
                </div>
             </ScrollReveal>
          </div>

          {/* RIGHT SIDE: COPY & OFFER */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center">
            <ScrollReveal className="transition-delay-200">
                <div className="inline-flex items-center gap-2 text-brand-red font-bold uppercase tracking-widest text-xs mb-4 bg-brand-red/10 px-3 py-1 rounded-full border border-brand-red/20">
                    <Users className="w-4 h-4" />
                    The Circle
                </div>
                
                <h2 className="text-4xl md:text-5xl font-black mb-6 text-white leading-tight">
                    Freelancing is Lonely. <br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-orange-500">We Fixed That.</span>
                </h2>
                
                <div className="space-y-6 mb-8 text-lg text-slate-300">
                    <p>
                        Most courses dump you after the course material. <strong className="text-white">That's just the start for us.</strong>
                    </p>
                    <p>
                        The moment you join, you unlock <span className="text-white font-bold">Editing Circle Premium</span> — my private war room where growth never stops.
                    </p>
                </div>

                {/* Feature List */}
                <div className="bg-slate-900/50 rounded-2xl p-6 border border-slate-800 space-y-5">
                    <div className="flex items-start gap-4">
                         <div className="bg-green-500/10 p-2 rounded-lg shrink-0">
                            <MessageSquare className="w-5 h-5 text-green-500" />
                         </div>
                         <div>
                             <h4 className="text-white font-bold text-base">2x Weekly Q&A Calls</h4>
                             <p className="text-slate-400 text-sm mt-1">Get feedback on your edits, fix mistakes live, and stay accountable. We don't let you drift.</p>
                         </div>
                    </div>
                    <div className="flex items-start gap-4">
                         <div className="bg-blue-500/10 p-2 rounded-lg shrink-0">
                            <Calendar className="w-5 h-5 text-blue-500" />
                         </div>
                         <div>
                             <h4 className="text-white font-bold text-base">Monthly Masterclasses</h4>
                             <p className="text-slate-400 text-sm mt-1">New skills, new systems, and real-time market updates delivered to you every month.</p>
                         </div>
                    </div>
                    <div className="flex items-start gap-4">
                         <div className="bg-purple-500/10 p-2 rounded-lg shrink-0">
                            <Users className="w-5 h-5 text-purple-500" />
                         </div>
                         <div>
                             <h4 className="text-white font-bold text-base">Lifetime Network</h4>
                             <p className="text-slate-400 text-sm mt-1">Surround yourself with 190+ editors chasing the exact same goal. Iron sharpens iron.</p>
                         </div>
                    </div>
                </div>

            </ScrollReveal>
          </div>
        </div>

        {/* BOTTOM: THE BEST PART (Balanced Full Width) */}
        <ScrollReveal className="transition-delay-300">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 md:p-10 relative overflow-hidden text-center max-w-4xl mx-auto hover:border-brand-red/30 transition-colors shadow-2xl">
                {/* Background Subtle */}
                <div className="absolute top-0 right-0 p-8 opacity-5">
                    <Infinity className="w-32 h-32 text-white" />
                </div>
                
                <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
                     <div className="flex-1 text-center md:text-left">
                        <div className="inline-flex items-center gap-2 text-brand-red font-bold uppercase tracking-widest text-xs mb-3">
                            <Gift className="w-4 h-4" />
                            And Here's The Best Part
                        </div>
                        <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 leading-tight">
                             Get <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-orange-400">Every Future Cohort</span>, Masterclass & Live Call.
                        </h3>
                        <p className="text-slate-300 text-lg">
                             All yours for the next <span className="text-white font-bold">12 Months</span>.
                        </p>
                     </div>

                     <div className="shrink-0">
                        <div className="bg-slate-950 rounded-xl px-6 py-4 border border-slate-800 flex items-center gap-4 shadow-lg">
                            <div className="bg-green-500/10 p-2 rounded-full">
                                <ShieldCheck className="w-6 h-6 text-green-500" />
                            </div>
                            <div className="text-left">
                                <p className="text-white font-bold text-sm">No Extra Fees</p>
                                <p className="text-slate-500 text-[10px] uppercase font-bold tracking-wider">0 Hidden Charges</p>
                            </div>
                        </div>
                     </div>
                </div>
            </div>
        </ScrollReveal>
      </div>
    </section>
  );
};