import React from 'react';
import { useSiteData } from '../context/SiteDataContext';
import { KebtLogo } from './KebtLogo';
import { PageTab } from '../types';
import { Phone, MessageCircle, Facebook, Mail, ArrowUp, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageTab) => void;
  onOpenConsultation: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenConsultation }) => {
  const { companyInfo, setIsAdminOpen } = useSiteData();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNav = (page: PageTab) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black text-zinc-400 border-t border-zinc-800 pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-zinc-800">
          
          {/* Brand & About */}
          <div className="lg:col-span-5 space-y-4">
            <button
              onClick={() => handleNav('home')}
              className="p-2.5 rounded-xl bg-white inline-block text-right cursor-pointer"
            >
              <KebtLogo size="md" />
            </button>

            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-md font-normal">
              شركة رائدة متخصصة في خدمات تشطيبات الوحدات السكنية والتجارية المتكاملة. نلتزم بأعلى معايير الجودة الهندسية، الشفافية التامة بدون مصاريف مخفية، وتوفير ضمان 3 سنوات معتمد على الأعمال المنفذة.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={companyInfo.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-zinc-900 hover:bg-red-600 hover:text-white border border-zinc-800 flex items-center justify-center text-zinc-400 transition-colors"
                aria-label="صفحة الفيسبوك"
              >
                <Facebook className="w-4 h-4" />
              </a>

              <a
                href={companyInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-zinc-900 hover:bg-emerald-600 hover:text-white border border-zinc-800 flex items-center justify-center text-zinc-400 transition-colors"
                aria-label="محادثة واتساب"
              >
                <MessageCircle className="w-4 h-4" />
              </a>

              <a
                href={`mailto:${companyInfo.email}`}
                className="w-9 h-9 rounded-xl bg-zinc-900 hover:bg-white hover:text-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 transition-colors"
                aria-label="البريد الإلكتروني"
              >
                <Mail className="w-4 h-4" />
              </a>

              <a
                href={`tel:${companyInfo.phone}`}
                className="w-9 h-9 rounded-xl bg-zinc-900 hover:bg-red-600 hover:text-white border border-zinc-800 flex items-center justify-center text-zinc-400 transition-colors"
                aria-label="اتصال هاتفي"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Page Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-black text-white uppercase tracking-wider border-r-2 border-red-600 pr-2">
              صفحات الموقع
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => handleNav('home')} className="hover:text-white transition-colors cursor-pointer text-right">
                  الرئيسية
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('about')} className="hover:text-white transition-colors cursor-pointer text-right">
                  من نحن والرؤية الهندسية
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('packages')} className="hover:text-white transition-colors cursor-pointer text-right">
                  باقات التشطيب وجدول المقارنة
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('calculator')} className="hover:text-white transition-colors cursor-pointer text-right">
                  حاسبة التكلفة والتقسيط (0% فوائد)
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('process')} className="hover:text-white transition-colors cursor-pointer text-right">
                  مراحل التنفيذ والاستلام
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('blog')} className="hover:text-white transition-colors cursor-pointer text-right">
                  أدلة ونصائح استلام وتشطيب الشقق
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('contact')} className="hover:text-white transition-colors cursor-pointer text-right">
                  اتصل بنا وحجز موعد المعاينة
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Contact Info */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-black text-white uppercase tracking-wider border-r-2 border-red-600 pr-2">
              التواصل والاستشارات
            </h4>
            
            <div className="space-y-3 text-xs">
              <a
                href={`tel:${companyInfo.phone}`}
                className="flex items-center gap-3 p-3 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-colors"
              >
                <Phone className="w-4 h-4 text-red-500 shrink-0" />
                <div>
                  <span className="text-[10px] text-zinc-500 block">الهاتف المباشر / الاتصال:</span>
                  <span className="text-xs font-bold text-white font-mono">{companyInfo.phoneDisplay}</span>
                </div>
              </a>

              <a
                href={`mailto:${companyInfo.email}`}
                className="flex items-center gap-3 p-3 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-colors"
              >
                <Mail className="w-4 h-4 text-red-500 shrink-0" />
                <div>
                  <span className="text-[10px] text-zinc-500 block">البريد الإلكتروني الرسمي:</span>
                  <span className="text-xs font-bold text-white font-mono dir-ltr text-right">{companyInfo.email}</span>
                </div>
              </a>

              <a
                href={companyInfo.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-colors"
              >
                <Facebook className="w-4 h-4 text-zinc-400 shrink-0" />
                <div>
                  <span className="text-[10px] text-zinc-500 block">الصفحة الرسمية على فيسبوك:</span>
                  <span className="text-xs font-bold text-white dir-ltr text-right">fb.com/elkarma.kebt</span>
                </div>
              </a>

              <button
                onClick={onOpenConsultation}
                className="w-full py-3 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer text-center shadow-2xs"
              >
                طلب زيارة ومعاينة مهندس للموقع
              </button>
            </div>
          </div>

        </div>

        {/* Bottom copyright & credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div className="flex items-center gap-4 flex-wrap">
            <p>
              جميع الحقوق محفوظة © {new Date().getFullYear()} شركة الكارما للأعمال الهندسية والتجارية (
              <span
                onClick={() => setIsAdminOpen(true)}
                className="cursor-default hover:text-zinc-400 select-none transition-colors"
                title="KEBT"
              >
                {companyInfo.acronym}
              </span>
              ).
            </p>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1 text-zinc-500 hover:text-white transition-colors cursor-pointer"
          >
            <span>العودة للأعلى</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
