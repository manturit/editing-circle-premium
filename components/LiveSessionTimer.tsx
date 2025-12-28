import React, { useState, useEffect } from 'react';
import { ArrowRight, Calendar } from 'lucide-react';

const getNextSessionDate = () => {
  const now = new Date();
  const currentDay = now.getDay(); // 0 = Sunday, 4 = Thursday
  
  // Target: Thursday (4) and Sunday (0) at 19:00 (7 PM)
  const nextThursday = new Date(now);
  nextThursday.setDate(now.getDate() + ((4 + 7 - currentDay) % 7));
  nextThursday.setHours(19, 0, 0, 0);

  const nextSunday = new Date(now);
  nextSunday.setDate(now.getDate() + ((0 + 7 - currentDay) % 7));
  nextSunday.setHours(19, 0, 0, 0);

  // Adjust if the calculated date is today but the time has passed
  if (nextThursday <= now) nextThursday.setDate(nextThursday.getDate() + 7);
  if (nextSunday <= now) nextSunday.setDate(nextSunday.getDate() + 7);

  // Return the sooner of the two
  return nextThursday < nextSunday ? nextThursday : nextSunday;
};

interface LiveSessionTimerProps {
  mentorImage: string;
}

export const LiveSessionTimer: React.FC<LiveSessionTimerProps> = ({ mentorImage }) => {
  const [targetDate, setTargetDate] = useState<Date>(getNextSessionDate());
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference <= 0) {
        setTargetDate(getNextSessionDate());
      } else {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const isThursday = targetDate.getDay() === 4;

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
    <section className="py-12 px-4 bg-gradient-to-b from-[#020617] to-[#0f172a] relative border-b border-slate-800/50">
      {/* Background decoration to draw attention */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-red-600/5 blur-[80px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row bg-slate-900 border border-slate-700/50 rounded-[2rem] shadow-2xl overflow-hidden group hover:border-slate-600 transition-all duration-500">
          
          {/* Left: Mentor Image Section */}
          <div className="w-full aspect-square md:aspect-auto md:w-[35%] relative bg-slate-950 md:min-h-full overflow-hidden">
            {/* Image First - Layer 0 */}
            <img 
              src={mentorImage}
              alt="Mantu Saw - Mentor" 
              className="absolute inset-0 w-full h-full object-cover object-top opacity-90 group-hover:scale-105 transition-transform duration-700 grayscale-[20%] group-hover:grayscale-0"
              onError={(e) => {
                // Fallback if image fails
                e.currentTarget.style.display = 'none';
                e.currentTarget.parentElement!.style.backgroundColor = '#1e293b'; // slate-800
                const fallback = document.createElement('div');
                fallback.className = 'absolute inset-0 flex items-center justify-center text-slate-500 font-bold';
                fallback.innerText = 'Mentor Image';
                e.currentTarget.parentElement!.appendChild(fallback);
              }}
            />
            
            {/* Overlay Gradient - Layer 1 (renders on top of image) */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent z-10 md:bg-gradient-to-r md:from-transparent md:to-slate-900 pointer-events-none" />
            
            {/* Live Badge - Layer 2 */}
            <div className="absolute top-4 left-4 md:hidden z-20 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1.5 animate-pulse">
                <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                LIVE
            </div>
          </div>

          {/* Right: Timer Content */}
          <div className="w-full md:w-[65%] p-6 md:p-10 flex flex-col justify-center items-center md:items-start text-center md:text-left relative">
            
            {/* Desktop Badge */}
            <div className="hidden md:inline-flex mb-4 bg-red-500/10 text-red-500 text-[10px] font-bold px-3 py-1 rounded-full items-center gap-2 border border-red-500/20">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                </span>
                UPCOMING LIVE CALL
            </div>

            <h3 className="text-xl md:text-2xl font-medium text-slate-300 mb-6 md:mb-8">
              Join <span className="text-white font-bold">Mantu's</span> next weekly Live Session
            </h3>

            {/* Timer Display - Large & Clean */}
            <div className="flex items-start gap-2 sm:gap-3 md:gap-6 mb-8 w-full justify-center md:justify-start">
               <div className="flex flex-col items-center">
                  <span className="text-3xl sm:text-4xl md:text-6xl font-black text-white tracking-tighter tabular-nums leading-none">
                    {timeLeft.days.toString().padStart(2, '0')}
                  </span>
                  <span className="text-[9px] md:text-[10px] uppercase tracking-widest text-slate-500 font-bold mt-2">Days</span>
               </div>
               
               <span className="text-2xl sm:text-3xl md:text-5xl text-slate-700 font-light leading-none -mt-1 md:-mt-2">:</span>
               
               <div className="flex flex-col items-center">
                  <span className="text-3xl sm:text-4xl md:text-6xl font-black text-white tracking-tighter tabular-nums leading-none">
                    {timeLeft.hours.toString().padStart(2, '0')}
                  </span>
                  <span className="text-[9px] md:text-[10px] uppercase tracking-widest text-slate-500 font-bold mt-2">Hours</span>
               </div>

               <span className="text-2xl sm:text-3xl md:text-5xl text-slate-700 font-light leading-none -mt-1 md:-mt-2">:</span>

               <div className="flex flex-col items-center">
                  <span className="text-3xl sm:text-4xl md:text-6xl font-black text-white tracking-tighter tabular-nums leading-none">
                    {timeLeft.minutes.toString().padStart(2, '0')}
                  </span>
                  <span className="text-[9px] md:text-[10px] uppercase tracking-widest text-slate-500 font-bold mt-2">Mins</span>
               </div>

               <span className="text-2xl sm:text-3xl md:text-5xl text-slate-700 font-light leading-none -mt-1 md:-mt-2">:</span>

               <div className="flex flex-col items-center">
                  <span className="text-3xl sm:text-4xl md:text-6xl font-black text-red-500 tracking-tighter tabular-nums leading-none">
                    {timeLeft.seconds.toString().padStart(2, '0')}
                  </span>
                  <span className="text-[9px] md:text-[10px] uppercase tracking-widest text-red-500/70 font-bold mt-2">Secs</span>
               </div>
            </div>

            {/* Footer / Context */}
            <div className="w-full pt-6 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-slate-400 text-sm font-medium">
                    <Calendar className="w-4 h-4 text-slate-500" />
                    <span>Next: {isThursday ? 'Thursday' : 'Sunday'} at 7 PM</span>
                </div>
                
                <a 
                    href="#offer" 
                    onClick={scrollToOffer}
                    className="flex items-center gap-2 text-white bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg text-sm font-bold transition-all hover:pr-5 group/btn"
                >
                    Save Your Spot <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform text-red-500" />
                </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};