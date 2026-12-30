import React, { useState, useEffect } from 'react';
import { useSiteData } from '../context/SiteDataContext';
import { KebtLogo } from './KebtLogo';
import { InstallAppButton } from './InstallAppButton';
import { PageTab } from '../types';
import { 
  Phone, 
  MessageCircle, 
  Menu, 
  X, 
  Calculator, 
  Sparkles, 
  Mail,
  Home,
  Info,
  Layers,
  Building2,
  GitCommit,
  BookOpen,
  Send,
  User
} from 'lucide-react';

interface NavbarProps {
  currentPage: PageTab;
  onNavigate: (page: PageTab) => void;
  onOpenConsultation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenConsultation
}) => {
  const { companyInfo } = useSiteData();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navPages: { id: PageTab; label: string; icon: React.ReactNode; isHot?: boolean }[] = [
    { id: 'home', label: 'الرئيسية', icon: <Home className="w-3.5 h-3.5" /> },
    { id: 'about', label: 'من نحن', icon: <Info className="w-3.5 h-3.5" /> },
    { id: 'packages', label: 'باقات التشطيب', icon: <Layers className="w-3.5 h-3.5" /> },
    { id: 'calculator', label: 'حاسبة التكلفة', icon: <Calculator className="w-3.5 h-3.5" />, isHot: true },
    { id: 'process', label: 'مراحل التنفيذ', icon: <GitCommit className="w-3.5 h-3.5" /> },
    { id: 'blog', label: 'نصائح التشطيب', icon: <BookOpen className="w-3.5 h-3.5" /> },
    { id: 'contact', label: 'اتصل بنا', icon: <Send className="w-3.5 h-3.5" /> },
  ];

  const handlePageClick = (page: PageTab) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-zinc-200 shadow-sm py-2'
          : 'bg-white/90 backdrop-blur-xs py-3 border-b border-zinc-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo with Official KEBT Asset */}
          <button
            onClick={() => handlePageClick('home')}
            className="flex items-center gap-3 group transition-transform duration-200 hover:scale-[1.01] text-right cursor-pointer"
          >
            <div className="p-1 rounded-xl bg-white border border-zinc-200/80 shadow-2xs shrink-0">
              <KebtLogo size="md" />
            </div>
            <div className="hidden sm:flex flex-col text-right">
              <span className="text-sm font-black text-zinc-900 leading-tight">الكارما للأعمال الهندسية والتجارية</span>
              <span className="text-[10px] font-bold text-red-600 tracking-wide">KEBT • تشطيبات سكنية وتجارية</span>
            </div>
          </button>

          {/* Desktop Multi-Page Navigation Bar */}
          <nav className="hidden lg:flex items-center gap-1 bg-zinc-100/80 p-1 rounded-2xl border border-zinc-200/60">
            {navPages.map((page) => {
              const isActive = currentPage === page.id;
              return (
                <button
                  key={page.id}
                  onClick={() => handlePageClick(page.id)}
                  className={`relative px-3 py-1.5 text-xs xl:text-sm font-bold rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-white text-red-600 shadow-xs'
                      : 'text-zinc-700 hover:text-black hover:bg-white/50'
                  }`}
                >
                  <span>{page.label}</span>
                  {page.isHot && (
                    <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
                  )}
                </button>
              );
            })}
            <a
              href="/app/"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-zinc-700 hover:text-black hover:bg-zinc-50 transition-all"
            >
              <User className="w-3.5 h-3.5 text-amber-600" />
              <span>حسابي</span>
            </a>
          </nav>

          {/* Quick CTA Actions */}
          <div className="hidden sm:flex items-center gap-2">
            <InstallAppButton />
            <a
              href={`tel:${companyInfo.phone}`}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-zinc-700 hover:text-black bg-white border border-zinc-200 rounded-xl transition-all shadow-2xs"
            >
              <Phone className="w-3.5 h-3.5 text-red-600" />
              <span className="font-mono tracking-wider">{companyInfo.phoneDisplay}</span>
            </a>

            <button
              onClick={onOpenConsultation}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 active:bg-red-800 rounded-xl shadow-xs transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-white" />
              <span>طلب معاينة مجانية</span>
            </button>
          </div>

          {/* Mobile Menu Toggle & Calculator Action */}
          <div className="flex items-center gap-2 lg:hidden">
            <InstallAppButton className="k-pill--compact" />
            <button
              onClick={() => handlePageClick('calculator')}
              className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                currentPage === 'calculator' ? 'bg-red-600 text-white border-red-600' : 'bg-zinc-100 text-zinc-800 border-zinc-200'
              }`}
              aria-label="حاسبة التكلفة"
            >
              <Calculator className="w-5 h-5" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-zinc-900 bg-zinc-100 border border-zinc-200 rounded-xl cursor-pointer"
              aria-label="القائمة الرئيسية"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-zinc-900" /> : <Menu className="w-5 h-5 text-zinc-900" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Dropdown Multi-Page Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-zinc-200 px-4 pt-4 pb-6 mt-3 space-y-4 shadow-xl animate-fade-in max-h-[80vh] overflow-y-auto">
          
          <div className="grid grid-cols-2 gap-2 pb-4 border-b border-zinc-100">
            {navPages.map((page) => {
              const isActive = currentPage === page.id;
              return (
                <button
                  key={page.id}
                  onClick={() => handlePageClick(page.id)}
                  className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all text-right cursor-pointer ${
                    isActive
                      ? 'bg-red-600 text-white shadow-xs'
                      : 'bg-zinc-50 text-zinc-700 hover:bg-zinc-100'
                  }`}
                >
                  <span className={isActive ? 'text-white' : 'text-zinc-400'}>{page.icon}</span>
                  <span>{page.label}</span>
                </button>
              );
            })}
            <a
              href="/app/"
              className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold bg-amber-50 text-amber-800 hover:bg-amber-100 text-right"
            >
              <User className="w-3.5 h-3.5" />
              <span>حسابي</span>
            </a>
          </div>

          <div className="space-y-2 pt-1">
            <InstallAppButton full />
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-red-600 text-white font-bold text-xs shadow-xs hover:bg-red-700 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-white" />
              <span>طلب استشارة ومعاينة هندسية مجانية</span>
            </button>

            <a
              href={companyInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 shadow-xs"
            >
              <MessageCircle className="w-4 h-4 text-white" />
              <span>محادثة واتساب فورية</span>
            </a>

            <a
              href={`tel:${companyInfo.phone}`}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-zinc-100 text-zinc-900 border border-zinc-200 font-bold text-xs"
            >
              <Phone className="w-4 h-4 text-red-600" />
              <span>اتصال هاتفي: {companyInfo.phoneDisplay}</span>
            </a>
          </div>

        </div>
      )}
    </header>
  );
};
