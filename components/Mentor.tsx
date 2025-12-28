import React from 'react';
import { ScrollReveal } from './ScrollReveal';
import { TrendingUp, Award, Calendar, CheckCircle2, Video } from 'lucide-react';

interface MentorProps {
  mentorImage: string;
}

export const Mentor: React.FC<MentorProps> = ({ mentorImage }) => {
  return (
    <section className="py-24 px-4 relative overflow-hidden border-t border-slate-900 bg-[#0B1120]">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center_right,_var(--tw-gradient-stops))] from-[#1e293b] via-[#0B1120] to-[#020617]"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* 1. Headline Section */}
        <ScrollReveal>
            <div className="text-center mb-20">
                <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight mb-4">
                    Meet Your Mentor
                </h2>
                <p className="text-xl md:text-2xl font-medium text-slate-400">
                    Who is <span className="text-brand-red font-bold">Mantu Saw</span>?
                </p>
            </div>
        </ScrollReveal>

        {/* 2. Main Content */}
        <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-24 mb-24">
          
          {/* Visual Side (Image) */}
          <div className="w-full lg:w-[45%] relative perspective-1000">
             <ScrollReveal>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-brand-red/5 rounded-full blur-[100px]"></div>
                
                <div className="relative group">
                    <img 
                    src={mentorImage} 
                    alt="Mantu Saw" 
                    className="relative rounded-2xl shadow-2xl w-full object-cover object-top border border-slate-800 z-10 aspect-[3/4] grayscale-[10%] group-hover:grayscale-0 transition-all duration-700" 
                    />
                    
                    {/* Floating Stats Card 1 */}
                    <div className="absolute -right-6 top-12 bg-slate-900/90 backdrop-blur-md border border-slate-700 p-5 rounded-xl shadow-2xl animate-float z-20 hidden md:block border-l-4 border-l-green-500">
                        <div className="flex items-center gap-3 mb-1">
                            <TrendingUp className="w-4 h-4 text-green-500" />
                            <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Total Revenue</p>
                        </div>
                        <p className="text-xl font-black text-white pl-7">₹30 Lakhs+</p>
                    </div>

                    {/* Floating Stats Card 2 */}
                    <div className="absolute -left-6 bottom-20 bg-slate-900/90 backdrop-blur-md border border-slate-700 p-5 rounded-xl shadow-2xl animate-float animation-delay-2000 z-20 hidden md:block border-l-4 border-l-blue-500">
                        <div className="flex items-center gap-3 mb-1">
                            <Calendar className="w-4 h-4 text-blue-500" />
                            <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Monthly Income</p>
                        </div>
                        <p className="text-xl font-black text-white pl-7">₹1 Lakh+</p>
                    </div>
                </div>
             </ScrollReveal>
          </div>

          {/* Story Side (Text) */}
          <div className="w-full lg:w-[55%] mt-4 lg:mt-0">
            <ScrollReveal className="transition-delay-200">
                <div className="space-y-8 text-slate-300 text-lg leading-relaxed font-normal">
                    <p className="text-xl md:text-2xl text-white font-medium pl-6 border-l-4 border-brand-red">
                        I'm 21 years old. I started freelancing 5 years ago. <br/>
                        <span className="text-slate-400 font-normal text-lg">But my journey started with failure.</span>
                    </p>
                    <p>
                        In April 2023, I lost <strong>every single freelancing client</strong> I had. I was back to zero. No income. No stability. I felt like giving up.
                    </p>
                    <p>
                        I decided to pivot to video editing. I had no guidance, but I was desperate.
                    </p>

                    <div className="bg-slate-900/50 p-8 rounded-2xl border border-slate-800 shadow-lg my-8 space-y-6">
                        <div className="flex items-start gap-4">
                            <CheckCircle2 className="w-6 h-6 text-brand-red shrink-0 mt-0.5" />
                            <div>
                                <strong className="text-white block mb-1 text-lg">14 Days Later:</strong>
                                <p className="text-base text-slate-400">Closed my first international client using a specific outreach method.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <CheckCircle2 className="w-6 h-6 text-brand-red shrink-0 mt-0.5" />
                            <div>
                                <strong className="text-white block mb-1 text-lg">8 Months Later:</strong>
                                <p className="text-base text-slate-400">Scaled to <span className="text-white font-bold">₹56K/month</span> working just 3 days a week.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <CheckCircle2 className="w-6 h-6 text-brand-red shrink-0 mt-0.5" />
                            <div>
                                <strong className="text-white block mb-1 text-lg">Today:</strong>
                                <p className="text-base text-slate-400">Consistently hitting <span className="text-green-400 font-bold">₹1 Lakh/month</span> for 20 months straight.</p>
                            </div>
                        </div>
                    </div>

                    <p>
                        One of my clients pays me <span className="text-white font-bold bg-white/10 px-2 py-0.5 rounded">₹25,000/week</span> for less than 5 hours of work a day. This freedom allowed me to travel and live wherever I want at 21.
                    </p>
                    <p className="font-bold text-white text-xl">
                        This isn't luck. It's a system. And I'm handing it to you.
                    </p>
                </div>
            </ScrollReveal>
          </div>
        </div>

      </div>
    </section>
  );
};