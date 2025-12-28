import React from 'react';
import { ArrowRight, ShieldCheck, BadgeCheck } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

const wins = [
  { name: "KSA", text: "Quit his hating 9-5 job and switched to <span class='text-white font-bold'>Full-Time Editing</span> in just 60 days." },
  { name: "Suraj", text: "From burnout & quitting → Hitting his <span class='text-green-400 font-bold'>Highest Month (₹45,000)</span> with less work." },
  { name: "Pranav", text: "Closed his first international <span class='text-green-400 font-bold'>$150 USD Project</span> in just 30 days." },
  { name: "Yashwanth", text: "Went from knowing nothing to getting his <span class='text-white font-bold'>First Paying Client</span> in 90 days (No Portfolio)." },
  { name: "Kartik", text: "Went from <span class='text-slate-500 line-through'>₹0</span> to <span class='text-green-400 font-bold'>₹20,000/month</span> in just 2 weeks." },
  { name: "Vedha", text: "Promoted from Video Editor → <span class='text-yellow-400 font-bold'>Founding Team Member</span> in his agency." },
  { name: "Yuvraj", text: "Landed a client within <span class='text-white font-bold bg-green-500/20 px-1 rounded'>48 hours</span> of joining ECP." },
];

export const Hero: React.FC = () => {
  const scrollToOffer = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('offer');
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section className="relative pt-36 pb-20 md:pt-48 md:pb-32 overflow-hidden min-h-[90vh] flex flex-col justify-center items-center bg-brand-dark">
      {/* 1. Cleaner, Less Distracting Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] -z-10 mask-image:linear-gradient(to_bottom,white,transparent)" />
      
      {/* Softer, deeper blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[20%] w-[600px] h-[600px] bg-brand-red/5 rounded-full blur-[100px] animate-blob" />
        <div className="absolute bottom-[-10%] right-[20%] w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[100px] animate-blob animation-delay-2000" />
      </div>

      <div className="max-w-6xl mx-auto px-4 text-center relative z-10 flex flex-col items-center w-full">
        
        {/* Scarcity Pill - Trustworthy Design */}
        <ScrollReveal>
          <div className="inline-flex items-center gap-3 bg-slate-900/80 border border-slate-700/50 backdrop-blur-md px-4 py-2 rounded-full mb-8 hover:border-brand-red/30 transition-colors shadow-lg cursor-default">
            <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-red opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-red"></span>
            </span>
            <span className="text-slate-200 text-xs md:text-sm font-medium tracking-wide">
              Offer Closing on 31st Dec <span className="text-slate-600 mx-2">|</span> <span className="text-brand-red font-bold">Only 50 Seats</span>
            </span>
          </div>
        </ScrollReveal>

        {/* Headline - Maximized Readability */}
        <ScrollReveal className="transition-delay-100 w-full max-w-5xl">
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight mb-8 leading-[1.05] text-white">
            Make <br className="md:hidden" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-orange-500 relative inline-block whitespace-nowrap px-2">
                ₹60,000/Mo
            </span>
            <br />
            Without a Job.
          </h1>
        </ScrollReveal>

        {/* Subheadline - Clear Value Proposition */}
        <ScrollReveal className="transition-delay-200">
          <p className="text-lg sm:text-xl md:text-2xl text-slate-300 mb-10 max-w-3xl mx-auto leading-relaxed font-normal px-4">
            The exact <span className="text-white font-semibold">"No-Face" system</span> Indian editors are using to earn in Dollars while working <span className="text-white font-semibold border-b border-slate-600 pb-0.5">less than 5 hours a day</span>.
          </p>
        </ScrollReveal>

        {/* Social Proof - Trust Signals */}
        <ScrollReveal className="transition-delay-300">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
                <div className="flex -space-x-3">
                    {[1,2,3,4].map(i => (
                        <div key={i} className="w-10 h-10 rounded-full border-2 border-brand-dark bg-slate-800 overflow-hidden relative grayscale-[20%]">
                             <img src={`https://picsum.photos/100?random=${i+50}`} alt="User" className="w-full h-full object-cover" />
                        </div>
                    ))}
                    <div className="w-10 h-10 rounded-full border-2 border-brand-dark bg-slate-800 flex items-center justify-center text-[10px] font-bold text-white">
                        +190
                    </div>
                </div>
                <div className="text-center sm:text-left">
                     <p className="text-slate-400 text-sm font-medium">Joined by <strong className="text-white">190+ Editors</strong></p>
                </div>
            </div>
        </ScrollReveal>

        {/* CTA Area - Primary Action */}
        <ScrollReveal className="transition-delay-400 w-full">
          <div className="flex flex-col items-center justify-center gap-5 mb-20 w-full px-4">
            <a 
                href="#offer"
                onClick={scrollToOffer}
                className="w-full sm:w-auto bg-brand-red hover:bg-red-600 text-white font-bold text-lg md:text-xl px-10 py-5 rounded-xl shadow-[0_0_40px_rgba(239,68,68,0.4)] hover:shadow-[0_0_60px_rgba(239,68,68,0.6)] transition-all transform hover:-translate-y-1 flex items-center justify-center gap-3 group"
            >
                Yes, I Want This Result
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </a>
            
            <div className="flex items-center gap-2 text-slate-500 text-sm font-medium">
                <ShieldCheck className="w-4 h-4 text-slate-400" />
                <span>7-Day Money Back Guarantee</span>
            </div>
          </div>
        </ScrollReveal>

        {/* Results Marquee - Clean Design */}
        <ScrollReveal className="transition-delay-500 w-full max-w-7xl">
            <div className="relative w-full overflow-hidden border-t border-b border-white/5 bg-white/[0.02] py-8">
                 <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-brand-dark to-transparent z-10 pointer-events-none"></div>
                 <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-brand-dark to-transparent z-10 pointer-events-none"></div>
                
                <div className="flex animate-scroll hover:pause w-max gap-6">
                    {[...wins, ...wins].map((win, idx) => (
                        <div key={idx} className="w-[320px] bg-slate-900/50 border border-slate-800 rounded-xl p-5 flex flex-col shrink-0 hover:bg-slate-900 transition-colors">
                            <div className="flex items-center gap-3 mb-3 pb-3 border-b border-white/5">
                                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center font-bold text-xs text-slate-400 border border-slate-700">
                                    {win.name[0]}
                                </div>
                                <div className="flex-1">
                                    <div className="font-bold text-slate-200 text-sm">{win.name}</div>
                                </div>
                                <BadgeCheck className="w-4 h-4 text-blue-500" />
                            </div>
                            <p className="text-slate-400 text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: win.text }}></p>
                        </div>
                    ))}
                </div>
                
                <div className="mt-4 text-center">
                    <p className="text-[10px] text-slate-600 uppercase tracking-wide">
                        Real Results from Real Members
                    </p>
                </div>
            </div>
        </ScrollReveal>

      </div>
    </section>
  );
};