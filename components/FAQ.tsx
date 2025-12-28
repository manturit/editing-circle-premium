import React, { useState } from 'react';
import { FaqItem } from '../types';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs: FaqItem[] = [
  {
    question: "Is the course taught in English?",
    answer: "Yes. We teach in English to prepare you for the global market. Learning the terminology in English is essential for communicating effectively with high-paying international clients."
  },
  {
    question: "I’m a complete beginner. Is this right for me?",
    answer: "Absolutely. We take a \"Zero to Hero\" approach. We start from the very beginning—installing the tools—and move step-by-step through editing fundamentals, advanced techniques, and finally, how to close your first client."
  },
  {
    question: "I already know how to edit. Is it still worth joining?",
    answer: "Yes, it is even better for you. Since you already have the skills, you can focus purely on scaling. You will learn how to structure retainer deals, upsell to existing clients, and build systems to multiply your current income."
  },
  {
    question: "Do I need to pay for expensive software/tools?",
    answer: "No. You do not need to spend extra money on software. I will show you exactly how to access everything you need, including setting up Premiere Pro and After Effects, for free."
  },
  {
    question: "What are the system requirements for video editing?",
    answer: (
      <>
        Requirements vary based on workload, but here is a breakdown to ensure you can run the software smoothly:
        <br /><br />
        <strong className="text-white">Windows Users:</strong>
        <ul className="list-disc pl-5 mt-1 space-y-1 text-slate-400">
          <li>OS: Windows 10 or above</li>
          <li>RAM: 8 GB minimum (16 GB recommended)</li>
          <li>GPU: At least 2 GB VRAM</li>
        </ul>
        <br />
        <strong className="text-white">Mac Users:</strong>
        <ul className="list-disc pl-5 mt-1 space-y-1 text-slate-400">
          <li>OS: macOS 10.15 (Catalina) or above</li>
          <li>RAM: 8 GB minimum (16 GB recommended)</li>
          <li>GPU: At least 2 GB VRAM</li>
        </ul>
      </>
    )
  },
  {
    question: "What is the class schedule?",
    answer: (
      <>
        <strong className="text-white">During a Live Cohort:</strong> We hold 4 classes a week on Tuesdays, Thursdays, Saturdays, and Sundays (TTSS).
        <br /><br />
        <strong className="text-white">Between Cohorts:</strong> We host 2 Live Q&A calls per week (Thursdays and Sundays) to keep you on track.
      </>
    )
  },
  {
    question: "What are the class timings?",
    answer: "Classes start at 7:00 PM IST. Each session is followed by a live 1-hour Q&A on Zoom to answer all your doubts."
  },
  {
    question: "Will recordings be available?",
    answer: "Yes. Every single session is recorded and uploaded to your dashboard so you can watch (or re-watch) them at your own pace."
  }
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-20 px-4 bg-slate-900 border-t border-slate-800">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-white">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-slate-950 rounded-lg overflow-hidden border border-slate-800">
              <button
                onClick={() => toggle(idx)}
                className="w-full flex items-center justify-between p-4 text-left font-medium text-white hover:bg-slate-900 transition-colors"
              >
                {faq.question}
                {openIndex === idx ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
              </button>
              {openIndex === idx && (
                <div className="p-4 pt-0 text-gray-300 text-sm leading-relaxed border-t border-slate-800 mt-2">
                  <div className="pt-4">{faq.answer}</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};