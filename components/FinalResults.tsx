import React from 'react';
import { ScrollReveal } from './ScrollReveal';
import { Quote } from 'lucide-react';

interface ResultCardProps {
  name: string;
  date: string;
  children?: React.ReactNode;
  className?: string;
}

const ResultCard: React.FC<ResultCardProps> = ({ name, date, children, className = "" }) => (
  <div className={`bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 flex flex-col gap-4 hover:border-slate-700 transition-all duration-300 hover:shadow-xl group relative overflow-hidden ${className}`}>
    {/* Decorative background glow */}
    <div className="absolute top-0 right-0 w-24 h-24 bg-brand-red/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-brand-red/10 transition-colors"></div>
    
    {/* Background Quote Icon */}
    <div className="absolute top-6 right-6 text-slate-800 group-hover:text-slate-700 transition-colors">
        <Quote className="w-10 h-10 fill-current" />
    </div>

    {/* Header */}
    <div className="flex items-center gap-4 mb-2 relative z-10">
      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-slate-700 to-slate-800 border border-slate-600 flex items-center justify-center text-white font-bold text-lg shadow-inner">
        {name.charAt(0)}
      </div>
      <div>
        <h4 className="font-bold text-white text-lg leading-none group-hover:text-brand-red transition-colors">{name}</h4>
        <span className="text-xs text-slate-500 font-medium uppercase tracking-wide">{date}</span>
      </div>
    </div>
    
    {/* Body */}
    <div className="text-slate-300 text-sm md:text-base leading-relaxed space-y-4 font-normal relative z-10">
      {children}
    </div>
  </div>
);

export const FinalResults: React.FC = () => {
  return (
    <section className="py-24 px-4 relative overflow-hidden bg-black">
        {/* Deep Galaxy Gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-[#1e1b4b] via-[#020617] to-black"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.05]"></div>
        
        {/* Floating Stars/Particles simulation via dots */}
        <div className="absolute inset-0 bg-[radial-gradient(white_1px,transparent_1px)] bg-[size:50px_50px] opacity-10"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight leading-tight">
              Life that the <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">ECP has changed!</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Top Wide Card - Suraj */}
          <ScrollReveal className="md:col-span-3">
            <ResultCard name="Suraj" date="Joined in Aug 2024">
              <p>Before, I had no idea how to increase my income.</p>
              <p>
                I was even thinking it might be <strong className="text-white font-bold bg-white/5 px-1 rounded">better to quit working</strong> with my current client but you, bro, not only showed me how to handle the situation, you also taught me how to get more out of my existing clients. <strong className="text-white font-bold">Time = Money.</strong>
              </p>
              <p>
                I've already learned a lot through your classes, but your personal guidance really helped me move closer to my goals. ngl, I was so close to hitting <strong className="text-green-400 font-bold">$800 this month</strong>, but one client backed out. Still, I <strong className="text-green-400 font-bold">made around $500</strong>, which is pretty decent.
              </p>
              <p>
                I'm getting more inbound leads now, and I'm going to be <strong className="text-white font-bold">selective about who I work with</strong>.
              </p>
              <p className="font-medium text-white">Thanks, bro</p>
            </ResultCard>
          </ScrollReveal>

          {/* Vedha Sai */}
          <ScrollReveal className="h-full transition-delay-100">
            <ResultCard name="Vedha Sai" date="Joined in Aug 2024" className="h-full">
              <p>
                I have been working in an agency as video editing lead, they saw <strong className="text-white font-bold">how I bring in clients</strong> for editing.
              </p>
              <p>
                Now they want me to take care of the client acquisition for their other service too and <strong className="text-yellow-400 font-bold">offered me a position in their founding team</strong>.
              </p>
              <p className="text-slate-400 italic">
                This is apart from my freelancing and my personal team
              </p>
            </ResultCard>
          </ScrollReveal>

          {/* Kartik */}
          <ScrollReveal className="h-full transition-delay-200">
            <ResultCard name="Kartik" date="Joined in Aug 2024" className="h-full">
              <p>I really want to thank you.</p>
              <p>
                Before joining this cohort, I was <strong className="text-white font-bold">completely lost</strong> and didn't even believe I could earn through editing.
              </p>
              <p>
                But within just <strong className="text-white font-bold">10-15 days</strong> of learning here, I went from <strong className="text-green-400 font-bold">zero to 20k/month</strong>.
              </p>
              <p>
                I know this is just the beginning but without your guidance it wouldn't have been possible
              </p>
            </ResultCard>
          </ScrollReveal>

          {/* Yuvraj Patil */}
          <ScrollReveal className="h-full transition-delay-300">
            <ResultCard name="Yuvraj Patil" date="Joined in Aug 2024" className="h-full">
              <p>
                Hey man, I followed your advice to continue finding client and got one middleman paying <strong className="text-green-400 font-bold">$70 per edit</strong>.
              </p>
              <p>
                And soon making it <strong className="text-green-400 font-bold">$100 next month</strong> probably.
              </p>
            </ResultCard>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
};