import React, { useState, useEffect } from 'react';
import { useSiteData } from '../context/SiteDataContext';
import { KebtLogo } from './KebtLogo';
import { Phone, MessageCircle, Menu, X, Calculator, Sparkles, Mail, Settings } from 'lucide-react';

interface NavbarProps {
  onOpenCalculator: () => void;
  onOpenConsultation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCalculator, onOpenConsultation }) => {
  const { companyInfo, setIsAdminOpen } = useSiteData();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'الركائز الأساسية', href: '#pillars' },
    { label: 'أنظمة التشطيب', href: '#systems' },
    { label: 'باقات التشطيبات', href: '#packages' },
    { label: 'حاسبة التكلفة', href: '#calculator' },
    { label: 'أنظمة السداد', href: '#payment-plans' },
    { label: 'خطوات التنفيذ', href: '#steps' },
    { label: 'الأسئلة الشائعة', href: '#faqs' },
  ];

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs py-2.5'
          : 'bg-white/90 backdrop-blur-xs py-3.5 border-b border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo with Official KEBT Asset */}
          <a href="#" className="flex items-center gap-3 group transition-transform duration-200 hover:scale-[1.01]">
            <div className="p-1 rounded-xl bg-white border border-slate-200/80 shadow-2xs">
              <KebtLogo size="md" />
            </div>
            <div className="hidden sm:flex flex-col text-right">
              <span className="text-sm font-black text-slate-900 leading-tight">الكارما للأعمال الهندسية والتجارية</span>
              <span className="text-[10px] font-bold text-red-600 tracking-wide">KEBT • تشطيبات سكنية وتجارية</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5 bg-slate-100/70 p-1 rounded-xl border border-slate-200/60">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-1.5 text-xs xl:text-sm font-semibold text-slate-700 hover:text-slate-950 hover:bg-white rounded-lg transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Quick CTA Actions */}
          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={() => setIsAdminOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-slate-700 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl transition-all shadow-2xs cursor-pointer"
              title="لوحة التحكم وتعديل الأسعار والبيانات"
            >
              <Settings className="w-3.5 h-3.5 text-red-600" />
              <span>لوحة التحكم</span>
            </button>

            <button
              onClick={onOpenCalculator}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-slate-800 bg-slate-100 hover:bg-slate-200/80 border border-slate-200 rounded-xl transition-all cursor-pointer"
            >
              <Calculator className="w-4 h-4 text-slate-600" />
              <span>احسب تكلفة وحدتك</span>
            </button>

            <a
              href={`tel:${companyInfo.phone}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-slate-700 hover:text-slate-950 bg-white border border-slate-200 rounded-xl transition-all shadow-2xs"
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

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setIsAdminOpen(true)}
              className="p-2 text-slate-800 bg-slate-100 border border-slate-200 rounded-xl"
              aria-label="لوحة التحكم"
              title="لوحة التحكم"
            >
              <Settings className="w-4 h-4 text-red-600" />
            </button>
            <button
              onClick={onOpenCalculator}
              className="p-2 text-slate-800 bg-slate-100 border border-slate-200 rounded-xl"
              aria-label="حاسبة التكلفة"
            >
              <Calculator className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-900 bg-slate-100 border border-slate-200 rounded-xl"
              aria-label="القائمة الرئيسية"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-slate-900" /> : <Menu className="w-5 h-5 text-slate-900" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-4 pb-6 mt-3 space-y-3 shadow-lg">
          <div className="grid grid-cols-2 gap-2 pb-3 border-b border-slate-100">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 text-sm font-semibold text-slate-700 hover:text-slate-950 hover:bg-slate-100 rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="space-y-2 pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setIsAdminOpen(true);
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-50 text-slate-800 border border-red-200 font-bold text-sm shadow-xs"
            >
              <Settings className="w-4 h-4 text-red-600" />
              <span>فتح لوحة التحكم وتعديل الأسعار والمحتوى</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-red-600 text-white font-bold text-sm shadow-xs hover:bg-red-700"
            >
              <Sparkles className="w-4 h-4 text-white" />
              <span>طلب استشارة ومعاينة هندسية مجانية</span>
            </button>

            <a
              href={companyInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-700 shadow-xs"
            >
              <MessageCircle className="w-4 h-4 text-white" />
              <span>تواصل عبر واتساب مباشرة</span>
            </a>

            <a
              href={`tel:${companyInfo.phone}`}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-100 text-slate-900 border border-slate-200 font-bold text-sm"
            >
              <Phone className="w-4 h-4 text-red-600" />
              <span>اتصال هاتفي: {companyInfo.phoneDisplay}</span>
            </a>

            <a
              href={`mailto:${companyInfo.email}`}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white text-slate-700 border border-slate-200 font-medium text-sm"
            >
              <Mail className="w-4 h-4 text-slate-500" />
              <span>{companyInfo.email}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
