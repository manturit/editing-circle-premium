import React from 'react';
import { MessageCircle } from 'lucide-react';

interface ButtonProps {
  text: string;
  subtext?: string;
  className?: string;
  onClick?: () => void;
  fullWidth?: boolean;
}

export const WhatsAppButton: React.FC<ButtonProps> = ({ text, subtext, className = '', fullWidth = false }) => {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("I want to Enrol in Editing Circle Premium");
    // Using a generic placeholder number as none was provided in the prompt, typical format for India
    window.open(`https://wa.me/919999999999?text=${message}`, '_blank');
  };

  return (
    <button
      onClick={handleWhatsAppClick}
      className={`group relative flex flex-col items-center justify-center bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-[#25D366]/40 transition-all duration-300 transform hover:-translate-y-1 ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      <div className="flex items-center gap-2 text-xl md:text-2xl uppercase tracking-wide">
        <MessageCircle className="w-6 h-6 md:w-8 md:h-8 fill-current" />
        {text}
      </div>
      {subtext && (
        <span className="text-xs md:text-sm font-medium text-white/90 mt-1">
          {subtext}
        </span>
      )}
      
      {/* Shine effect */}
      <div className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none">
        <div className="absolute top-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[25deg] group-hover:animate-shine" />
      </div>
    </button>
  );
};
