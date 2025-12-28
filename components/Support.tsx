import React from 'react';
import { ScrollReveal } from './ScrollReveal';
import { Mail, MessageCircle } from 'lucide-react';

export const Support: React.FC = () => {
  return (
    <section className="py-12 px-4 pb-24 border-t border-slate-900 relative overflow-hidden bg-black">
      {/* Footer Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-black to-black"></div>
      
      <div className="max-w-3xl mx-auto relative z-10">
        <ScrollReveal>
            <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800 rounded-3xl p-8 md:p-12 text-center shadow-2xl relative overflow-hidden group hover:border-slate-700 transition-all">
                {/* Background ambient glow */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none group-hover:bg-white/10 transition-colors duration-500"></div>
                
                <div className="relative z-10">
                    <h3 className="text-xl md:text-2xl text-slate-300 font-medium mb-8 leading-relaxed">
                        Still have a query? Drop your Questions at our <br className="hidden md:block"/>
                        Support <span className="text-white font-bold">Email</span> or get in touch on <span className="text-white font-bold">Whatsapp</span>
                    </h3>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        {/* Email Button - Orange to match reference image */}
                        <a 
                            href="mailto:support@editingcircle.com"
                            className="flex items-center justify-center gap-2 bg-[#F7931A] hover:bg-[#e08210] text-white font-bold text-lg py-4 px-8 rounded-xl shadow-[0_0_20px_rgba(247,147,26,0.3)] hover:shadow-[0_0_30px_rgba(247,147,26,0.5)] transition-all duration-300 w-full sm:w-auto transform hover:-translate-y-1"
                        >
                            <Mail className="w-5 h-5 md:w-6 md:h-6" />
                            Email Us
                        </a>

                        {/* Whatsapp Button - White to match reference image */}
                        <a 
                            href="https://wa.me/919999999999" 
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-slate-900 font-bold text-lg py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 w-full sm:w-auto transform hover:-translate-y-1"
                        >
                            <MessageCircle className="w-5 h-5 md:w-6 md:h-6" />
                            Whatsapp Us
                        </a>
                    </div>
                </div>
            </div>
        </ScrollReveal>
      </div>
    </section>
  );
};