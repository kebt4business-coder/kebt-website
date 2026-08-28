import React from 'react';
import { useSiteData } from '../context/SiteDataContext';
import { KebtLogo } from './KebtLogo';
import { Phone, MessageCircle, Facebook, Mail, ArrowUp, Settings, Shield } from 'lucide-react';

interface FooterProps {
  onOpenConsultation: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenConsultation }) => {
  const { companyInfo, setIsAdminOpen } = useSiteData();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand & About */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-2.5 rounded-xl bg-white inline-block">
              <KebtLogo size="md" />
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md font-normal">
              شركة رائدة متخصصة في خدمات تشطيبات الوحدات السكنية والتجارية المتكاملة. نلتزم بأعلى معايير الجودة الهندسية، الشفافية التامة بدون مصاريف مخفية، وتوفير حلول سداد وتقسيط مرنة تناسب عملائنا.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={companyInfo.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-red-600 hover:text-white border border-slate-800 flex items-center justify-center text-slate-400 transition-colors"
                aria-label="صفحة الفيسبوك"
              >
                <Facebook className="w-4 h-4" />
              </a>

              <a
                href={companyInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-emerald-600 hover:text-white border border-slate-800 flex items-center justify-center text-slate-400 transition-colors"
                aria-label="محادثة واتساب"
              >
                <MessageCircle className="w-4 h-4" />
              </a>

              <a
                href={`mailto:${companyInfo.email}`}
                className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-white hover:text-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 transition-colors"
                aria-label="البريد الإلكتروني"
              >
                <Mail className="w-4 h-4" />
              </a>

              <a
                href={`tel:${companyInfo.phone}`}
                className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-red-600 hover:text-white border border-slate-800 flex items-center justify-center text-slate-400 transition-colors"
                aria-label="اتصال هاتفي"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-black text-white uppercase tracking-wider border-r-2 border-red-600 pr-2">
              روابط سريعة
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#pillars" className="hover:text-white transition-colors">ركائز عملنا الأساسية</a>
              </li>
              <li>
                <a href="#systems" className="hover:text-white transition-colors">أنظمة التشطيب (الباقات vs الإشراف)</a>
              </li>
              <li>
                <a href="#packages" className="hover:text-white transition-colors">باقات التشطيبات المعتمدة</a>
              </li>
              <li>
                <a href="#calculator" className="hover:text-white transition-colors">حاسبة التكلفة والتقسيط الفورية</a>
              </li>
              <li>
                <a href="#payment-plans" className="hover:text-white transition-colors">أنظمة السداد والتقسيط المريح</a>
              </li>
              <li>
                <a href="#steps" className="hover:text-white transition-colors">خطوات التعاقد والتنفيذ والاستلام</a>
              </li>
              <li>
                <a href="#faqs" className="hover:text-white transition-colors">الأسئلة الشائعة حول التشطيب</a>
              </li>
              <li className="pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAdminOpen(true)}
                  className="flex items-center gap-1.5 text-red-400 hover:text-red-300 transition-colors cursor-pointer font-bold"
                >
                  <Settings className="w-3.5 h-3.5" />
                  <span>لوحة التحكم وتعديل البيانات</span>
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
                className="flex items-center gap-3 p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors"
              >
                <Phone className="w-4 h-4 text-red-500 shrink-0" />
                <div>
                  <span className="text-[10px] text-slate-500 block">الهاتف المباشر / الاتصال:</span>
                  <span className="text-xs font-bold text-white font-mono">{companyInfo.phoneDisplay}</span>
                </div>
              </a>

              <a
                href={`mailto:${companyInfo.email}`}
                className="flex items-center gap-3 p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors"
              >
                <Mail className="w-4 h-4 text-red-500 shrink-0" />
                <div>
                  <span className="text-[10px] text-slate-500 block">البريد الإلكتروني الرسمي:</span>
                  <span className="text-xs font-bold text-white font-mono dir-ltr text-right">{companyInfo.email}</span>
                </div>
              </a>

              <a
                href={companyInfo.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors"
              >
                <Facebook className="w-4 h-4 text-slate-400 shrink-0" />
                <div>
                  <span className="text-[10px] text-slate-500 block">الصفحة الرسمية على فيسبوك:</span>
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
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-4 flex-wrap">
            <p>
              جميع الحقوق محفوظة © {new Date().getFullYear()} شركة الكارما للأعمال الهندسية والتجارية ({companyInfo.acronym}).
            </p>
            <button
              onClick={() => setIsAdminOpen(true)}
              className="text-slate-500 hover:text-red-400 text-[11px] underline underline-offset-2 flex items-center gap-1 cursor-pointer"
            >
              <Shield className="w-3 h-3 text-red-400" />
              <span>إدارة الموقع (PIN: 1234)</span>
            </button>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1 text-slate-500 hover:text-white transition-colors cursor-pointer"
          >
            <span>العودة للأعلى</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
