import React, { useState, useEffect } from 'react';
import { useSiteData } from '../context/SiteDataContext';
import { MessageCircle, Phone, Calculator, ArrowUp } from 'lucide-react';

interface FloatingContactButtonsProps {
  onOpenCalculator: () => void;
}

export const FloatingContactButtons: React.FC<FloatingContactButtonsProps> = ({ onOpenCalculator }) => {
  const { companyInfo } = useSiteData();
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showFab, setShowFab] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
      // On phones the stack would sit on top of the hero CTAs, so it only appears once they scroll past them.
      setShowFab(window.scrollY > 360);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={'fixed bottom-6 left-6 z-40 flex-col items-center gap-3 ' + (showFab ? 'flex' : 'hidden lg:flex')}>
      
      {/* Scroll to Top */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-4 lg:static lg:bottom-auto lg:right-auto w-10 h-10 rounded-full bg-white text-[#22211e] border border-[#e8e5dc] shadow-sm flex items-center justify-center transition-all hover:bg-[#edebe4] cursor-pointer"
          aria-label="الرجوع للأعلى"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* Floating Calculator Shortcut */}
      <button
        onClick={onOpenCalculator}
        className="hidden lg:flex w-11 h-11 rounded-full bg-white text-[#22211e] border border-[#e8e5dc] shadow-sm items-center justify-center transition-all hover:bg-[#edebe4] cursor-pointer group relative"
        aria-label="حاسبة التكلفة"
      >
        <Calculator className="w-5 h-5 text-[#b59039]" />
        <span className="absolute right-13 bg-[#22211e] text-[#f9f8f5] text-xs font-bold px-2.5 py-1 rounded-lg border border-[#383630] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md">
          حاسبة التكلفة الفورية
        </span>
      </button>

      {/* Floating WhatsApp Action Button */}
      <a
        href={companyInfo.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 rounded-full bg-[#22211e] hover:bg-[#25D366] text-white shadow-md flex items-center justify-center transition-all hover:scale-105 group relative"
        aria-label="واتساب مباشر"
      >
        <MessageCircle className="w-6 h-6 text-emerald-400 group-hover:text-white transition-colors" />
        <span className="absolute right-14 bg-[#22211e] text-[#f9f8f5] text-xs font-bold px-3 py-1.5 rounded-lg border border-[#383630] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md">
          تحدث مع مهندس التشطيب الآن
        </span>
      </a>

    </div>
  );
};
