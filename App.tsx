import React from 'react';
import { Hero } from './components/Hero';
import { LiveSessionTimer } from './components/LiveSessionTimer';
import { MarketOpportunity } from './components/MarketOpportunity';
import { SystemBreakdown } from './components/SystemBreakdown';
import { Mentor } from './components/Mentor';
import { FinalResults } from './components/FinalResults';
import { CommunityPreview } from './components/CommunityPreview';
import { Curriculum } from './components/Curriculum';
import { Pricing } from './components/Pricing';
import { FAQ } from './components/FAQ';
import { StudentTestimonials } from './components/StudentTestimonials';
import { Support } from './components/Support';
import { Guarantee } from './components/Guarantee';

const App: React.FC = () => {
  // Using a specific random portrait from Unsplash that fits the "young Indian editor" persona or generic professional
  const mentorImage = "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop";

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
    <div className="min-h-screen bg-brand-dark text-slate-100 font-sans selection:bg-brand-red selection:text-white">
      {/* Sticky Header */}
      <header className="fixed top-0 w-full z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 transition-all duration-300">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="font-bold text-xl tracking-tight flex items-center gap-2">
             <div className="w-8 h-8 bg-brand-red rounded-lg flex items-center justify-center font-black text-white text-xs">ECP</div>
             <span>Editing Circle <span className="text-brand-red">Premium</span></span>
          </div>
          <a 
            href="#offer"
            onClick={scrollToOffer}
            className="bg-brand-red hover:bg-red-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm transition-all shadow-[0_0_15px_rgba(239,68,68,0.4)] hover:shadow-[0_0_25px_rgba(239,68,68,0.6)]"
          >
            Join Now
          </a>
        </div>
      </header>

      <main>
        <Hero />
        <LiveSessionTimer mentorImage={mentorImage} />
        <MarketOpportunity />
        <SystemBreakdown />
        <Curriculum />
        <CommunityPreview />
        <StudentTestimonials />
        <Mentor mentorImage={mentorImage} />
        <FinalResults />
        {/* Price Card added here as requested */}
        <Pricing />
        <Guarantee />
        <FAQ />
        <Support />
      </main>

      <footer className="py-12 text-center text-slate-600 text-sm bg-slate-950 border-t border-slate-900">
        <div className="max-w-4xl mx-auto px-4">
            <p className="mb-4 font-bold text-slate-500">Editing Circle Premium</p>
            <p>© {new Date().getFullYear()} All rights reserved.</p>
            <p className="mt-2 opacity-50">This site is not part of the Facebook website or Facebook Inc.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;